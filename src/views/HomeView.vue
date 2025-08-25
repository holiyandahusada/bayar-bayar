<template>
  <div class="flex flex-col min-h-screen">
    <header class="sticky top-0 z-10 w-full bg-white/80 backdrop-blur-md">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="text-blue-600 h-8 w-8">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z"
                  fill="currentColor"
                ></path>
              </svg>
            </div>
            <h1 class="text-xl font-bold text-gray-900">BayarBayar</h1>
          </div>
          <div class="flex items-center gap-4">
            <nav class="hidden md:flex items-center gap-6">
              <a
                class="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
                href="/"
                >Upload Bill</a
              >
              <a
                class="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
                href="/claim"
                >Claim</a
              >
              <a
                class="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
                href="#"
                >History</a
              >
            </nav>
            <button
              class="relative rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <span class="sr-only">View notifications</span>
              <svg
                fill="currentColor"
                height="24"
                viewBox="0 0 256 256"
                width="24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z"
                ></path>
              </svg>
            </button>
            <div
              class="h-10 w-10 rounded-full bg-cover bg-center"
              style="
                background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBJjRPy9TVGvai8NEStehqK_ZGnXsenugzcGabrfY_wSGMMCjLB8NVJPQlmdw2-DRU8KGEN2aIG0nk_kjiEpYbbaathWNH9EMlmcSIcMYS_v295k_N5FEv0wizUjjGnpHZRyTQ37zxmeRzBAXaqzMpxE5fhvGj0Zcu4wZHW1Rb6iUXl6OWhCnzP6u-72rIzSvlRxr_XKtG-UNygOJ1P6r7XfxgeDA3xZz3FAm1uP9SOx62NTyJyYnAPqGodjG-4C0FsfJSFqEstZ6BV');
              "
            ></div>
          </div>
        </div>
      </div>
    </header>
    <main class="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      <div class="w-full max-w-7xl mx-auto">
        <div class="grid lg:grid-cols-1 gap-8 items-start">
          <div class="bg-white rounded-2xl shadow-sm p-8 space-y-6">
            <div class="text-center">
              <h1 class="text-2xl font-bold text-[#0d141c] tracking-tight">Upload Receipts</h1>
              <p class="mt-2 text-sm text-gray-600">
                Split bills easily by uploading your receipts.
              </p>
            </div>

            <div
              class="relative flex flex-col items-center justify-center w-full h-48 bg-white rounded-xl border-2 border-dashed border-gray-300 hover:border-[var(--primary-color)] transition-all duration-300 ease-in-out cursor-pointer group"
              id="dropzone"
            >
              <div
                class="absolute inset-0 bg-[var(--light-blue-bg)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
              ></div>
              <div class="flex flex-col items-center justify-center pt-5 pb-6 z-10">
                <div role="status" v-if="isLoading">
                  <svg
                    aria-hidden="true"
                    class="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
                    viewBox="0 0 100 101"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                      fill="currentColor"
                    />
                    <path
                      d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                      fill="currentFill"
                    />
                  </svg>
                  <span class="sr-only">Loading...</span>
                </div>
                <template v-if="!selectedFile">
                  <svg
                    class="w-8 h-8 mb-3 text-gray-500 group-hover:text-[var(--primary-color)] transition-colors"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9 8.25H7.5a2.25 2.25 0 00-2.25 2.25v9a2.25 2.25 0 002.25 2.25h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25H15M9 12l3 3m0 0l3-3m-3 3V2.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>
                  </svg>
                  <p class="mb-2 text-md font-bold text-[#0d141c]">
                    Drag and drop your receipt here
                  </p>
                  <p class="text-xs text-gray-500">PNG, JPG, or PDF</p>
                </template>
                <div v-if="selectedFile" class="text-lg text-gray-500">{{ selectedFile.name }}</div>
                <!-- delete selected file -->
              </div>
              <!-- <input multiple type="file" /> -->
              <input type="file" class="hidden" id="file-upload" @change="handleFileBrowse" />
            </div>
            <div class="flex flex-col items-center space-y-2" v-if="!selectedFile">
              <span class="text-gray-500 text-sm mb-2">or</span>
              <label
                class="cursor-pointer inline-flex items-center justify-center rounded-full h-10 px-5 bg-[var(--primary-color)] text-white text-sm font-bold tracking-wide shadow-md hover:bg-blue-600 transition-colors"
                for="file-upload"
              >
                Browse Files
              </label>
            </div>

            <!-- <div class="grid lg:grid-cols-1 gap-8 items-start"></div> -->
            <div class="flex flex-col items-center space-y-2" v-if="selectedFile">
              <label
                class="cursor-pointer inline-flex items-center justify-center rounded-full h-10 px-5 bg-[var(--red-danger)] text-white text-sm font-bold tracking-wide shadow-md hover:bg-[var(--red-100)] transition-colors"
                @click="selectedFile = null"
              >
                Delete
              </label>

              <label
                class="cursor-pointer inline-flex items-center justify-center rounded-full h-10 px-5 bg-[var(--primary-color)] text-white text-sm font-bold tracking-wide shadow-md hover:bg-blue-600 transition-colors"
                @click="uploadFile"
              >
                Submit
              </label>
            </div>
          </div>
        </div>
        <!-- <div class="grid lg:grid-cols-2 gap-8 items-start mt-8">
          <div class="bg-white rounded-2xl shadow-sm p-8 space-y-6">
            <h2 class="text-2xl font-bold text-[#0d141c]">
              Uploaded Items {{ `- ${data?.merchantName}` }}
            </h2>
            <div class="bg-white rounded-lg border border-gray-200">
              <div class="h-[480px] overflow-y-auto">
                <ul class="divide-y divide-gray-200">
                  <li class="p-4 hover:bg-gray-50" v-for="item in data?.items" :key="item">
                    <div class="grid grid-cols-[1fr_auto_auto_auto] items-center gap-4">
                      <div class="has-tooltip relative">
                        <span class="font-medium text-gray-800 truncate block max-w-[200px]">
                          {{ item.itemName }}
                        </span>
                        <div
                          class="tooltip p-2 text-sm text-white bg-gray-900 rounded-md -mt-10 -ml-2"
                        >
                          {{ item.itemName }}
                        </div>
                      </div>
                      <span class="text-sm text-gray-600">Qty: {{ item.quantity }}</span>
                      <span class="font-semibold text-gray-800">{{
                        rupiahFormatter(item.totalPrice)
                      }}</span>
                      <button class="text-[var(--primary-color)] hover:text-blue-700">
                        <svg
                          class="feather feather-edit-2"
                          fill="none"
                          height="18"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          viewBox="0 0 24 24"
                          width="18"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                        </svg>
                      </button>
                    </div>
                  </li>

                  <li
                    class="p-4 bg-[var(--light-blue-bg)] border-y-2 border-[var(--primary-color)] hidden"
                  >
                    <div class="space-y-3">
                      <div class="grid grid-cols-[1fr_auto_auto] gap-4 items-end">
                        <div class="flex-grow">
                          <label
                            class="text-xs font-medium text-[var(--darker-blue-text)]"
                            for="item-name-edit"
                            >Item Name</label
                          >
                          <input
                            class="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] text-sm"
                            id="item-name-edit"
                            type="text"
                            value="Margherita Pizza"
                          />
                        </div>
                        <div class="w-20">
                          <label
                            class="text-xs font-medium text-[var(--darker-blue-text)]"
                            for="item-qty-edit"
                            >Qty</label
                          >
                          <input
                            class="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] text-sm"
                            id="item-qty-edit"
                            type="number"
                            value="1"
                          />
                        </div>
                        <div class="w-24">
                          <label
                            class="text-xs font-medium text-[var(--darker-blue-text)]"
                            for="item-price-edit"
                            >Price</label
                          >
                          <input
                            class="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] text-sm"
                            id="item-price-edit"
                            type="text"
                            value="$14.50"
                          />
                        </div>
                      </div>
                      <div class="flex items-center justify-end gap-2 pt-2">
                        <button
                          class="inline-flex items-center justify-center rounded-md h-8 px-3 bg-gray-200 text-gray-700 text-xs font-bold tracking-wide hover:bg-gray-300 transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          class="inline-flex items-center justify-center rounded-md h-8 px-3 bg-[var(--primary-color)] text-white text-xs font-bold tracking-wide shadow-sm hover:bg-blue-600 transition-colors"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
              <div class="p-4 border-t border-gray-200">
                <div class="flex justify-between items-center">
                  <span class="text-lg font-bold text-[var(--darker-blue-text)]">Sub Total</span>
                  <span class="text-xl font-bold"> {{ rupiahFormatter(data?.subtotal) }}</span>
                </div>
              </div>
              <div class="p-4 border-t border-gray-200">
                <div class="flex justify-between items-center">
                  <span class="text-lg font-bold text-[var(--darker-blue-text)]"
                    >Service Charge</span
                  >
                  <span class="text-xl font-bold"> {{ rupiahFormatter(data?.serviceCharge) }}</span>
                </div>
              </div>
              <div class="p-4 border-t border-gray-200">
                <div class="flex justify-between items-center">
                  <span class="text-lg font-bold text-[var(--darker-blue-text)]">Tax</span>
                  <span class="text-xl font-bold"> {{ rupiahFormatter(data?.tax) }}</span>
                </div>
              </div>
              <div class="p-4 border-t border-gray-200">
                <div class="flex justify-between items-center">
                  <span class="text-lg font-bold text-[var(--darker-blue-text)]">Total Price</span>
                  <span class="text-xl font-bold text-[var(--primary-color)]">
                    {{ rupiahFormatter(data?.grandTotal) }}</span
                  >
                </div>
              </div>
            </div>
          </div>
          <div class="bg-white rounded-2xl shadow-sm p-8 space-y-6">
            <h2 class="text-2xl font-bold text-[var(--darker-blue-text)]">Payment Method</h2>
            <div class="space-y-4">
              <div
                class="border border-gray-200 rounded-lg p-4 flex items-center justify-between cursor-pointer hover:border-[var(--primary-color)] transition-colors"
              >
                <div class="flex items-center gap-3">
                  <svg
                    class="text-[var(--darker-blue-text)]"
                    fill="none"
                    height="24"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewBox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect height="16" rx="2" ry="2" width="22" x="1" y="4"></rect>
                    <line x1="1" x2="23" y1="10" y2="10"></line>
                  </svg>
                  <span class="font-medium text-gray-700">Credit / Debit Card</span>
                </div>
                <input
                  class="form-radio h-4 w-4 text-[var(--primary-color)] focus:ring-[var(--primary-color)]"
                  name="payment_method"
                  type="radio"
                />
              </div>
              <div class="border-2 border-gray-200 rounded-lg p-4 space-y-4 bg-gray-50">
                <div
                  class="flex items-center justify-between cursor-pointer"
                  onclick="document.getElementById('bank_transfer_radio').checked = true;"
                >
                  <div class="flex items-center gap-3">
                    <svg
                      class="text-[var(--darker-blue-text)]"
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewBox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M3 12h18M3 6h18M3 18h18"></path>
                    </svg>
                    <span class="font-medium text-gray-700">Bank Transfer</span>
                  </div>
                  <input
                    checked="true"
                    class="form-radio h-4 w-4 text-[var(--primary-color)] focus:ring-[var(--primary-color)]"
                    id="bank_transfer_radio"
                    name="payment_method"
                    type="radio"
                  />
                </div>
                <div class="space-y-4 pt-4 border-t border-gray-200" id="bank_details">
                  <div>
                    <label
                      class="text-sm font-medium text-[var(--darker-blue-text)]"
                      for="bank-selection"
                      >Select Bank</label
                    >
                    <div class="relative mt-1">
                      <select
                        class="custom-select w-full p-2 border border-gray-300 rounded-md focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] bg-white"
                        id="bank-selection"
                      >
                        <option>Bank BCA</option>
                        <option>Bank BRI</option>
                        <option>Mandiri</option>
                        <option>Gopay</option>
                        <option>OVO</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label
                      class="text-sm font-medium text-[var(--darker-blue-text)]"
                      for="account-number"
                      >Account Number</label
                    >
                    <input
                      class="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)]"
                      id="account-number"
                      placeholder="Enter account number"
                      type="text"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div class="flex justify-end pt-2">
              <button
                class="flex min-w-[120px] items-center justify-center rounded-full h-12 px-6 bg-[var(--primary-color)] text-white text-sm font-bold tracking-wide shadow-md hover:bg-blue-600 transition-colors"
              >
                <span class="truncate">Create Payment Link</span>
              </button>
            </div>
            <div class="bg-[var(--surface-color)] p-2 rounded-2xl">
              <h2 class="text-2xl font-bold text-[var(--darker-blue-text)]">Share Link</h2>
              <p class="text-sky-800/80 mb-6 text-sm">
                Your payment link is ready. Share it with your friends!
              </p>
              <div class="relative bg-gray-50 rounded-xl p-4 flex items-center justify-between">
                <span class="text-sm font-mono truncate pr-20 text-sky-900"
                  >https://billsplit.io/pay/a1b2c3d4
                </span>
                <button
                  class="absolute right-2 top-1/2 -translate-y-1/2 bg-[var(--primary-color)] text-white font-bold text-xs px-4 py-2 rounded-full hover:bg-gray-700 transition-colors"
                >
                  Copy Link
                </button>
              </div>
              <div class="mt-6 flex items-center justify-center gap-4">
                <button
                  class="h-12 w-12 flex items-center justify-center bg-white/50 rounded-full hover:bg-[var(--primary-color)] transition-colors group"
                >
                  <svg
                    class="w-6 h-6 text-sky-800/70 group-hover:text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 4.315 1.924 6.219l-1.056 3.864 3.952-1.045z"
                    ></path>
                  </svg>
                </button>
                <button
                  class="h-12 w-12 flex items-center justify-center bg-white/50 rounded-full hover:bg-[var(--primary-color)] transition-colors group"
                >
                  <svg
                    class="w-6 h-6 text-sky-800/70 group-hover:text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z"
                    ></path>
                  </svg>
                </button>
              </div>
              <p
                class="text-center text-sm text-[var(--primary-color)] mt-4 h-5 opacity-0 transition-opacity"
                id="copy-confirmation"
              >
                Link copied to clipboard!
              </p>
            </div>
          </div>
        </div> -->
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import apiClient from '../services/api'
import { useRouter } from 'vue-router'

const router = useRouter()
const data = ref()
const isLoading = ref(false)
const selectedFile = ref<File | null>(null)
const handleFileBrowse = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    selectedFile.value = target.files[0]
  }
}

const uploadFile = async () => {
  if (selectedFile.value) {
    isLoading.value = true
    try {
      const response = await apiClient.post(
        'webhook/upload',
        {
          file: selectedFile.value,
        },
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      )
      data.value = response.data.data.id
      // console.log('id', response.data.data.id, data.value)
      router.push({
        path: `/review/${data.value}`,
      })
      console.log('File uploaded successfully:', response.data)
    } catch (err) {
      console.error(err)
    } finally {
      selectedFile.value = null
      isLoading.value = false
    }
  } else {
    console.error('No file selected for upload')
  }
}

// const rupiahFormatter = (value: number) => {
//   return new Intl.NumberFormat('id-ID', {
//     style: 'currency',
//     currency: 'IDR',
//   }).format(value)
// }
</script>
