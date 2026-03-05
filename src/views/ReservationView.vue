<script setup>
import { computed, onMounted, ref } from 'vue'
import ReservationForm from '../components/ReservationForm.vue'

const loading = ref(false)
const error = ref('')
const lastRequest = ref(null)

const rooms = [
  { id: 1, name: 'Deluxe soba s pogledom na planinu', price: 180 },
  { id: 2, name: 'Obiteljski apartman', price: 240 },
  { id: 3, name: 'Executive suite', price: 320 },
]

const selectedRoomId = ref(rooms[0].id)

const selectedRoom = computed(
  () => rooms.find((room) => room.id === selectedRoomId.value) ?? rooms[0],
)

const handleSubmit = (payload) => {
  lastRequest.value = {
    ...payload,
    room: selectedRoom.value,
  }
}

onMounted(() => {
  loading.value = false
  error.value = ''
})
</script>

<template>
  <section class="space-y-6">
    <header class="space-y-2">
      <h2 class="text-2xl font-semibold tracking-tight text-rohan-dark sm:text-3xl">
        Rezervacija smještaja
      </h2>
      <p class="text-gray-600">
        Ispunite podatke i poslat ćemo vam personaliziranu ponudu u najkraćem mogućem roku.
      </p>
    </header>

    <div class="grid gap-8 lg:grid-cols-[2fr,1.5fr]">
      <div class="space-y-4">
        <div class="space-y-1.5">
          <label class="block text-xs font-medium text-gray-700">
            Odaberite tip sobe
          </label>
          <select
            v-model.number="selectedRoomId"
            class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-rohan-gold focus:outline-none focus:ring-1 focus:ring-rohan-gold"
          >
            <option v-for="room in rooms" :key="room.id" :value="room.id">
              {{ room.name }} – {{ room.price }} € / noć
            </option>
          </select>
        </div>

        <ReservationForm
          :base-price="selectedRoom.price"
          :room-name="selectedRoom.name"
          @submit="handleSubmit"
        />
      </div>

      <aside class="space-y-4">
        <div class="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-100">
          <h3 class="text-sm font-semibold text-rohan-dark">
            Sažetak upita
          </h3>
          <p v-if="!lastRequest" class="mt-2 text-xs text-gray-500">
            Popunite formu kako bismo mogli izračunati vašu ponudu.
          </p>
          <dl v-else class="mt-3 space-y-1 text-xs text-gray-600">
            <div class="flex justify-between">
              <dt>Odabrana soba:</dt>
              <dd>{{ lastRequest.room?.name }}</dd>
            </div>
            <div class="flex justify-between">
              <dt>Datum dolaska:</dt>
              <dd>{{ lastRequest.checkIn }}</dd>
            </div>
            <div class="flex justify-between">
              <dt>Datum odlaska:</dt>
              <dd>{{ lastRequest.checkOut }}</dd>
            </div>
            <div class="flex justify-between">
              <dt>Broj gostiju:</dt>
              <dd>{{ lastRequest.guests }}</dd>
            </div>
            <div class="flex justify-between">
              <dt>Noćenja:</dt>
              <dd>{{ lastRequest.nights }}</dd>
            </div>
            <div class="flex justify-between font-semibold text-rohan-dark">
              <dt>Procijenjena cijena:</dt>
              <dd>{{ lastRequest.totalPrice }} €</dd>
            </div>
            <div v-if="lastRequest.specialRequests" class="pt-2">
              <dt class="font-medium text-rohan-dark">Posebna napomena:</dt>
              <dd>{{ lastRequest.specialRequests }}</dd>
            </div>
          </dl>
        </div>
      </aside>
    </div>
  </section>
</template>

