<template>
  <div class="person">
    <div class="person-left">
      <img
        :src="icon"
        :alt="`${name}'s Logo`"
        class="person-icon"
      >
    </div>
    <div>
      <h3 class="name">{{ name }}</h3>
      <p class="bio">{{ bio }}</p>
      <a :href="url" target="_blank" class="link">Selected Works</a>
    </div>
  </div>
</template>

<script setup>
defineProps({
  name: { type: String, required: true },
  bio: { type: String, required: true },
  url: { type: String, required: true },
  icon: { type: String, required: true },
});
</script>

<style lang="scss" scoped>
.person {
  display: grid;
  grid-template-columns: 4rem 1fr;
  column-gap: var(--space-3);

  @include breakpoint(tablet) {
    grid-template-columns: 5rem 1fr;
    column-gap: var(--space-4);
  }
}

.person-icon {
  display: block;
  width: 100%;
  max-height: 3rem;
  // Icons narrower than their column still start on its edge
  object-fit: contain;
  object-position: left top;

  @include breakpoint(tablet) {
    max-height: 4rem;
  }
}

.bio {
  margin-bottom: var(--space-1);
}

.link {
  @include text-link;
  // Taller than the text, so it's easy to tap
  display: inline-block;
  padding: 0.35em 0;
  margin: -0.35em 0;
}
</style>
