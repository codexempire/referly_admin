import { defineEventHandler, deleteCookie } from 'h3'

export default defineEventHandler((event) => {
  deleteCookie(event, 'token')
  deleteCookie(event, 'adminProfile')
  return { success: true }
})
