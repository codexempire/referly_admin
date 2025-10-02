<template>
  <div class="flex h-screen w-full">
    <!-- Left side (70%) -->
    <div class="hidden md:flex w-[70%] h-full bg-gradient-to-br from-purple-500 via-indigo-500 to-pink-500 relative overflow-hidden">
      <!-- Abstract glowing blobs -->
      <div class="absolute top-10 left-10 w-72 h-72 bg-white/20 rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
      <div class="absolute bottom-20 right-16 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-2xl animate-bounce"></div>
      <div class="absolute top-1/3 left-1/2 w-64 h-64 bg-white/30 rounded-full mix-blend-overlay filter blur-2xl animate-ping"></div>

      <!-- Glassy abstract shapes (Watermark style) -->
      <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div class="w-[22rem] h-[22rem] rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl transform rotate-12"></div>
        <div class="absolute w-40 h-40 top-1/4 left-1/3 rounded-full bg-white/20 backdrop-blur-xl border border-white/10 shadow-lg"></div>
        <div class="absolute w-32 h-32 bottom-1/4 right-1/4 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-lg border border-white/10 shadow-lg"></div>
      </div>

      <!-- Overlay text -->
      <div class="relative z-10 flex flex-col items-center justify-center w-full text-center text-white px-8">
        <h1 class="text-5xl font-bold mb-6">Welcome Back</h1>
        <p class="text-lg max-w-md">Sign in and continue your journey with us. Your workspace, your rules.</p>
      </div>
    </div>

    <!-- Right side (30%) -->
    <div class="flex w-full md:w-[30%] h-full items-center justify-center bg-white">
      <form class="w-full max-w-sm space-y-6 px-6" @submit.prevent="handleLogin">
        <h2 class="text-3xl font-bold text-gray-800">Login</h2>

        <div>
          <label class="block text-sm font-medium text-gray-600">Email</label>
          <input
            type="email"
            v-model="email"
            class="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-600">Password</label>
          <div class="relative">
            <input
              :type="showPassword ? 'text' : 'password'"
              v-model="password"
              class="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 pr-10 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            />
            <!-- Eye Icon -->
            <button
              type="button"
              @click="togglePassword"
              class="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
            >
              <svg v-if="showPassword" class="w-6 h-6"  viewBox="0 -4 36 36" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g id="Lager_107" data-name="Lager 107" transform="translate(2 -2)"> <g id="Path_109" data-name="Path 109" fill="none" stroke-miterlimit="10"> <path d="M-2,16h0c9.9,18.667,26.1,18.667,36,0h0C24.1-2.667,7.9-2.667-2,16Z" stroke="none"></path> <path d="M 16 5.99974250793457 C 13.58262825012207 5.99974250793457 11.17097091674805 6.902427673339844 8.832014083862305 8.682699203491211 C 6.567970275878906 10.40596008300781 4.47418212890625 12.86179161071777 2.590639114379883 15.99999809265137 C 4.474178314208984 19.1381950378418 6.567958831787109 21.59402465820313 8.832014083862305 23.31728553771973 C 11.17097091674805 25.09757232666016 13.58262825012207 26.00024223327637 16 26.00024223327637 C 18.41737174987793 26.00024223327637 20.82902908325195 25.09757232666016 23.1679859161377 23.31728553771973 C 25.43204116821289 21.59402465820313 27.52582168579102 19.1381950378418 29.40936088562012 15.99999809265137 C 27.52581787109375 12.86179161071777 25.43202972412109 10.40596008300781 23.1679859161377 8.682699203491211 C 20.82902908325195 6.902427673339844 18.41737174987793 5.99974250793457 16 5.99974250793457 M 16 1.999750137329102 C 22.52499961853027 1.999750137329102 29.04999923706055 6.666500091552734 34 16 C 29.04999923706055 25.33349990844727 22.52499961853027 30.0002498626709 16 30.0002498626709 C 9.475000381469727 30.0002498626709 2.950000762939453 25.33349990844727 -2 16 C 2.950000762939453 6.666500091552734 9.475000381469727 1.999750137329102 16 1.999750137329102 Z" stroke="none" fill="#040505"></path> </g> <circle id="Ellipse_13" data-name="Ellipse 13" cx="4" cy="4" r="4" transform="translate(12 12)" fill="#040505"></circle> </g> </g></svg>
              <svg v-else class="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M2.99902 3L20.999 21M9.8433 9.91364C9.32066 10.4536 8.99902 11.1892 8.99902 12C8.99902 13.6569 10.3422 15 11.999 15C12.8215 15 13.5667 14.669 14.1086 14.133M6.49902 6.64715C4.59972 7.90034 3.15305 9.78394 2.45703 12C3.73128 16.0571 7.52159 19 11.9992 19C13.9881 19 15.8414 18.4194 17.3988 17.4184M10.999 5.04939C11.328 5.01673 11.6617 5 11.9992 5C16.4769 5 20.2672 7.94291 21.5414 12C21.2607 12.894 20.8577 13.7338 20.3522 14.5" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
            </button>
          </div>
        </div>

        <button
          :disabled="inProgress"
          type="submit"
          class="w-full rounded-lg bg-purple-500 text-white font-semibold py-2 hover:bg-purple-600 transition"
        >
          <div class="w-4 h-4 my-2 mx-auto border-2 border-t-transparent border-white rounded-full animate-spin" v-if="inProgress" />
          <p v-else>Sign In</p>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { encryptPayload, decryptPayload } from '~/cutom/encryptionDecription'

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const inProgress = ref(false)

const runtimeConfig = useRuntimeConfig()
const { $toastify } = useNuxtApp()
const router = useRouter()

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

const handleLogin = async () => {
  try {
    inProgress.value = true;
    const secretKey = useRuntimeConfig().public.payloadEncryptionKey;
    const encryptedata = encryptPayload({ body: { email: email.value, password: password.value }, query: {} }, secretKey);
    const response = await $fetch(`/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'user-agent-type': "true" },
      body: JSON.stringify({ data: encryptedata })
    })
    if (response && "message" in response) {
      $toastify.success(response.message)
      router.push('/dashboard')
    } else {
      $toastify.error('Unable to login, please try again later.')
    }
    inProgress.value = true;
  } catch (error) {
    $toastify.error(error?.response?._data?.data?.data?.message)
    inProgress.value = false;
  }
}
</script>
