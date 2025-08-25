<template>
  <div class="relative flex size-full min-h-screen flex-col group/design-root overflow-x-hidden">
    <div class="layout-container flex h-full grow flex-col">
      <header
        class="flex items-center justify-between whitespace-nowrap border-b border-solid border-[var(--medium-gray)] bg-white px-10 py-3 shadow-sm"
      >
        <div class="flex items-center gap-4 text-[var(--primary-blue)]">
          <div class="size-6">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z"
                fill="currentColor"
              ></path>
            </svg>
          </div>
          <h2
            class="text-[var(--text-primary)] text-xl font-bold leading-tight tracking-[-0.015em]"
          >
            BayarBayar
          </h2>
        </div>
        <div class="flex flex-1 items-center justify-end gap-6">
          <nav class="flex items-center gap-6">
            <a
              class="text-[var(--text-secondary)] hover:text-[var(--primary-blue)] text-sm font-medium leading-normal"
              href="#"
              >Dashboard</a
            >
            <a
              class="text-[var(--text-secondary)] hover:text-[var(--primary-blue)] text-sm font-medium leading-normal"
              href="#"
              >Receipts</a
            >
            <a
              class="text-[var(--text-secondary)] hover:text-[var(--primary-blue)] text-sm font-medium leading-normal"
              href="#"
              >Groups</a
            >
            <a
              class="text-[var(--text-secondary)] hover:text-[var(--primary-blue)] text-sm font-medium leading-normal"
              href="#"
              >Friends</a
            >
          </nav>
          <div class="flex items-center gap-4">
            <button
              class="flex size-10 items-center justify-center rounded-full bg-gray-100 text-[var(--dark-gray)] hover:bg-gray-200"
            >
              <span class="material-icons-outlined">notifications</span>
            </button>
            <div
              class="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
              style="
                background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBvR2di4qAJqT1gLrXA7sZMtX0q0vDPLBa4NHu09i1tyaP28G0NoJZ2ZJiBEasq6wKZNjfR8b299TnvEcqc-wQAl1jkGP7M21e3xqqmeJ5QdCy7XS0d3aH0Nt0a7SXzImiyyTpNO5OiFAAuPTRflcBjvzP3gD7ijG80a62jon3BhKl20BUB9L_L0QFrK-oKMKXFKwll5AOEYORdEKujDui7SW1_6lFhvmHRvB6A7_S8mrjA-9Lsq1W3zPLlMJC4FvXmYmq4_Den17uP');
              "
            ></div>
          </div>
        </div>
      </header>
      <main class="flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl">
          <div class="mb-6">
            <nav aria-label="Breadcrumb" class="flex items-center text-sm">
              <ol class="flex items-center space-x-2">
                <li>
                  <a class="text-[var(--text-secondary)] hover:text-[var(--primary-blue)]" href="#"
                    >Receipts</a
                  >
                </li>
                <li><span class="text-[var(--text-secondary)]">/</span></li>
                <li>
                  <span class="font-medium text-[var(--text-primary)]">Review &amp; Edit</span>
                </li>
              </ol>
            </nav>
            <div class="mt-4">
              <h1 class="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                Review &amp; Edit
              </h1>
              <p class="mt-1 text-sm text-[var(--text-secondary)]">
                Review and edit the extracted items from the receipt. Ensure all details are
                accurate before proceeding.
              </p>
            </div>
          </div>
          <div class="space-y-8">
            <div
              class="overflow-x-auto rounded-lg border border-[var(--medium-gray)] bg-white shadow-sm"
            >
              <table class="min-w-full divide-y divide-[var(--medium-gray)]">
                <thead class="bg-[var(--light-gray)]">
                  <tr>
                    <th
                      class="w-2/5 px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                      scope="col"
                    >
                      Item Name
                    </th>
                    <th
                      class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                      scope="col"
                    >
                      Qty
                    </th>
                    <th
                      class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                      scope="col"
                    >
                      Unit Price
                    </th>
                    <th
                      class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                      scope="col"
                    >
                      Subtotal
                    </th>
                    <th class="relative px-6 py-3" scope="col">
                      <span class="sr-only">Edit</span>
                    </th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[var(--medium-gray)] bg-white">
                  <tr class="hover:bg-gray-50" v-for="(item, index) in list" :key="index">
                    <td
                      class="whitespace-nowrap px-6 py-4 text-sm font-medium text-[var(--text-primary)]"
                    >
                      <input
                        class="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        type="text"
                        :value="item.json.name"
                      />
                    </td>
                    <td class="whitespace-nowrap px-6 py-4 text-sm text-[var(--text-secondary)]">
                      <input
                        class="w-20 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        type="number"
                        :value="item.json.quantity"
                      />
                    </td>
                    <td class="whitespace-nowrap px-6 py-4 text-sm text-[var(--text-secondary)]">
                      <input
                        class="w-24 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        type="text"
                        :value="item.json.price_per_item"
                      />
                    </td>
                    <td
                      class="whitespace-nowrap px-6 py-4 text-sm font-medium text-[var(--text-primary)]"
                    >
                      {{ rupiahFormatter(item.json.quantity * item.json.price_per_item) }}
                    </td>
                    <td class="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                      <button class="text-red-600 hover:text-red-900">
                        <span class="material-icons-outlined text-base">delete</span>
                      </button>
                    </td>
                  </tr>
                  <!-- <tr class="hover:bg-gray-50">
                    <td
                      class="whitespace-nowrap px-6 py-4 text-sm font-medium text-[var(--text-primary)]"
                    >
                      <input
                        class="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        type="text"
                        value="Iced Tea"
                      />
                    </td>
                    <td class="whitespace-nowrap px-6 py-4 text-sm text-[var(--text-secondary)]">
                      <input
                        class="w-20 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        type="number"
                        value="2"
                      />
                    </td>
                    <td class="whitespace-nowrap px-6 py-4 text-sm text-[var(--text-secondary)]">
                      <input
                        class="w-24 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        type="text"
                        value="$3.00"
                      />
                    </td>
                    <td
                      class="whitespace-nowrap px-6 py-4 text-sm font-medium text-[var(--text-primary)]"
                    >
                      $6.00
                    </td>
                    <td class="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                      <button class="text-red-600 hover:text-red-900">
                        <span class="material-icons-outlined text-base">delete</span>
                      </button>
                    </td>
                  </tr>
                  <tr class="hover:bg-gray-50">
                    <td
                      class="whitespace-nowrap px-6 py-4 text-sm font-medium text-[var(--text-primary)]"
                    >
                      <input
                        class="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        type="text"
                        value="French Fries"
                      />
                    </td>
                    <td class="whitespace-nowrap px-6 py-4 text-sm text-[var(--text-secondary)]">
                      <input
                        class="w-20 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        type="number"
                        value="1"
                      />
                    </td>
                    <td class="whitespace-nowrap px-6 py-4 text-sm text-[var(--text-secondary)]">
                      <input
                        class="w-24 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        type="text"
                        value="$4.75"
                      />
                    </td>
                    <td
                      class="whitespace-nowrap px-6 py-4 text-sm font-medium text-[var(--text-primary)]"
                    >
                      $4.75
                    </td>
                    <td class="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                      <button class="text-red-600 hover:text-red-900">
                        <span class="material-icons-outlined text-base">delete</span>
                      </button>
                    </td>
                  </tr>
                  <tr class="hover:bg-gray-50">
                    <td
                      class="whitespace-nowrap px-6 py-4 text-sm font-medium text-[var(--text-primary)]"
                    >
                      <input
                        class="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        type="text"
                        value="Cheeseburger"
                      />
                    </td>
                    <td class="whitespace-nowrap px-6 py-4 text-sm text-[var(--text-secondary)]">
                      <input
                        class="w-20 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        type="number"
                        value="1"
                      />
                    </td>
                    <td class="whitespace-nowrap px-6 py-4 text-sm text-[var(--text-secondary)]">
                      <input
                        class="w-24 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        type="text"
                        value="$10.99"
                      />
                    </td>
                    <td
                      class="whitespace-nowrap px-6 py-4 text-sm font-medium text-[var(--text-primary)]"
                    >
                      $10.99
                    </td>
                    <td class="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                      <button class="text-red-600 hover:text-red-900">
                        <span class="material-icons-outlined text-base">delete</span>
                      </button>
                    </td>
                  </tr>
                  <tr class="hover:bg-gray-50">
                    <td
                      class="whitespace-nowrap px-6 py-4 text-sm font-medium text-[var(--text-primary)]"
                    >
                      <input
                        class="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        type="text"
                        value="Chocolate Cake"
                      />
                    </td>
                    <td class="whitespace-nowrap px-6 py-4 text-sm text-[var(--text-secondary)]">
                      <input
                        class="w-20 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        type="number"
                        value="1"
                      />
                    </td>
                    <td class="whitespace-nowrap px-6 py-4 text-sm text-[var(--text-secondary)]">
                      <input
                        class="w-24 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        type="text"
                        value="$6.50"
                      />
                    </td>
                    <td
                      class="whitespace-nowrap px-6 py-4 text-sm font-medium text-[var(--text-primary)]"
                    >
                      $6.50
                    </td>
                    <td class="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                      <button class="text-red-600 hover:text-red-900">
                        <span class="material-icons-outlined text-base">delete</span>
                      </button>
                    </td>
                  </tr> -->
                </tbody>
              </table>
            </div>
            <div class="flex justify-start">
              <button
                class="btn-secondary flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium"
              >
                <span class="material-icons-outlined text-lg">add</span>
                Add Item
              </button>
            </div>
            <div class="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
              <div class="rounded-lg border border-[var(--medium-gray)] bg-white p-6 shadow-sm">
                <h3 class="text-lg font-semibold text-[var(--text-primary)]">Cost Breakdown</h3>
                <div class="mt-4 space-y-4">
                  <div>
                    <label
                      class="block text-sm font-medium text-[var(--text-secondary)]"
                      for="service-charge"
                      >Service Charge</label
                    >
                    <div class="relative mt-1 rounded-md shadow-sm">
                      <div
                        class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"
                      >
                        <span class="text-gray-500 sm:text-sm">Rp</span>
                      </div>
                      <input
                        class="form-input block w-full rounded-md pl-9 pr-12 sm:text-sm"
                        id="service-charge"
                        placeholder="0.00"
                        :value="
                          formatter((data?.service_charge_percentage / 100) * data?.subtotal) ||
                          '0.00'
                        "
                        type="text"
                      />
                    </div>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-[var(--text-secondary)]" for="tax"
                      >Tax</label
                    >
                    <div class="relative mt-1 rounded-md shadow-sm">
                      <div
                        class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"
                      >
                        <span class="text-gray-500 sm:text-sm">Rp</span>
                      </div>
                      <input
                        class="form-input block w-full rounded-md pl-9 pr-12 sm:text-sm"
                        id="tax"
                        placeholder="0.00"
                        type="text"
                        :value="formatter((data?.tax_percentage / 100) * data?.subtotal) || '0.00'"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      class="block text-sm font-medium text-[var(--text-secondary)]"
                      for="discount"
                      >Discount</label
                    >
                    <div class="relative mt-1 rounded-md shadow-sm">
                      <div
                        class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"
                      >
                        <span class="text-gray-500 sm:text-sm">Rp</span>
                      </div>
                      <input
                        class="form-input block w-full rounded-md pl-9 pr-12 sm:text-sm"
                        id="discount"
                        placeholder="0.00"
                        type="text"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div class="rounded-lg border border-[var(--medium-gray)] bg-white p-6 shadow-sm">
                <h3 class="text-lg font-semibold text-[var(--text-primary)]">Additional Costs</h3>
                <div class="mt-4 space-y-4">
                  <div>
                    <label
                      class="block text-sm font-medium text-[var(--text-secondary)]"
                      for="parking"
                      >Parking</label
                    >
                    <div class="relative mt-1 rounded-md shadow-sm">
                      <div
                        class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"
                      >
                        <span class="text-gray-500 sm:text-sm">Rp</span>
                      </div>
                      <input
                        class="form-input block w-full rounded-md pl-9 pr-12 sm:text-sm"
                        id="parking"
                        placeholder="0.00"
                        type="text"
                      />
                    </div>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-[var(--text-secondary)]" for="tips"
                      >Tips</label
                    >
                    <div class="relative mt-1 rounded-md shadow-sm">
                      <div
                        class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"
                      >
                        <span class="text-gray-500 sm:text-sm">Rp</span>
                      </div>
                      <input
                        class="form-input block w-full rounded-md pl-9 pr-12 sm:text-sm"
                        id="tips"
                        placeholder="0.00"
                        type="text"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              class="flex items-center justify-between rounded-lg border border-[var(--medium-gray)] bg-white p-4 shadow-sm"
            >
              <div class="flex items-center gap-4">
                <div
                  class="flex items-center justify-center rounded-full bg-red-100 p-2 text-[var(--warning-red)]"
                >
                  <span class="material-icons-outlined">warning_amber</span>
                </div>
                <div>
                  <p class="text-sm font-medium text-[var(--text-secondary)]">
                    Total from receipt:
                    <span class="font-bold text-[var(--text-primary)]">{{
                      rupiahFormatter(data?.total_amount) || '0.00'
                    }}</span>
                  </p>
                  <p class="text-sm font-medium text-[var(--text-secondary)]">
                    Calculated Total:
                    <span class="font-bold text-[var(--text-primary)]">
                      {{ rupiahFormatter(data?.total_amount) || '-' }}</span
                    >
                  </p>
                  <p class="text-xs text-[var(--warning-red)]">
                    Totals do not match. Please review the items and costs.
                  </p>
                </div>
              </div>
              <div class="text-right">
                <p class="text-lg font-semibold text-[var(--text-primary)]">Total</p>
                <p class="text-2xl font-bold text-[var(--green-accent)]">
                  {{ rupiahFormatter(data?.total_amount) || '0.00' }}
                </p>
              </div>
            </div>
            <div class="flex justify-end pt-4">
              <!-- open pop up to share link when this button clicked -->
              <button
                class="btn-primary rounded-md px-6 py-2 text-sm font-semibold shadow-sm"
                @click="openPopup"
              >
                Share
              </button>
              <div v-if="isPopupVisible" class="popup-overlay">
                <div class="popup-content">
                  <p>Share this link:</p>
                  <input type="text" :value="shareLink" readonly class="share-link-input" />
                  <button
                    class="btn-primary rounded-md px-6 py-2 text-sm font-semibold shadow-sm"
                    @click="copyToClipboard"
                  >
                    Copy Link
                  </button>
                  <!-- <button class="btn-primary rounded-md" @click="copyToClipboard">Copy Link</button> -->
                  <!-- <button @click="closePopup">Close</button> -->

                  <button
                    class="btn-danger rounded-md px-6 py-2 text-sm font-semibold shadow-sm ml-5"
                    @click="closePopup"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import apiClient from '../services/api'
