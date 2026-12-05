<script setup lang="ts">
import { withBase } from "vitepress";

const video = withBase("/media/nota-overview-zh-1080p60.mp4");
const poster = withBase("/media/nota-overview-zh-poster.jpg");
</script>

<template>
  <video class="pr-video" controls playsinline preload="metadata" :poster="poster">
    <source :src="video" type="video/mp4">
    Your browser does not support HTML5 video.
  </video>
</template>
