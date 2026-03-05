<script setup>
import RoomCard from '../components/RoomCard.vue'
import soba1 from '../assets/soba1.jpg'
import soba2 from '../assets/soba2.jpg'
import soba3 from '../assets/soba3.jpg'

const rooms = [
  {
    id: 1,
    name: 'Deluxe soba s pogledom na planinu',
    description: 'Prostrana soba s king-size krevetom, privatnim balkonom i panoramskim pogledom.',
    price: 180,
    guests: 2,
    size: '32 m²',
    image: soba1,
  },
  {
    id: 2,
    name: 'Obiteljski apartman',
    description: 'Dvosobni apartman idealan za obitelji, s dnevnim boravkom i dječjom sobom.',
    price: 240,
    guests: 4,
    size: '48 m²',
    image: soba2,
  },
  {
    id: 3,
    name: 'Executive suite',
    description: 'Suite s privatnim jacuzzijem, radnim stolom i pristupom Executive loungeu.',
    price: 320,
    guests: 2,
    size: '54 m²',
    image: soba3,
  },
]
</script>

<template>
  <section class="space-y-6">
    <header class="space-y-2">
      <h2 class="text-2xl font-semibold tracking-tight text-rohan-dark sm:text-3xl">
        Naše sobe i apartmani
      </h2>
      <p class="text-gray-600">
        Birajte između pažljivo uređenih soba i apartmana, prilagođenih različitim tipovima gostiju.
      </p>
    </header>

    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <RoomCard v-for="room in rooms" :key="room.id" :room="room" />
    </div>
  </section>
</template>

