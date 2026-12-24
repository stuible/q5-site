<template>
  <ol class="works">
    <li v-for="item in items" :key="item.id">
      <NuxtLink :to="`/work/${slug(item)}/`">
        <h3 v-fade-out class="title">{{ item.title }}</h3>
        <div v-fade-out class="image">
          <NuxtPicture
            :src="`/work/${slug(item)}/${item.featured.image}`"
            :alt="item.title"
            sizes="sm:100vw md:50vw lg:540px"
            loading="lazy"
          />
        </div>

        <ul v-fade-out class="tags">
          <li v-for="(tag, tagKey) in item.tags" :key="tagKey">
            {{ tag }}
          </li>
        </ul>

        <p v-fade-out class="summary">{{ item.summary }}</p>
      </NuxtLink>
    </li>
  </ol>
</template>

<script setup>
defineProps({ items: { type: Array, default: () => [] } });

const slug = (item) => item.stem.split("/").pop();
</script>

<style lang="scss" scoped>
.works {
  display: grid;
  gap: var(--space-5) var(--space-4);

  @include breakpoint(phablet) {
    grid-template-columns: 1fr 1fr;
  }

  a {
    display: block;
  }
}

.title {
  margin-bottom: var(--space-2);
}

// Clips the image's hover zoom to its rounded frame
.image {
  overflow: clip;
  border-radius: var(--radius-image);

  // Every project image is this shape; saying so holds its place while it loads
  :deep(img) {
    aspect-ratio: 1544 / 427;
    object-fit: cover;
    transition: transform calc(var(--speed) * 2) var(--ease);
  }
}

a {
  @include hover {
    .image :deep(img) {
      transform: scale(1.03);
    }
  }
}

.tags {
  @include text(label);
  display: flex;
  flex-wrap: wrap;
  margin: var(--space-2) 0 var(--space-1);
  text-transform: uppercase;

  li:not(:last-child)::after {
    content: "\00b7";
    margin: 0 0.5em;
  }
}

.summary {
  @include text(large);
  max-width: 26em;
}
</style>
