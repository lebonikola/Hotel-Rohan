<script setup>
import pejzazRohan from '../assets/pejzazrohan.jpg'
</script>

<template>
  <section
    class="relative -mx-4 -mt-4 min-h-[70vh] bg-cover bg-center text-white sm:-mx-6 lg:-mx-8"
    :style="{ backgroundImage: `url(${pejzazRohan})` }"
  >
    <div class="flex h-full w-full items-center justify-center bg-black/30 px-4 py-12 sm:px-8 lg:px-12">
      <div class="max-w-2xl space-y-6 text-center drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)]">
        <h2 class="text-2xl font-semibold tracking-tight sm:text-3xl">
          O hotelu Rohan
        </h2>
        <p class="text-sm sm:text-base">
          Hotel Rohan je boutique hotel s pet zvjezdica smješten na obroncima planine iznad Bijelog Grada.
          Inspiriran prostranstvima Srednjeg svijeta i konjaničkim kraljevstvom Rohana, naš hotel spaja
          suvremeni dizajn s toplinom prirodnih materijala.
        </p>
        <p class="text-sm sm:text-base">
          Svaka je soba pomno osmišljena, s velikim prozorima, vrhunskim madracima i visokokvalitetnom kozmetikom.
          U sklopu hotela nalaze se spa centar, unutarnji bazen, fitness zona, konferencijska dvorana i gurmanski restoran
          s jelima nadahnutima pričama iz Međuzemlja.
        </p>
      </div>
    </div>
  </section>
</template>
