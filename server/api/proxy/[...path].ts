import { defineEventHandler, getCookie, readBody } from 'h3'
import { decryptPayload } from '~/cutom/encryptionDecription'

export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig() // <-- Read Nuxt config/env here

  const path = event.context.params?.path || '' // everything after /api/proxy/*
  const token = getCookie(event, 'token')
  const method: any = event.node.req.method || 'GET'
  const body = method !== 'GET' ? await readBody(event) : undefined;

  // Use serverBaseUrl from Nuxt config
  const baseUrl = runtimeConfig.public.serverBaseUrl || 'http://localhost:9990'
  const secretKey = runtimeConfig.public.payloadEncryptionKey;
  
  // Forward request to backend
  const response = await $fetch(`${baseUrl}/${path}`, {
    method,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body,
  })
  const res = decryptPayload(response.data, secretKey);

  return response
})
