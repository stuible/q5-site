<template>
  <main class="container home">
    <meta-logo-hero until="#us">
      <meta-logo-top class="landing-logo-top" />
      <meta-logo-spacer>
        <h1 id="tagline" v-fade-out>
          Q5 develops digital solutions for growing businesses.
        </h1>
      </meta-logo-spacer>
      <meta-logo-middle v-fade-out />
      <meta-logo-spacer>
        <div id="services-container" v-fade-out>
          <services />
        </div>
      </meta-logo-spacer>
      <meta-logo-bottom v-fade-out />
    </meta-logo-hero>
    <section class="section">
      <h2 id="us" v-fade-out>Us</h2>
      <div id="about">
        <p v-fade-out>
          Q5 is a Vancouver-based web design and development consultancy. We are a
          group of developers and designers that create useful stuff for the
          internet and beyond.
        </p>
        <p v-fade-out>
          We want to work with you to bring concrete results to your business
          through web solutions.
        </p>
      </div>
    </section>
    <section class="section">
      <h2 v-fade-out>Work</h2>
      <Work :items="work" />
    </section>
    <section class="section">
      <h2 v-fade-out>Who</h2>
      <ul id="who">
        <li>
          <person
            v-fade-out
            name="Josh Stuible"
            class="josh"
            bio="Developer && Designer"
            url="https://stuible.com"
            :icon="jsLogo"
          />
        </li>
        <li>
          <person
            v-fade-out
            name="Sandy Bagga"
            bio="Experience Designer"
            url="https://sandybagga.com/"
            :icon="sbLogo"
          />
        </li>
      </ul>
    </section>
    <section class="section">
      <h2 v-fade-out>Process</h2>
      <process />
    </section>
  </main>
</template>

<script setup>
import jsLogo from "~/assets/images/jslogo.svg?url";
import sbLogo from "~/assets/images/sblogo.svg?url";

const { data: work } = await useFeaturedWork();
</script>

<style lang="scss">
.landing-logo-top {
  @include breakpoint(thone) {
    padding-top: 150px;
  }
}

#tagline {
  @include text(display);
  // On phones it sits inside the Q5 mark and shrinks with it
  font-size: shrink-below($logo-text-shrink-below, $mobile-font-size);
  padding-top: 0.6em;

  @include breakpoint(phone) {
    font-size: var(--text-display);
  }

  @include breakpoint(thone) {
    padding-top: 0;
  }
}

// The hero sits one gutter below the top until the desktop layout
main.home {
  margin-top: $container-mobile-padding;

  @include breakpoint(phone) {
    margin-top: $container-padding;
  }

  @include breakpoint(thone) {
    margin-top: 0;
  }
}

#services-container {
  display: flex;
  justify-content: center;
  flex-direction: column;
  height: 100%;
}

#about {
  max-width: 31em;
  @include text(lead);

  p + p {
    margin-top: 0.75em;
  }
}

#who {
  display: grid;
  gap: var(--space-5) var(--space-4);

  // Lines the logo's strokes up with the name beside it
  .josh .person-icon {
    margin-top: 0.35rem;
  }

  @include breakpoint(phablet) {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
