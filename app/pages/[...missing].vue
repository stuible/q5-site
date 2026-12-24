<template>
  <MissingPage />
</template>

<script setup>
// Any address without a page. Prerendered as 404.html (see nuxt.config.ts), which
// Netlify serves for those addresses with a 404 status.
useSeoMeta({ title: "Page not found", robots: "noindex" });
</script>
