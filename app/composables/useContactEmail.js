// Q5's address, only put together in the browser so scrapers don't find it in the
// HTML. `user` and `domain` are for showing it before then (see MetaLogoTopCTA).
export function useContactEmail() {
  const user = 'contact'
  const domain = 'q-5.ca'
  const address = ref('')

  onMounted(() => {
    address.value = `${user}@${domain}`
  })

  // No href at all until the address is ready: an empty one would reload the page
  const href = computed(() => (address.value ? `mailto:${address.value}` : undefined))

  return { address, href, user, domain }
}
