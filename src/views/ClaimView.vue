<template>
  <body class="bg-gray-50 text-gray-800">
    <div
      class="relative flex min-h-screen flex-col"
      style="font-family: Inter, 'Noto Sans', sans-serif"
    >
      <header class="sticky top-0 z-20 w-full bg-white/80 backdrop-blur-lg">
        <div
          class="container mx-auto flex items-center justify-between border-b border-solid border-[var(--border-color)] px-4 sm:px-6 lg:px-8 py-3"
        >
          <div class="flex items-center gap-3 text-[var(--text-primary)]">
            <div class="size-8 text-[var(--primary-blue)]">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z"
                  fill="currentColor"
                ></path>
              </svg>
            </div>
            <h1 class="text-xl font-bold tracking-tight">BayarBayar</h1>
          </div>
          <div class="flex items-center gap-4">
            <button
              class="flex size-10 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-gray-100 hover:text-[var(--text-primary)]"
            >
              <span class="material-icons-outlined">help_outline</span>
            </button>
            <div
              class="size-10 rounded-full bg-cover bg-center"
              style="
                background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDje4Z9Vw6FgPupw-IOchevM_7YjFanvm6Dul1mWPFj7khCNzTQTbMOq6BJOR5bW8BDrexjOWj8dFVJ7iJ6-YYqQiJJ3M8lq9-EowfrCII6mL-DoW8V1E7Ij5VHGg42mRfW4Tn3dmiggic2WUcRMxpIyTGWu9A3L6f8QLQIWzOYzngSM9NqKVPTC8zD0r4iGAGN1DuCerm7UM2h8qCefbYZVk_prK8blPJ5egmki_K44VMIbzQe3lKYg5lIH9SPvrHckEX8iK8F3iIf');
              "
            ></div>
          </div>
        </div>
      </header>
      <main class="container mx-auto flex-1 px-4 sm:px-6 lg:px-8 py-8">
        <div class="mx-auto max-w-4xl">
          <div class="mb-8">
            <h2 class="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Claim Items
            </h2>
            <p class="mt-2 text-base text-[var(--text-secondary)]">
              Select items to claim. You can also split items with others.
            </p>
          </div>
          <div class="grid grid-cols-1 gap-4">
            <div
              :class="{
                'cursor-pointer': item.quantity > 0,
                'flex cursor-not-allowed items-center justify-between gap-4 rounded-lg border border-[var(--border-color)] bg-gray-50 p-4 opacity-70':
                  item.quantity === 0,
              }"
              class="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-[var(--border-color)] bg-white p-4 transition-shadow hover:shadow-md"
              v-for="(item, index) in listData"
              :key="item"
            >
              <div
                style="
                  /* Menentukan ukuran agar menjadi persegi */
                  width: 45px;
                  height: 45px;

                  /* Menjadikannya lingkaran sempurna */
                  border-radius: 50%;

                  /* Properti untuk menengahkan angka (konten) */
                  display: flex;
                  align-items: center;
                  justify-content: center;

                  /* Properti styling Anda yang sudah ada */
                  margin-right: 12px;
                  font-size: 16px;
                  font-weight: 900;
                  background: #d3d3d3;
                  color: black; /* Opsional: agar angka lebih terlihat */
                "
              >
                {{ index + 1 }}
              </div>
              <div class="flex-1">
                <p class="text-lg font-semibold text-[var(--text-primary)]">{{ item.name }}</p>
                <p class="text-sm text-[var(--text-secondary)]">
                  Qty: {{ item.quantity }}, Price: {{ rupiahFormatter(item.price_per_item) }}
                </p>
              </div>
              <div class="flex items-center gap-3">
                <div class="flex -space-x-2">
                  <img
                    alt="User 1"
                    class="inline-block size-8 rounded-full ring-2 ring-white"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBT1VsdJbqDkRXVmXUBrJg1WxTOylalJ_l89XEaeoTmtumS1Gf9ps9XxYReE6Vb98jR0KNqLedVGIA7qwGXD1sTHOp0h7jofFRy835KwjJXkpZAfyW2yoK2LV_pi50tkWF73Ry5m4u5AiLiYel19elDlJeQ8UYOCkD4fQ4T8pJTWPs4RIohyyJIpbTEhasLUq1giBjEvGagVzBlrTQcjDsc4-l2Ubd8PIwl36WmJ1gsKQoMhSEIgb7Dni578pqJSgvsgoUDMPcvpvOt"
                  />
                  <img
                    alt="User 2"
                    class="inline-block size-8 rounded-full ring-2 ring-white"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6UqjIhVVB0SoyMOoIwBe8a-5nWLDK3P-Ls_t6eHeE7yO13irt_VTNyk4hx5DQ0e85RUkhmB0cPgBAZ4g2u7yGuwhd6MVTxxAvAxI5-bhhWTC-AqH82lYt7pmPImmZTnTFeaSR75R7XFW8IPiW-DAaiqSIg2MiaIOjP213xhsnBbHwPNwXrWJXk0eUDBXFTZyDg5jzJYzq2ytIWt4TBhoibQKBmUIih6bnUeOQsPrZt8kmNh7FJaRRqvKKZwM94564p7K0jsIz28nW"
                  />
                </div>
                <span
                  :class="{
                    'btn-primary text-[var(--primary-blue)]': item.quantity > 0,
                    'bg-gray-100 text-gray-600': item.quantity === 0,
                  }"
                  class="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600"
                  @click="item.quantity = Math.max(0, item.quantity - 1)"
                >
                  {{ item.quantity > 0 ? 'claim' : 'claimed' }}
                </span>
                <!-- <button
                  class="flex size-10 items-center justify-center rounded-full bg-[var(--primary-blue)] text-lg font-bold text-white hover:bg-blue-700"
                  @click="item.quantity = item.quantity + 1"
                >
                  +
                </button>
                <button
                  class="flex size-10 items-center justify-center rounded-full bg-gray-100 text-lg font-bold text-gray-600 hover:bg-gray-200"
                  @click="item.quantity = Math.max(0, item.quantity - 1)"
                >
                  Claim
                </button> -->
              </div>
            </div>

            <!-- <div
              class="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-[var(--border-color)] bg-white p-4 transition-shadow hover:shadow-md"
            >
              <div class="flex-1">
                <p class="text-lg font-semibold text-[var(--text-primary)]">Garlic Bread</p>
                <p class="text-sm text-[var(--text-secondary)]">
                  Qty: 5, Unit: $1.50, Subtotal: $7.50
                </p>
              </div>
              <div class="flex items-center gap-3">
                <div class="flex -space-x-2">
                  <img
                    alt="User 1"
                    class="inline-block size-8 rounded-full ring-2 ring-white"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlPCo0LBomdCUTcCD72bTsjwUK4F1jcLpZwE2GAEqnaFu_EOAPkTAo3fwIGymRxt7M2-T1CBz_gZQweBqbQlkzn050ih_xoHnocUkFSPqSAZJot5vsU2KjC5FazgPnAioraiHBSWm56coDXCCcFDOBNmZQjO3v8Iv_NLN34O-eVE0x8vYy45PgqTBqK9BimpAVbA4ACKYJTFkamzK4--1KKXeXG7H_KzvZ_VuUm34nqK85qkH14qiEURHh_ePFiZDlunrBjDcyx2UT"
                  />
                </div>
                <span
                  class="rounded-full bg-[var(--light-blue-bg)] px-3 py-1 text-sm font-medium text-[var(--primary-blue)]"
                  >3/5 claimed</span
                >
              </div>
            </div>
            <div
              class="flex cursor-not-allowed items-center justify-between gap-4 rounded-lg border border-[var(--border-color)] bg-gray-50 p-4 opacity-70"
            >
              <div class="flex-1">
                <p class="text-lg font-semibold text-[var(--text-primary)]">Caesar Salad</p>
                <p class="text-sm text-[var(--text-secondary)]">
                  Qty: 1, Unit: $8.00, Subtotal: $8.00
                </p>
              </div>
              <div
                class="flex items-center gap-2 rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-800"
              >
                <span class="material-icons-outlined text-base">lock</span>
                <span>Locked by Alex</span>
              </div>
            </div>
            <div
              class="group relative flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-[var(--border-color)] bg-white p-4 transition-shadow hover:shadow-md"
            >
              <div class="flex-1">
                <p class="text-lg font-semibold text-[var(--text-primary)]">Soda Pitcher</p>
                <p class="text-sm text-[var(--text-secondary)]">
                  Qty: 1, Unit: $6.00, Subtotal: $6.00
                </p>
              </div>
              <div class="flex items-center gap-3">
                <span class="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600"
                  >0/1 claimed</span
                >
                <span
                  class="material-icons-outlined text-xl text-[var(--green-accent)] opacity-0 transition-opacity group-hover:opacity-100"
                  >add_circle_outline</span
                >
              </div>
            </div> -->
          </div>
        </div>
      </main>
      <div
        class="claim-drawer fixed bottom-0 left-0 right-0 z-30 translate-y-full transform rounded-t-2xl border-t border-gray-200 bg-white"
      >
        <div class="container mx-auto max-w-4xl p-6">
          <div class="flex items-start justify-between">
            <div>
              <h3 class="text-2xl font-bold">Claim: Garlic Bread</h3>
              <p class="text-[var(--text-secondary)]">2 of 5 still available</p>
            </div>
            <button class="text-gray-500 hover:text-gray-800">
              <span class="material-icons-outlined">close</span>
            </button>
          </div>
          <div class="mt-6 space-y-6">
            <div>
              <label class="block text-sm font-medium text-gray-700" for="quantity"
                >How many are you claiming?</label
              >
              <div class="mt-2 flex items-center gap-4">
                <button
                  class="flex size-10 items-center justify-center rounded-full bg-gray-100 text-lg font-bold text-gray-600 hover:bg-gray-200"
                >
                  -
                </button>
                <input
                  class="w-16 rounded-md border-gray-300 text-center text-lg font-bold shadow-sm focus:border-[var(--primary-blue)] focus:ring-[var(--primary-blue)]"
                  id="quantity"
                  type="text"
                  value="1"
                />
                <button
                  class="flex size-10 items-center justify-center rounded-full bg-[var(--primary-blue)] text-lg font-bold text-white hover:bg-blue-700"
                >
                  +
                </button>
              </div>
            </div>
            <div>
              <label class="flex cursor-pointer items-center">
                <input
                  class="h-4 w-4 rounded border-gray-300 text-[var(--primary-blue)] focus:ring-[var(--primary-blue)]"
                  type="checkbox"
                />
                <span class="ml-3 text-sm font-medium text-gray-700"
                  >Split this item with others?</span
                >
              </label>
            </div>
            <div class="rounded-md border border-gray-200 bg-gray-50 p-4">
              <p class="font-medium">Your subtotal for this item:</p>
              <p class="text-2xl font-bold text-[var(--green-accent)]">$1.50</p>
            </div>
          </div>
        </div>
      </div>
      <footer
        class="sticky bottom-0 z-20 w-full border-t border-solid border-[var(--border-color)] bg-white/80 backdrop-blur-lg"
      >
        <div class="container mx-auto max-w-4xl px-4 py-3 sm:px-6 lg:px-8">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="flex-1">
              <span class="text-sm text-[var(--text-secondary)]">Your current total</span>
              <p class="text-2xl font-bold text-[var(--text-primary)]">Rp24.000,00</p>
            </div>
            <button
              class="flex h-12 flex-1 items-center justify-center rounded-lg bg-[var(--green-accent)] px-6 text-base font-bold text-white shadow-sm transition-colors hover:bg-green-600 sm:flex-none"
            >
              Done Claiming
            </button>
          </div>
        </div>
      </footer>
    </div>
  </body>
</template>
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import apiClient from '../services/api'
import { useRoute } from 'vue-router'

const listData = ref()

onMounted(async () => {
  const route = useRoute()
  const claimId = route.params.id as string

  // Fetch claim details using the claimId
  try {
    const response = await apiClient.post(
      'webhook/claim',
      {
        id: claimId,
      },
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    )
    listData.value = response.data
    console.log('listData', listData.value)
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
</script>
