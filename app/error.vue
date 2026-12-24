<template>
  <NuxtLayout>
    <MissingPage v-if="error?.statusCode === 404" />
    <MissingPage v-else>Something went wrong. Please try again in a moment.</MissingPage>
  </NuxtLayout>
</template>

<script setup>
// Errors thrown by a page, like a project that doesn't exist. Other unknown
// addresses are handled by pages/[...missing].vue.
const props = defineProps({ error: { type: Object, default: undefined } });

useState("home-nav").value = false;

useHead({
  title: props.error?.statusCode === 404 ? "Page not found" : "Something went wrong",
  titleTemplate: (title) => `${title} | Q5`,
});
</script>
