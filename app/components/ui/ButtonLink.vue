<template>
  <NuxtLink v-if="to" :to="to" class="button"><slot /></NuxtLink>
  <a v-else :href="href" :target="target" class="button"><slot /></a>
</template>

<script setup>
defineProps({
  // A page of this site; use `href` for everything else
  to: { type: String, default: undefined },
  href: { type: String, default: undefined },
  target: { type: String, default: undefined },
});
</script>

<style lang="scss">
.button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 0.6em;
  min-height: 3rem;
  // Unica sits slightly high in its line; the extra top padding centres it optically
  padding: 0.1em 0.95em 0;
  border: var(--stroke) solid var(--color-ink);
  font-size: 0.875rem;
  line-height: 1.2;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--speed) var(--ease),
    color var(--speed) var(--ease);

  @include hover {
    background-color: var(--color-ink);
    color: var(--color-paper);
  }

  &:active {
    background-color: var(--color-ink);
    color: var(--color-paper);
  }

  // Icons follow the text colour
  svg {
    flex: none;
    margin-top: -0.1em;

    * {
      stroke: currentColor;
    }
  }

  @include breakpoint(phablet) {
    font-size: 1rem;
  }
}
</style>
