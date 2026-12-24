<template>
  <div class="meta-logo-section">
    <!-- Video Top Logo -->
    <video
      v-fade-out
      autoplay
      playsinline
      muted
      loop
      preload="metadata"
      width="726"
      height="138"
      :poster="poster"
      aria-hidden="true"
    >
      <!-- Phones show the CTA below instead, so they skip the download; so does anyone
           who prefers reduced motion, who sees the still poster -->
      <source
        src="~/assets/videos/logo-top-video.mp4"
        type="video/mp4"
        media="(min-width: 450px) and (prefers-reduced-motion: no-preference)"
      >
    </video>
    <MetaLogoTopCTA class="top-logo" />
  </div>
</template>

<script setup>
import poster from "~/assets/videos/logo-top-poster.jpg";
</script>

<style scoped lang="scss">
video {
  object-fit: cover;
  display: none;

  @include breakpoint(phone) {
    display: block;
  }
}
.top-logo {
  @include breakpoint(phone) {
    display: none;
  }
}
</style>