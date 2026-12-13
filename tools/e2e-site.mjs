import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, normalize, resolve, sep } from "node:path";
import { spawnSync } from "node:child_process";

import puppeteer from "puppeteer-core";

const root = resolve(".vitepress/dist");
const basePath = "/Nota-public-relations";
const mime = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".ttf", "font/ttf"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
]);

function chromeExecutable() {
  for (const candidate of [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    process.env.CHROME_BIN,
    "google-chrome",
    "google-chrome-stable",
    "chromium",
    "chromium-browser",
  ].filter(Boolean)) {
    const located = candidate.includes("/")
      ? candidate
      : spawnSync("which", [candidate], { encoding: "utf8" }).stdout?.trim();
    if (!located || !existsSync(located)) continue;
    if (spawnSync(located, ["--version"], { encoding: "utf8" }).status === 0) {
      return located;
    }
  }
  throw new Error("Chrome/Chromium was not found; set CHROME_BIN");
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function safeFile(pathname) {
  let clean = decodeURIComponent(pathname.split("?")[0] || "/");
  if (!clean.startsWith(basePath)) return null;
  clean = clean.slice(basePath.length) || "/";
  let relative = clean.replace(/^\/+/, "");
  if (!relative || relative.endsWith("/")) relative += "index.html";
  const candidate = resolve(root, normalize(relative));
  if (candidate !== root && !candidate.startsWith(`${root}${sep}`)) return null;
  try {
    return statSync(candidate).isFile() ? candidate : null;
  } catch {
    return null;
  }
}

const server = createServer((request, response) => {
  const file = safeFile(request.url ?? "/");
  if (!file) {
    response.writeHead(404);
    response.end("not found");
    return;
  }
  response.writeHead(200, {
    "content-type": mime.get(extname(file)) ?? "application/octet-stream",
    "cache-control": "no-store",
  });
  createReadStream(file).pipe(response);
});
await new Promise((resolveListen, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", resolveListen);
});

const address = server.address();
assert(address && typeof address !== "string", "site server did not start");
const browser = await puppeteer.launch({
  executablePath: chromeExecutable(),
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

try {
  const page = await browser.newPage();
  await page.emulateMediaFeatures([
    { name: "prefers-color-scheme", value: "light" },
  ]);
  await page.setViewport({ width: 1280, height: 900 });

  for (const [path, heading] of [
    ["/Stories/", "开发故事"],
    ["/Philosophy/", "软件哲学"],
  ]) {
    await page.goto(
      `http://127.0.0.1:${address.port}${basePath}${path}`,
      { waitUntil: "domcontentloaded" },
    );
    await page.waitForSelector(".vp-doc h1");
    await page.evaluate(() => document.fonts.ready);
    const state = await page.evaluate(() => {
      const headingNode = document.querySelector(".vp-doc h1");
      const bodyNode = document.querySelector(".vp-doc p");
      const nav = document.querySelector(".VPNavBar");
      const style = (node) => (node ? getComputedStyle(node) : null);
      return {
        heading: headingNode?.textContent?.trim() ?? "",
        headingFont: style(headingNode)?.fontFamily ?? "",
        bodyFont: style(bodyNode)?.fontFamily ?? "",
        bodySize: style(bodyNode)?.fontSize ?? "",
        navBackground: style(nav)?.backgroundColor ?? "",
        navColor: style(nav)?.color ?? "",
        plexMono: document.fonts.check('16px "IBM Plex Mono"'),
        plexSans: document.fonts.check('16px "IBM Plex Sans SC"'),
      };
    });
    assert(state.heading.startsWith(heading), `${path} did not render ${heading}: ${state.heading}`);
    assert(state.headingFont.includes("IBM Plex Mono"), `${path} heading is not IBM Plex Mono`);
    assert(state.headingFont.includes("IBM Plex Sans SC"), `${path} heading lacks the Chinese IBM Plex fallback`);
    assert(state.bodyFont.includes("IBM Plex Sans SC"), `${path} body lacks the Chinese IBM Plex fallback`);
    assert(
      state.bodySize === "15px",
      `${path} body size does not match the documentation site: ${JSON.stringify(state)}`,
    );
    assert(state.navColor === "rgb(20, 20, 20)", `${path} navigation text is not the light documentation color: ${state.navColor}`);
    assert(state.plexMono && state.plexSans, `${path} bundled fonts did not load`);
  }

  console.log("Public relations E2E: Story and Philosophy pages match the documentation theme");
} finally {
  await browser.close();
  await new Promise((resolveClose) => server.close(resolveClose));
}
