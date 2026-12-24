<template>
  <!-- The Q5 mark without its middle piece: the words stand where it should be -->
  <main class="container">
    <div class="missing">
      <div class="mark-top" aria-hidden="true" />
      <div class="words">
        <h1>There's a piece missing.</h1>
        <p><slot>This page doesn't exist, or it moved.</slot></p>
        <button-link to="/">Back to Home</button-link>
      </div>
      <meta-logo-bottom aria-hidden="true" />
    </div>
  </main>
</template>

<style lang="scss" scoped>
.missing {
  // The children size themselves from this width (cqw)
  container-type: inline-size;

  > * {
    // The mark's width, as in metalogo.scss, and the gap between its pieces
    --mark: min(#{bp(phone) - $container-mobile-padding * 2}, 100cqw);
    --gap: calc(var(--mark) * 224 / 620);
  }
}

.mark-top {
  // As far below the nav's button as the mark's pieces are from each other. The nav
  // already leaves some of that space under its button.
  margin: calc(var(--gap) - #{($nav-height-mobile - 48px) * 0.5}) auto 0;
  width: var(--mark);
  aspect-ratio: 726 / 138;
  background-color: var(--color-ink);

  @include breakpoint(thone) {
    margin-top: calc(var(--gap) - 50px);
  }
}

.words {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  // The missing piece and the gaps either side of it
  min-height: calc(var(--gap) * 2 + var(--mark) * 397 / 1240);
  // Keeps the words clear of the mark where they need more room than that
  padding: var(--space-4) 0;
  text-align: center;
}

h1 {
  text-wrap: balance;

  @include breakpoint(phablet) {
    @include text(display);
  }
}

p {
  @include text(large);
  margin: var(--space-2) 0 var(--space-4);
}
</style>
