import { defineEventHandler, readBody, setCookie, createError } from 'h3'
import { decryptPayload } from "../../../cutom/encryptionDecription"

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const runtimeConfig = useRuntimeConfig() // <-- Read Nuxt config/env here

  try {
    const response: any = await $fetch(`${runtimeConfig.public.serverBaseUrl}/auth/signin`, {
      method: 'POST',
      body,
      headers: { 'Content-Type': 'application/json' },
    });

    if (response?.data) {
      const secretKey = runtimeConfig.public.payloadEncryptionKey
      const decryptedData = JSON.parse(decryptPayload(response.data, secretKey))
      if ("data" in decryptedData && "token" in decryptedData.data) {
        const profile: any = await $fetch(`${runtimeConfig.public.serverBaseUrl}/profile/`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${decryptedData.data.token}` },
        });
        const profileInfo = JSON.parse(decryptPayload(profile.data, secretKey))
        setCookie(event, 'token', decryptedData.data.token, {
          httpOnly: false,
          secure: false,
          sameSite: 'lax',
          path: '/',
          maxAge: 60 * 60 * 24,
        })
        setCookie(event, 'adminProfile', `${profileInfo.data.firstname} ${profileInfo.data.lastname}`, {
          httpOnly: false,
          secure: false,
          sameSite: 'lax',
          path: '/',
          maxAge: 60 * 60 * 24,
        })
        return { message: 'Login successful' };
      }
      return { error: true, message: 'Invalid token received' }
    }
  } catch (err: any) {
    const errorData = err?.data || err?.response?._data || err?.message || 'Invalid credentials';
    throw createError({
      statusCode: err?.statusCode || 401,
      message: typeof errorData === 'string' ? errorData : JSON.stringify(errorData),
      data: errorData,
    })
  }
})
