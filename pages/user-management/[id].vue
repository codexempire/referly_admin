<template>
  <div class="max-w-3xl mx-auto p-8 bg-white rounded-2xl shadow-xl border border-gray-200 mt-8">
    <h1 class="text-2xl font-bold mb-8 text-gray-800 text-center">User Details</h1>
    <div v-if="pending" :class="['text-gray-500']">Loading user...</div>
    <div v-else-if="error" class="text-red-500">Failed to load user. {{ error }}</div>
    <div v-else>
      <div class="flex flex-col items-center mb-10">
        <!-- Profile Image -->
        <div
          v-if="user.profileImage"
          class="mb-4 flex justify-center items-center w-full py-10"
        >
          <div class="relative">
            <img
              :src="user.profileImage"
              alt="Profile Image"
              class="w-36 h-36 rounded-full object-cover border-4 border-purple-400 shadow-lg ring-4 ring-white transition-transform duration-300 hover:scale-105"
              @error="onImgError"
            />
            <span class="absolute bottom-2 right-2 bg-purple-600 text-white text-xs px-2 py-1 rounded-full shadow">
              Profile
            </span>
          </div>
        </div>
        <div class="mb-6 gap-6 grid grid-cols-2 w-full">
          <div class="bg-gray-50 p-4 rounded-lg shadow text-sm text-gray-500"><span class="px-4 font-bold">NAME: </span>{{ user.name }}</div>
          <div class="bg-gray-50 p-4 rounded-lg shadow text-sm text-gray-500"><span class="px-4 font-bold">EMAIL: </span>{{ user.email }}</div>
          <div class="bg-gray-50 p-4 rounded-lg shadow text-sm text-gray-500"><span class="px-4 font-bold">JOB ROLE: </span>{{ user.jobRole }}</div>
          <div class="bg-gray-50 p-4 rounded-lg shadow text-sm text-gray-500"><span class="px-4 font-bold">COUNTRY OF RESIDENCE: </span>{{ user.countryOfResidence }}</div>
          <div class="bg-gray-50 p-4 rounded-lg shadow text-sm text-gray-500"><span class="px-4 font-bold">CONTACT NUMBER: </span>{{ user.phone }}</div>
        </div>
        <div v-if="user.cvUrl" class="ml-auto">
          <a :href="user.cvUrl" target="_blank" class="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition">
            View CV
          </a>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-6 mb-8">
        <div class="bg-gray-50 p-4 rounded-lg shadow">
          <div class="text-sm text-gray-500 mb-1">Connections</div>
          <div class="text-2xl font-bold text-purple-700">{{ user.connections || 0 }}</div>
        </div>
        <div class="bg-gray-50 p-4 rounded-lg shadow">
          <div class="text-sm text-gray-500 mb-1">Jobs</div>
          <div class="text-2xl font-bold text-indigo-700">{{ user.jobs?.length || 0 }}</div>
        </div>
      </div>

      <!-- Resume Details Section -->
      <div v-if="user.resumeDetails" class="mt-8">
        <h2 class="text-xl font-bold mb-4 text-gray-800">Resume Details</h2>
        <div
          class="relative bg-gray-50 p-4 rounded-lg shadow text-sm text-gray-700 overflow-x-auto transition-all duration-300"
          :class="{ 'max-h-56 overflow-hidden': !resumeExpanded }"
        >
          <pre class="whitespace-pre-wrap">{{ abbreviatedResume }}</pre>
          <div
            v-if="!resumeExpanded && user.resumeDetails.length > maxResumeLength"
            class="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none"
          ></div>
        </div>
        <button
          v-if="user.resumeDetails.length > maxResumeLength"
          class="mt-2 text-purple-600 hover:underline text-sm"
          @click="resumeExpanded = !resumeExpanded"
        >
          {{ resumeExpanded ? 'Show less' : 'Show more' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { decryptPayload } from '../../cutom/encryptionDecription'

definePageMeta({
  middleware: 'authentication',
  layout: 'auth',
})

const route = useRoute()
const user = ref<any>({})
const pending = ref(true)
const error = ref('')

const resumeExpanded = ref(false)
const maxResumeLength = 600

const abbreviatedResume = computed(() => {
  if (!user.value.resumeDetails) return ''
  if (resumeExpanded.value || user.value.resumeDetails.length <= maxResumeLength) {
    return user.value.resumeDetails
  }
  return user.value.resumeDetails.slice(0, maxResumeLength) + '...'
})

// Hydration-safe fallback for profile image
const defaultProfileImage = '/default-profile.png'
const onImgError = (e: Event) => {
  const target = e.target as HTMLImageElement
  target.src = defaultProfileImage
}

const runtimeConfig = useRuntimeConfig()
const secretKey = runtimeConfig.public.payloadEncryptionKey

const fetchUser = async () => {
  pending.value = true
  error.value = ''
  try {
    const { data } = await useFetch(`/api/proxy/profile/admin-get-single-user-detail/${route.params.id}`, {
      credentials: 'include',
      method: "POST",
      transform(input: any) {
        try {
          const decrypted = decryptPayload(input.data, secretKey)
          const parsed = JSON.parse(decrypted)
          return parsed.data || {}
        } catch (e) {
          return {}
        }
      }
    })
    user.value = data.value
  } catch (e: any) {
    error.value = e?.message || 'Error loading user'
  } finally {
    pending.value = false
  }
}

fetchUser()
</script>