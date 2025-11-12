// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-11-12',

  devtools: { enabled: true },

  modules: [
    '@nuxt/ui',
  ],

  icon: {
    serverBundle: {
      externalizeIconsJson: true, // ! prevent "FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory"
    },
  },
})
