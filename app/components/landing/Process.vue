<template>
  <ol id="process">
    <li v-for="step in steps" :key="step.name" class="step">
      <component :is="step.icon" v-fade-out class="icon" />
      <h3 v-fade-out>{{ step.name }}</h3>
      <p v-fade-out>{{ step.description }}</p>
    </li>
  </ol>
</template>

<script setup>
import Research from "~/assets/images/research.svg";
import Design from "~/assets/images/design.svg";
import Build from "~/assets/images/build.svg";
import Iterate from "~/assets/images/iterate.svg";

const steps = [
  {
    name: "Research",
    icon: Research,
    description:
      "We work with you to diagnose and address obstacles to your success on the web",
  },
  {
    name: "Design",
    icon: Design,
    description:
      "Our design method integrates form & function to deliver a consistent and engaging experience",
  },
  {
    name: "Build",
    icon: Build,
    description:
      "We develop state-of-the-art solutions that are fast, maintainable, and beautiful",
  },
  {
    name: "Iterate",
    icon: Iterate,
    description:
      "We gain insights at every turn and work to strengthen the project to ensure growth and sustainability",
  },
];
</script>

<style lang="scss" scoped>
#process {
  display: grid;
  gap: var(--space-5) var(--space-4);

  @include breakpoint(thone) {
    grid-template-columns: 1fr 1fr;
  }

  @include breakpoint(phablet) {
    grid-template-columns: repeat(4, 1fr);
  }
}

.icon {
  display: block;
  width: 4rem;
  height: 4rem;
  margin-bottom: var(--space-3);
}

h3 {
  margin-bottom: var(--space-1);
}

p {
  max-width: 22em;
}
</style>
