<h1 align="center">Nota Public Relations</h1>

<p align="center">Nota 设计说明与实现记录。</p>

<p align="center">
  <a href="https://nota-md.github.io/Nota-public-relations/"><img alt="Online stories" src="https://img.shields.io/badge/read-online-2f6feb?style=flat-square"></a>
  <a href="https://creativecommons.org/licenses/by/4.0/"><img alt="License: CC BY 4.0" src="https://img.shields.io/badge/License-CC%20BY%204.0-2e3440?style=flat-square"></a>
  <a href="https://github.com/Nota-MD/Nota-public-relations/actions/workflows/pages.yml"><img alt="Deploy GitHub Pages" src="https://github.com/Nota-MD/Nota-public-relations/actions/workflows/pages.yml/badge.svg"></a>
</p>

这里保存 Nota 的产品约束、工程决策与功能历史。内容以中文写作为主，面向需要理解实现依据和兼容性边界的开发者与用户。

首页包含一段 1080p60 的 Nota 演示视频，媒体文件位于 `public/media/`。

## 在线阅读

- [何以起源](./Stories/01-origins.md)
- [CDE 主题从哪里来](./Stories/02-cde-theme.md)
- [在细节中藏彩蛋](./Stories/03-easter-eggs.md)
- [《Nota 软件使用须知》从何而来](./Stories/04-usage-guidelines.md)
- [下载代理](./Stories/05-download-proxy.md)

## 内容分类

- [软件哲学](./Philosophy/index.md)
- [开发故事](./Stories/index.md)

## 软件哲学

- [Nota 想成为什么样的软件](./Philosophy/what-kind-of-software.md)

全文入口：[nota-md.github.io/Nota-public-relations](https://nota-md.github.io/Nota-public-relations/)

## 相关仓库

- [Nota 主程序](https://github.com/Nota-MD/Nota)
- [Nota 插件](https://github.com/Nota-MD/Nota-plugins)
- [Nota 主题](https://github.com/Nota-MD/Nota-themes)
- [Nota 官网](https://nota-md.github.io/)

## 本地预览

```bash
npm install
npm run docs:dev
```

生产构建：

```bash
npm run docs:build
```

推送到 `main` 后，GitHub Actions 会自动构建并部署到 GitHub Pages。

## 许可

除另有说明外，本站原创文字采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可。截图中可能包含的第三方软件、商标和界面版权归各自权利人所有，具体见 [NOTICE.md](./NOTICE.md)。
