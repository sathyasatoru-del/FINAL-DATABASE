<template>
  <div class="min-h-screen bg-slate-100 py-10 px-4">
    <div class="max-w-2xl mx-auto">

      <!-- Page header -->
      <div class="mb-6">
        <h1 class="text-2xl font-bold text-slate-900">Site Settings</h1>
        <p class="text-slate-500 text-sm mt-1">Configure your store and preferences</p>
      </div>

      <!-- Card -->
      <div class="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">

        <h2 class="text-xs font-semibold tracking-wider text-slate-400 mb-5">SHOP IDENTITY</h2>

        <!-- Shop Logo -->
        <div class="flex items-start gap-4 mb-7">
          <div class="w-16 h-16 rounded-xl bg-blue-600 flex items-center justify-center overflow-hidden shrink-0">
            <img v-if="logoUrl" :src="logoUrl" alt="Shop logo" class="w-full h-full object-cover" />
            <svg v-else class="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8 4h8a1 1 0 011 1v14a1 1 0 01-1 1H8a1 1 0 01-1-1V5a1 1 0 011-1z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M11 18h2" />
            </svg>
          </div>

          <div>
            <p class="font-semibold text-slate-900 text-sm">Shop Logo</p>
            <p class="text-slate-400 text-xs mt-0.5 mb-3">PNG, JPG or SVG · Max 2 MB</p>

            <div class="flex items-center gap-2">
              <button
                type="button"
                @click="triggerUpload"
                class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-blue-600 text-blue-600 text-sm font-medium hover:bg-indigo-50 transition-colors"
              >
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 16V4m0 0L7 9m5-5l5 5M5 20h14" />
                </svg>
                Upload
              </button>
              <button
                type="button"
                @click="removeLogo"
                class="px-3.5 py-1.5 rounded-full border border-slate-300 text-slate-600 text-sm font-medium hover:bg-slate-50 transition-colors"
              >
                Remove
              </button>
            </div>

            <input
              ref="fileInput"
              type="file"
              accept="image/png, image/jpeg, image/svg+xml"
              class="hidden"
              @change="handleFileChange"
            />

            <p v-if="errorMsg" class="text-red-500 text-xs mt-2">{{ errorMsg }}</p>
          </div>
        </div>

        <!-- Fields -->
        <div class="space-y-5">
          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-2">Shop Name</label>
            <input
              v-model="form.shopName"
              type="text"
              class="w-full bg-slate-100 rounded-xl px-4 py-3 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600/40"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-2">Tagline</label>
            <input
              v-model="form.tagline"
              type="text"
              class="w-full bg-slate-100 rounded-xl px-4 py-3 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600/40"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-2">Contact Email</label>
            <input
              v-model="form.contactEmail"
              type="email"
              class="w-full bg-slate-100 rounded-xl px-4 py-3 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600/40"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
            <input
              v-model="form.phoneNumber"
              type="tel"
              class="w-full bg-slate-100 rounded-xl px-4 py-3 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600/40"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-2">Address</label>
            <input
              v-model="form.address"
              type="text"
              class="w-full bg-slate-100 rounded-xl px-4 py-3 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600/40"
            />
          </div>
        </div>

        <!-- Save -->
        <div class="mt-8 flex items-center gap-3">
          <button
            type="button"
            @click="saveChanges"
            class="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            Save changes
          </button>
          <span v-if="saved" class="text-sm text-emerald-600 font-medium">Saved</span>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'

const form = reactive({
  shopName: 'PhoneShop Pro',
  tagline: 'The best phones at the best prices',
  contactEmail: 'hello@phoneshop.com',
  phoneNumber: '+1 800 555-0199',
  address: '123 Market St, San Francisco, CA 94105',
})

const logoUrl = ref(null)
const fileInput = ref(null)
const errorMsg = ref('')
const saved = ref(false)

const MAX_SIZE = 2 * 1024 * 1024 // 2MB
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/svg+xml']

function triggerUpload() {
  errorMsg.value = ''
  fileInput.value.click()
}

function handleFileChange(e) {
  const file = e.target.files[0]
  if (!file) return

  if (!ALLOWED_TYPES.includes(file.type)) {
    errorMsg.value = 'Use a PNG, JPG, or SVG file.'
    e.target.value = ''
    return
  }
  if (file.size > MAX_SIZE) {
    errorMsg.value = 'File is larger than 2 MB.'
    e.target.value = ''
    return
  }

  errorMsg.value = ''
  const reader = new FileReader()
  reader.onload = (ev) => {
    logoUrl.value = ev.target.result
  }
  reader.readAsDataURL(file)
  e.target.value = ''
}

function removeLogo() {
  logoUrl.value = null
  errorMsg.value = ''
}

function saveChanges() {
  saved.value = true
  setTimeout(() => (saved.value = false), 2000)
}
</script>