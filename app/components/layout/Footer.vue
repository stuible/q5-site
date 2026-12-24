<template>
  <footer>
    <div class="container">
      <ul>
        <li>© Q5 {{ currentYear }}</li>
        <li><a href="https://www.instagram.com/Q5canada/" target="_blank">Instagram</a></li>
        <li><a href="https://www.facebook.com/Q5canada/" target="_blank">Facebook</a></li>
        <li><a :href="href">Email</a></li>
      </ul>
    </div>
  </footer>
</template>

<script setup>
const { href } = useContactEmail();
const currentYear = new Date().getFullYear();
</script>

<style lang="scss">
footer {
  margin-top: var(--space-section);

  ul {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: var(--space-5) 0;
    font-weight: bold;

    @include breakpoint(thone) {
      flex-direction: row;
    }
  }

  // Tall enough to tap comfortably
  li {
    padding: 0.5em 0;
  }

  a {
    display: inline-block;
    padding: 0.5em 0;
    margin: -0.5em 0;
    text-decoration: underline transparent;
    text-decoration-thickness: 0.09em;
    text-underline-offset: 0.3em;
    transition: text-decoration-color var(--speed) var(--ease);

    @include hover {
      text-decoration-color: currentColor;
    }
  }
}
</style>
