<template>
  <div class="h-full bg-gradient-to-br from-white via-white to-gray-50 flex flex-col overflow-hidden">
    <!-- Navbar -->
    <Navbar @navigate="handleNavigate" />
    
    <!-- Main Content -->
    <div class="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-10 overflow-y-auto">
    <div class="text-center w-full max-w-5xl">
      <!-- Main Heading -->
      <div class="mb-4 sm:mb-6 md:mb-8 animate-fade-in">
        <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-black mb-3 sm:mb-4 leading-tight tracking-tight">
          Sales Analysis
          <span class="block text-red-600 mt-2">Dashboard</span>
        </h1>
        <div class="w-24 h-1 bg-red-600 mx-auto rounded-full"></div>
      </div>

      <!-- Subtitle -->
      <p class="text-base sm:text-lg md:text-xl text-gray-700 mb-6 sm:mb-8 md:mb-10 font-light max-w-2xl mx-auto leading-relaxed">
        We love marby!
      </p>

      <!-- CTA Button -->
      <div class="animate-fade-in-up">
        <button 
          @click="$emit('viewAnalysis')"
          class="group relative px-8 sm:px-10 md:px-12 py-4 sm:py-5 md:py-6 text-base sm:text-lg md:text-xl font-bold text-black border-[3px] border-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 active:translate-y-0 active:scale-100 overflow-hidden cursor-pointer"
        >
          <span class="relative z-10 flex items-center justify-center gap-2">
            View Total Sales Analysis
            <svg class="w-5 h-5 sm:w-6 sm:h-6 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
          <span class="absolute inset-0 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </button>
      </div>

      <!-- Decorative Elements -->
      <div class="mt-8 sm:mt-10 md:mt-12 flex justify-center gap-2 opacity-30">
        <div class="w-2 h-2 bg-red-600 rounded-full animate-bounce" style="animation-delay: 0s"></div>
        <div class="w-2 h-2 bg-red-600 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
        <div class="w-2 h-2 bg-red-600 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
      </div>
    </div>
    </div>
  </div>
</template>

<script setup>
import Navbar from './navbar.vue'

const emit = defineEmits(['viewAnalysis', 'navigate'])

const handleNavigate = (view) => {
  emit('navigate', view)
}
</script>

<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.8s ease-out;
}

.animate-fade-in-up {
  animation: fade-in-up 1s ease-out 0.3s both;
}

button span:last-child {
  z-index: 0;
}
</style>