import { useRoute, useRouter } from 'vue-router'

// const listData = ref()
// const additional = ref()

const data = ref()
const list = ref()

onMounted(async () => {
  const route = useRoute()
  const claimId = route.params.id as string

  try {
    const response = await apiClient.post('webhook/details', {
      id: claimId,
    })

    // console.log('response', response)
    data.value = response.data[0].data || {}

    list.value = response.data[0].list || []

    // console.log('data', data.value)
    // console.log('list', list.value)
  } catch (err) {
    console.error(err)
  } finally {
  }
})

const rupiahFormatter = (value: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
  }).format(value)
}

const formatter = (value: number) => {
  return new Intl.NumberFormat('id-ID').format(value)
}

const router = useRouter()
const isPopupVisible = ref(false)
const shareLink = ref('localhost:5173/claim/' + router.currentRoute.value.params.id || '') // Replace with your dynamic link

const openPopup = () => {
  isPopupVisible.value = true
}

const closePopup = () => {
  isPopupVisible.value = false
}

const copyToClipboard = () => {
  navigator.clipboard.writeText(shareLink.value)
  alert('Link copied to clipboard!')
  router.push('/claim/' + router.currentRoute.value.params.id) // Redirect to dashboard after copying
}
</script>

<style scoped>
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.popup-content {
  background: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}

.share-link-input {
  width: 100%;
  margin: 10px 0;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
</style>
