<script setup>
import Navbar from './Navbar.vue'
import FooterBar from './FooterBar.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col bg-rohan-light text-gray-900">
    <Navbar />

    <main class="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-8 sm:px-6 lg:px-8">
      <Transition name="fade" mode="out-in">
        <RouterView />
      </Transition>
    </main>

    <FooterBar />
  </div>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 1s ease, transform 1s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>

