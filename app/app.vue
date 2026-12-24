<template>
  <NuxtLayout>
    <NuxtPage :transition="pageTransition" />
  </NuxtLayout>
</template>

<script setup>
import unicaRegular from '~/assets/fonts/NeueHaasUnicaW1G/NeueHaasUnicaW1G-Regular.woff2?url'
import unicaBold from '~/assets/fonts/NeueHaasUnicaW1G/NeueHaasUnicaW1G-Bold.woff2?url'

useHead({
  titleTemplate: (title) => (title ? `${title} | Q5` : 'Q5 - Web Solutions'),
  // Fetch both weights with the page rather than after the CSS is parsed
  link: [unicaRegular, unicaBold].map(href => ({ rel: 'preload', as: 'font', type: 'font/woff2', href, crossorigin: '' })),
})

const route = useRoute()

// Whether the nav is in its home-page mode (read by the default layout)
const homeNav = useState('home-nav')
// Set on every mount, not only the first: leaving the error page mounts the app again
homeNav.value = route.path === '/'

// Fades the old page out, then the new one in. The nav switches modes in between,
// once the old page is gone and Nuxt has restored the scroll position (a frame
// later), so it never changes under a page that's still visible.
const pageTransition = {
  name: 'page',
  mode: 'out-in',
  onBeforeEnter() {
    // Switching modes changes the nav's height in the page flow; stop the browser's
    // scroll anchoring from "correcting" the restored scroll position for that
    const html = document.documentElement
    html.style.overflowAnchor = 'none'
    requestAnimationFrame(() => requestAnimationFrame(() => {
      homeNav.value = route.path === '/'
      requestAnimationFrame(() => html.style.removeProperty('overflow-anchor'))
    }))
  },
}
</script>
