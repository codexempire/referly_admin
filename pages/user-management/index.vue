<template>
  <div class="p-6">
    <h1 class="text-3xl font-extrabold mb-6 text-gray-800">Users</h1>

    <div v-if="pending && !users.length" class="text-gray-500">
      <table class="min-w-full divide-y divide-gray-200">
        <thead>
          <tr class="bg-gradient-to-r from-purple-500 to-indigo-500 text-white animate-pulse">
            <th scope="col" class="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
              <div class="h-6 w-40 bg-gray-200 animate-pulse rounded-md" />
            </th>
            <th scope="col" class="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
              <div class="h-6 w-40 bg-gray-200 animate-pulse rounded-md" />
            </th>
            <th scope="col" class="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
              <div class="h-6 w-40 bg-gray-200 animate-pulse rounded-md" />
            </th>
            <th scope="col" class="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
              <div class="h-6 w-40 bg-gray-200 animate-pulse rounded-md" />
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-100">
          <tr
            v-for="user in 13"
            :key="user"
            class="group hover:bg-purple-50 cursor-pointer transition animate-pulse"
          >
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 group-hover:text-purple-700 transition-colors">
              <div class="h-6 w-40 bg-gray-200 animate-pulse rounded-md" />
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600 group-hover:text-purple-500 transition-colors">
              <div class="h-6 w-40 bg-gray-200 animate-pulse rounded-md" />
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700 group-hover:text-purple-600 transition-colors text-truncate">
              <div class="h-6 w-40 bg-gray-200 animate-pulse rounded-md" />
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700 group-hover:text-purple-600 transition-colors text-truncate">
              <div class="h-6 w-40 bg-gray-200 animate-pulse rounded-md" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else-if="error" class="text-red-500">
      Failed to load users. {{ error }}
    </div>

    <div v-else class="overflow-hidden rounded-2xl shadow-xl border border-gray-200">
      <table class="min-w-full divide-y divide-gray-200">
        <thead>
          <tr class="bg-gradient-to-r from-purple-500 to-indigo-500 text-white">
            <th scope="col" class="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Name</th>
            <th scope="col" class="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Email</th>
            <th scope="col" class="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Role</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-100">
          <tr
            v-for="user in paginatedUsers"
            :key="user._id"
            class="group hover:bg-purple-50 cursor-pointer transition"
            @click="goToUser(user._id)"
          >
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 group-hover:text-purple-700 transition-colors">
              {{ user.name }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600 group-hover:text-purple-500 transition-colors">
              {{ user.email }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700 group-hover:text-purple-600 transition-colors text-truncate">
              {{ user.jobRole }}
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination Controls -->
      <div v-if="totalPages > 1" class="flex justify-end items-center mt-4 space-x-2">
        <button
          class="px-3 py-1 rounded bg-gray-200 text-gray-700 hover:bg-purple-100"
          :class="{ 'opacity-70 cursor-not-allowed': currentPage === 1 || pending }"
          :disabled="currentPage === 1 || pending"
          @click="currentPage--"
        >
          <!-- Prev -->
           <svg class="w-6 h-6 fill-black" :class="{ 'fill-gray-200': currentPage === 1 || pending }" viewBox="0 -2 12 12" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <title>previous [#999]</title> <desc>Created with Sketch.</desc> <defs> </defs> <g id="Page-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"> <g id="Dribbble-Light-Preview" transform="translate(-104.000000, -3805.000000)" class="fill-black" :class="{ 'fill-gray-300': currentPage === 1 }"> <g id="icons" transform="translate(56.000000, 160.000000)"> <path d="M59.9990013,3645.86816 L59.9990013,3652.13116 C59.9990013,3652.84516 58.8540013,3653.25316 58.2180013,3652.82516 L53.9990013,3650.14016 L53.9990013,3652.13116 C53.9990013,3652.84516 53.4260013,3653.25316 52.7900013,3652.82516 L48.4790013,3649.69316 C47.9650013,3649.34616 47.7980013,3648.65316 48.3120013,3648.30616 L52.7900013,3645.17516 C53.4260013,3644.74616 53.9990013,3645.15416 53.9990013,3645.86816 L53.9990013,3647.85916 L58.2180013,3645.17516 C58.8540013,3644.74616 59.9990013,3645.15416 59.9990013,3645.86816" id="previous-[#999]"> </path> </g> </g> </g> </g></svg>
        </button>
        <span class="px-2 text-sm">Page {{ currentPage }} of {{ totalPages }}</span>
        <button
          class="px-3 py-1 rounded bg-gray-200 text-gray-700 hover:bg-purple-100"
          :disabled="currentPage === totalPages || pending"
          @click="currentPage++"
        >
          <!-- Next -->
          <svg class="w-6 h-6" viewBox="0 -2 12 12" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <title>next [#998]</title> <desc>Created with Sketch.</desc> <defs> </defs> <g id="Page-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"> <g id="Dribbble-Light-Preview" transform="translate(-144.000000, -3805.000000)" class="fill-black" :class="{ 'fill-gray-300': currentPage === totalPages }"> <g id="icons" transform="translate(56.000000, 160.000000)"> <path d="M99.684,3649.69353 L95.207,3652.82453 C94.571,3653.25353 94,3652.84553 94,3652.13153 L94,3650.14053 L89.78,3652.82453 C89.145,3653.25353 88,3652.84553 88,3652.13153 L88,3645.86853 C88,3645.15453 89.145,3644.74653 89.78,3645.17453 L94,3647.85953 L94,3645.86853 C94,3645.15453 94.571,3644.74653 95.207,3645.17453 L99.516,3648.30653 C100.03,3648.65353 100.198,3649.34653 99.684,3649.69353" id="next-[#998]"> </path> </g> </g> </g> </g></svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="js">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { decryptPayload, encryptPayload } from '../../cutom/encryptionDecription'

definePageMeta({
  layout: 'auth',
  middleware: ['authentication'],
})

const runtimeConfig = useRuntimeConfig()
const secretKey = runtimeConfig.public.payloadEncryptionKey

const currentPage = ref(1)
const pageSize = 15

const users = ref([])
const totalPages = ref(1)
const totalUsers = ref(0)
const pending = ref(false)
const error = ref('')

const router = useRouter()

function goToUser(id) {
  router.push(`/user-management/${id}`)
}

// Fetch users for the current page
const fetchUsers = async () => {
  pending.value = true
  error.value = ''
  try {
    const response = await $fetch(`/api/proxy/profile/admin-get-users-detail`, {
      credentials: 'include',
      method: 'POST',
      body: JSON.stringify({
        data: encryptPayload({ body: {}, query: { page: currentPage.value } }, secretKey),
      }),
    })
    // Decrypt and parse the response
    const decrypted = decryptPayload(response.data, secretKey)
    const parsed = JSON.parse(decrypted)
    users.value = Array.isArray(parsed.data.data) ? parsed.data.data : []
    totalPages.value = parsed.data.pages || 1
    totalUsers.value = parsed.data.total || 0
  } catch (e) {
    users.value = []
    totalPages.value = 1
    totalUsers.value = 0
    error.value = 'Failed to load users.'
  } finally {
    pending.value = false
  }
}

// Fetch users when page changes
watch(currentPage, () => {
  fetchUsers()
}, { immediate: true })

const paginatedUsers = computed(() => users.value)
</script>
