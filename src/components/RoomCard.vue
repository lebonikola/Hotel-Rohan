<script setup>
const props = defineProps({
  room: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
    <div
      class="h-40 bg-cover bg-center sm:h-48"
      :style="{ backgroundImage: `url(${room.image})` }"
    />
    <div class="flex flex-1 flex-col gap-3 p-4 sm:p-5">
      <header class="flex items-baseline justify-between gap-2">
        <h3 class="text-sm font-semibold text-rohan-dark sm:text-base">
          {{ room.name }}
        </h3>
        <p class="text-xs text-gray-500">
          {{ room.size }}
        </p>
      </header>
      <p class="flex-1 text-xs text-gray-600 sm:text-sm">
        {{ room.description }}
      </p>
      <dl class="grid grid-cols-2 gap-3 text-xs text-gray-600">
        <div>
          <dt class="font-medium text-rohan-dark">Cijena</dt>
          <dd>{{ room.price }} € / noć</dd>
        </div>
        <div>
          <dt class="font-medium text-rohan-dark">Broj gostiju</dt>
          <dd>do {{ room.guests }}</dd>
        </div>
      </dl>
    </div>
  </article>
</template>

