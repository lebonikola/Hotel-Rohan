<script setup>
import pocetnaSlika1 from '../assets/pocetnaslika1.jpg'
import pocetnaSlika2 from '../assets/pocetnaslika2.jpg'
import pocetnaSlika3 from '../assets/pocetnaslika3.jpg'
</script>

<template>
  <section class="grid gap-10 lg:grid-cols-2 lg:items-center">
    <div class="space-y-6">
      <p class="text-sm font-semibold uppercase tracking-[0.2em] text-rohan-gold">
        Dobrodošli u Hotel Rohan
      </p>
      <h1 class="text-3xl font-bold tracking-tight text-rohan-dark sm:text-4xl lg:text-5xl">
        Luksuzan odmor u srcu planine
      </h1>
      <p class="text-base text-gray-600">
        Uživajte u elegantnim sobama, vrhunskoj usluzi i jedinstvenom pogledu na okolne planinske vrhove.
        Savršeno mjesto za vikend bijeg, poslovna putovanja ili romantične odmore.
      </p>
      <div class="flex flex-wrap gap-3">
        <RouterLink
          :to="{ name: 'reservation' }"
          class="rounded-full bg-rohan-gold px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-yellow-600"
        >
          Rezerviraj smještaj
        </RouterLink>
        <RouterLink
          :to="{ name: 'rooms' }"
          class="rounded-full border border-gray-300 px-6 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-rohan-gold hover:text-rohan-dark"
        >
          Pogledaj sobe
        </RouterLink>
      </div>

      <dl class="grid grid-cols-3 gap-4 text-xs sm:text-sm">
        <div>
          <dt class="font-semibold text-rohan-dark">5★ recenzija</dt>
          <dd class="text-gray-600">Više od 1.200 zadovoljnih gostiju</dd>
        </div>
        <div>
          <dt class="font-semibold text-rohan-dark">Spa &amp; Wellness</dt>
          <dd class="text-gray-600">Bazen, sauna i masaže</dd>
        </div>
        <div>
          <dt class="font-semibold text-rohan-dark">Gurmanska kuhinja</dt>
          <dd class="text-gray-600">Restoran s lokalnim specijalitetima</dd>
        </div>
      </dl>
    </div>

    <div class="grid gap-4 sm:grid-cols-2">
      <div
        class="h-48 rounded-3xl bg-cover bg-center shadow-lg sm:h-64"
        :style="{ backgroundImage: `url(${pocetnaSlika1})` }"
      />
      <div class="flex flex-col gap-4">
        <div
          class="h-24 rounded-3xl bg-cover bg-center shadow-md sm:h-32"
          :style="{ backgroundImage: `url(${pocetnaSlika2})` }"
        />
        <div
          class="h-24 rounded-3xl bg-cover bg-center shadow-md sm:h-32"
          :style="{ backgroundImage: `url(${pocetnaSlika3})` }"
        />
      </div>
    </div>
  </section>
</template>
