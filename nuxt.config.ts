// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  runtimeConfig: {
    serverBaseUrl: process.env.NUXT_SERVER_BASEURL || '',
    public: {
      payloadEncryptionKey: process.env.NUXT_PAYLOAD_ENCRYPTION_KEY || '',
      serverBaseUrl: process.env.NUXT_SERVER_BASEURL || '',
      hostUrl: process.env.NUXT_HOST_URL || ''
    }
  },
  plugins: [
    '~/plugins/toastify.ts'
  ],
})
