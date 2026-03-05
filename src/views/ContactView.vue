<template>
  <section class="space-y-6">
    <header class="space-y-2">
      <h2 class="text-2xl font-semibold tracking-tight text-rohan-dark sm:text-3xl">
        Kontakt
      </h2>
      <p class="text-gray-600">
        Stojimo vam na raspolaganju za sva pitanja u vezi smještaja, događaja ili posebnih zahtjeva.
      </p>
    </header>

    <div class="grid gap-8 lg:grid-cols-2">
      <div class="space-y-4 text-sm text-gray-600">
        <div>
          <h3 class="text-sm font-semibold text-rohan-dark">Adresa</h3>
          <p>Bijeli Grad bb<br />71000 Fantazija, Hrvatska</p>
        </div>
        <div>
          <h3 class="text-sm font-semibold text-rohan-dark">Kontakt podaci</h3>
          <p>Telefon: +385 1 234 567</p>
          <p>Email: info@hotel-rohan.com</p>
        </div>
      </div>

      <div class="aspect-video w-full overflow-hidden rounded-2xl bg-gray-200">
        <iframe
          title="Mapa hotela"
          class="h-full w-full border-0"
          src="https://www.openstreetmap.org/export/embed.html?bbox=18.38,43.84,18.42,43.86&layer=mapnik"
        />
      </div>
    </div>
  </section>
</template>

