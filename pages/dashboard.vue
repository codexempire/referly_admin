<template>
  <div class="p-6">
    <h1 class="text-3xl font-extrabold mb-12 text-gray-800">Dashboard</h1>

    <!-- Responsive grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Total Users -->
      <div
        class="flex flex-col items-center justify-center h-48 md:h-80 bg-gradient-to-br from-gray-100 to-gray-200 w-full max-w-md md:max-w-lg rounded-2xl shadow-lg p-6 mx-auto"
        :class="{ 'animate-pulse': pending }"
      >
        <span class="text-5xl font-bold text-black mb-2">{{ totalUsers }}</span>
        <span class="text-lg text-black font-semibold">Total Users</span>
      </div>

      <!-- Total Jobs -->
      <div
        class="flex flex-col items-center justify-center h-48 md:h-80 bg-gradient-to-br from-gray-100 to-gray-200 w-full max-w-md md:max-w-lg rounded-2xl shadow-lg p-6 mx-auto"
        :class="{ 'animate-pulse': pending }"
      >
        <span class="text-5xl font-bold text-black mb-2">{{ totalJobs }}</span>
        <span class="text-lg text-black font-semibold">Total Jobs</span>
      </div>

      <!-- Total Referred Jobs -->
      <div
        class="flex flex-col items-center justify-center h-48 md:h-80 bg-gradient-to-br from-gray-100 to-gray-200 w-full max-w-md md:max-w-lg rounded-2xl shadow-lg p-6 mx-auto"
        :class="{ 'animate-pulse': pending }"
      >
        <span class="text-5xl font-bold text-black mb-2">{{ totalReferredJobs }}</span>
        <span class="text-lg text-black font-semibold">Referred Jobs</span>
      </div>

      <!-- Top Locations -->
      <div
        class="flex flex-col h-64 md:h-80 bg-gradient-to-br from-gray-100 to-gray-200 w-full max-w-md md:max-w-lg rounded-2xl shadow-lg p-6 mx-auto"
        :class="{ 'animate-pulse': pending }"
      >
        <span class="text-lg text-black font-semibold mb-4">Top Locations</span>
        <ul class="flex-1 flex flex-col justify-center">
          <li
            v-for="(loc, idx) in topLocations"
            :key="loc.country"
            class="flex items-center mb-2"
          >
            <span class="text-base font-medium text-black mr-2">{{ idx + 1 }}.</span>
            <span class="text-base text-black">{{ loc.country?.toUpperCase() }}</span>
            <span class="ml-auto text-sm text-black font-bold">{{ loc.totalProfiles }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>


<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { decryptPayload } from '~/cutom/encryptionDecription'

definePageMeta({
  layout: 'auth',
  middleware: ['authentication'],
})

const pending = ref(false)
const totalUsers = ref(0)
const totalJobs = ref(0)
const totalReferredJobs = ref(0)
const topLocations = ref<{ country: string; totalProfiles: number }[]>([])

const runtimeConfig = useRuntimeConfig()
const secretKey = runtimeConfig.public.payloadEncryptionKey;

const fetchDashboardStats = async () => {
  try {
    pending.value = true
    // Fetch dashboard stats from your API (adjust endpoint as needed)
    const response = await $fetch('/api/proxy/profile/admin-dashboard-information', {
      credentials: 'include',
      method: 'GET',
    })
    // Decrypt and parse the response
    const decrypted = decryptPayload(response.data, secretKey)
    const parsed = JSON.parse(decrypted)
    totalUsers.value = parsed.data.totalUsers || 0
    totalJobs.value = parsed.data.totalJobs || 0
    totalReferredJobs.value = parsed.data.totalReferredJobs || 0
    topLocations.value = Array.isArray(parsed.data.top5CountriesOfResidence) ? parsed.data.top5CountriesOfResidence : []
  } catch (e) {
    // fallback: set all to zero
    totalUsers.value = 0
    totalJobs.value = 0
    totalReferredJobs.value = 0
    topLocations.value = []
  } finally {
    pending.value = false
  }
}

onMounted(fetchDashboardStats)
</script>
