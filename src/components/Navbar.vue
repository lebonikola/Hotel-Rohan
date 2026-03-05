<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import rohanLogo from '../assets/logorohan.jpg'

const route = useRoute()

const links = [
  { name: 'Početna', to: { name: 'home' } },
  { name: 'O hotelu', to: { name: 'about' } },
  { name: 'Sobe', to: { name: 'rooms' } },
  { name: 'Rezervacija', to: { name: 'reservation' } },
  { name: 'Kontakt', to: { name: 'contact' } },
]

const isActive = (to) =>
  computed(() => route.name === to.name)
</script>

<template>
  <header class="border-b border-gray-200 bg-white/80 shadow-sm backdrop-blur">
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
      <RouterLink :to="{ name: 'home' }" class="flex items-center gap-2">
        <div class="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-rohan-gold">
          <img
            :src="rohanLogo"
            alt="Logo hotela Rohan"
            class="h-full w-full object-cover"
          />
        </div>
        <div>
          <p class="text-sm font-semibold tracking-wide text-rohan-dark">
            Hotel Rohan
          </p>
          <p class="text-xs text-gray-500">
            Luxury &amp; Comfort
          </p>
        </div>
      </RouterLink>

      <div class="hidden items-center gap-6 text-sm font-medium text-gray-700 md:flex">
        <RouterLink
          v-for="link in links"
          :key="link.name"
          :to="link.to"
          class="border-b-2 border-transparent pb-1 transition-colors hover:border-rohan-gold hover:text-rohan-dark"
          :class="{
            'border-rohan-gold text-rohan-dark': isActive(link.to).value,
          }"
        >
          {{ link.name }}
        </RouterLink>
      </div>
    </nav>
  </header>
</template>

