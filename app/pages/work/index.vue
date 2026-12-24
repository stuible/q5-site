<template>
  <main class="container">
    <h1>Work</h1>
    <Work :items="work" />
  </main>
</template>

<script setup>
const { data: work } = await useFeaturedWork();

useSeoMeta({
  title: "Our Work",
  description:
    "Case studies of branding, web design, and web development projects by Q5, a Vancouver web consultancy.",
});
</script>

<style lang="scss" scoped>
h1 {
  margin-bottom: var(--space-4);
}
</style>
