<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  basePrice: {
    type: Number,
    default: 180,
  },
  roomName: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['submit'])

const checkIn = ref('')
const checkOut = ref('')
const guests = ref(2)
const specialRequests = ref('')

const nights = computed(() => {
  if (!checkIn.value || !checkOut.value) return 0
  const start = new Date(checkIn.value)
  const end = new Date(checkOut.value)
  const diff = (end - start) / (1000 * 60 * 60 * 24)
  return diff > 0 ? diff : 0
})

const totalPrice = computed(() => {
  if (!nights.value) return 0
  return nights.value * props.basePrice
})

watch([checkIn, checkOut], () => {
  if (nights.value === 0 && checkIn.value && checkOut.value) {
    // jednostavna validacija datuma
    checkOut.value = ''
  }
})

const handleSubmit = () => {
  emit('submit', {
    checkIn: checkIn.value,
    checkOut: checkOut.value,
    guests: guests.value,
    specialRequests: specialRequests.value,
    nights: nights.value,
    totalPrice: totalPrice.value,
    roomName: props.roomName,
  })
}
</script>

<template>
  <form class="space-y-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-100" @submit.prevent="handleSubmit">
    <div class="grid gap-4 sm:grid-cols-2">
      <div class="space-y-1.5">
        <label class="block text-xs font-medium text-gray-700">Datum dolaska</label>
        <input
          v-model="checkIn"
          type="date"
          class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-rohan-gold focus:outline-none focus:ring-1 focus:ring-rohan-gold"
        />
      </div>
      <div class="space-y-1.5">
        <label class="block text-xs font-medium text-gray-700">Datum odlaska</label>
        <input
          v-model="checkOut"
          type="date"
          class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-rohan-gold focus:outline-none focus:ring-1 focus:ring-rohan-gold"
        />
      </div>
    </div>

    <div class="space-y-1.5">
      <label class="block text-xs font-medium text-gray-700">Broj gostiju</label>
      <input
        v-model.number="guests"
        type="number"
        min="1"
        max="6"
        class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-rohan-gold focus:outline-none focus:ring-1 focus:ring-rohan-gold"
      />
    </div>

    <div class="space-y-1.5">
      <label class="block text-xs font-medium text-gray-700">Posebna napomena</label>
      <textarea
        v-model="specialRequests"
        rows="3"
        class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-rohan-gold focus:outline-none focus:ring-1 focus:ring-rohan-gold"
        placeholder="Npr. kasni check-in, alergije, dječji krevetić..."
      />
    </div>

    <div class="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2 text-xs sm:text-sm">
      <div>
        <p class="font-medium text-rohan-dark">
          {{ nights || '-' }} noćenja
        </p>
        <p class="text-gray-500">
          Osnovna cijena: {{ basePrice }} € / noć
        </p>
      </div>
      <div class="text-right">
        <p class="text-xs text-gray-500">Ukupno</p>
        <p class="text-base font-semibold text-rohan-dark">
          {{ totalPrice ? totalPrice + ' €' : '-' }}
        </p>
      </div>
    </div>

    <button
      type="submit"
      class="w-full rounded-full bg-rohan-gold px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-yellow-600 disabled:cursor-not-allowed disabled:opacity-60"
      :disabled="!nights"
    >
      Pošalji upit za rezervaciju
    </button>
  </form>
</template>

