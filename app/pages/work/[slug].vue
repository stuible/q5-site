<template>
  <main class="container">
    <article>
      <NuxtPicture
        :src="heroSrc"
        class="hero"
        :alt="work.title"
        sizes="sm:100vw md:100vw lg:1080px"
        :img-attrs="{ fetchpriority: 'high' }"
        :preload="{ fetchPriority: 'high' }"
      />
      <header>
        <div class="titles">
          <p class="when">{{ work.when }}</p>
          <h1>{{ work.title }}</h1>
          <p class="type">{{ work.type }}</p>
        </div>
        <div v-if="work.link" class="project-link">
          <button-link
            :href="work.link"
            target="_blank"
          >
            <GlobeIcon />Check It Out<GlobeIcon />
          </button-link>
        </div>
      </header>
      <ContentRenderer :value="work" class="prose" />
    </article>
  </main>
</template>

<script setup>
import GlobeIcon from "~/assets/images/globe.svg";

const route = useRoute();

const { data: work } = await useAsyncData(`work-${route.params.slug}`, () =>
  queryCollection("work").path(`/work/${route.params.slug}`).first()
);

if (!work.value) {
  throw createError({ statusCode: 404, statusMessage: "Page Not Found", fatal: true });
}

const heroSrc = `/work/${route.params.slug}/${work.value.hero}`;

useSeoMeta({
  title: work.value.title,
  description: work.value.description,
  ogType: "article",
  ogImage: useSocialImage(heroSrc),
  ogImageAlt: work.value.title,
  twitterImageAlt: work.value.title,
});

useSchemaOrg([
  defineWebPage({ "@type": "ItemPage" }),
  defineBreadcrumb({
    itemListElement: [
      { name: "Home", item: "/" },
      { name: "Work", item: "/work/" },
      { name: work.value.title },
    ],
  }),
]);
</script>

<style lang="scss" scoped>
.hero {
  margin-bottom: var(--space-4);

  :deep(img) {
    aspect-ratio: 1544 / 427;
    object-fit: cover;
    border-radius: var(--radius-image);
  }
}

header {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);

  @include breakpoint(thone) {
    flex-direction: row;
    justify-content: space-between;
  }
}

h1 {
  margin: var(--space-1) 0;
}

.type {
  text-transform: uppercase;
}
</style>
