<template>
  <nav class="bg-white border-b-[3px] border-red-600 shadow-lg sticky top-0 z-50 backdrop-blur-sm bg-white/95">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-row justify-between items-center py-4 sm:py-5">
        <!-- Left side - Logo -->
        <div class="flex-shrink-0">
          <h1 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-black tracking-tight hover:text-red-600 transition-colors duration-300 cursor-default">
            Marby
          </h1>
        </div>
        
        <!-- Desktop Navigation - Hidden on mobile -->
        <div class="hidden sm:flex items-center gap-3 sm:gap-4">
          <button 
            @click="$emit('navigate', 'home')"
            class="group px-5 sm:px-6 py-2.5 sm:py-3 text-base sm:text-lg font-semibold text-black border-[3px] border-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 rounded-lg shadow-sm hover:shadow-md transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span class="relative">Home</span>
          </button>
          <button 
            @click="$emit('navigate', 'filter')"
            class="group px-5 sm:px-6 py-2.5 sm:py-3 text-base sm:text-lg font-semibold text-black border-[3px] border-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 rounded-lg shadow-sm hover:shadow-md transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span class="relative">Filter</span>
          </button>
          <button 
            @click="$emit('navigate', 'upload')"
            class="group px-5 sm:px-6 py-2.5 sm:py-3 text-base sm:text-lg font-semibold text-black border-[3px] border-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 rounded-lg shadow-sm hover:shadow-md transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span class="relative">Upload PDF</span>
          </button>
          <button 
            @click="$emit('navigate', 'backup-delete')"
            class="group px-5 sm:px-6 py-2.5 sm:py-3 text-base sm:text-lg font-semibold text-black border-[3px] border-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 rounded-lg shadow-sm hover:shadow-md transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span class="relative">Backup & Delete</span>
          </button>
        </div>

        <!-- Mobile Hamburger Button - Visible only on mobile -->
        <button
          @click="toggleMobileMenu"
          class="sm:hidden relative w-10 h-10 flex flex-col justify-center items-center gap-1.5 cursor-pointer z-50 focus:outline-none"
          aria-label="Toggle menu"
        >
          <span 
            :class="[
              'w-7 h-0.5 bg-black transition-all duration-300 origin-center',
              isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
            ]"
          ></span>
          <span 
            :class="[
              'w-7 h-0.5 bg-black transition-all duration-300',
              isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
            ]"
          ></span>
          <span 
            :class="[
              'w-7 h-0.5 bg-black transition-all duration-300 origin-center',
              isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
            ]"
          ></span>
        </button>
      </div>

      <!-- Mobile Menu - Slides down when open -->
      <div 
        :class="[
          'sm:hidden overflow-hidden transition-all duration-300 ease-in-out',
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        ]"
      >
        <div class="flex flex-col gap-3 py-4 border-t-[3px] border-red-600 mt-4">
          <button 
            @click="handleNavClick('home')"
            class="group w-full px-5 py-3 text-lg font-semibold text-black border-[3px] border-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 rounded-lg shadow-sm hover:shadow-md transform hover:scale-105 active:scale-100 cursor-pointer text-left"
          >
            <span class="relative flex items-center justify-between">
              Home
              <svg class="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </button>
          <button 
            @click="handleNavClick('filter')"
            class="group w-full px-5 py-3 text-lg font-semibold text-black border-[3px] border-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 rounded-lg shadow-sm hover:shadow-md transform hover:scale-105 active:scale-100 cursor-pointer text-left"
          >
            <span class="relative flex items-center justify-between">
              Filter
              <svg class="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </button>
          <button 
            @click="handleNavClick('upload')"
            class="group w-full px-5 py-3 text-lg font-semibold text-black border-[3px] border-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 rounded-lg shadow-sm hover:shadow-md transform hover:scale-105 active:scale-100 cursor-pointer text-left"
          >
            <span class="relative flex items-center justify-between">
              Upload PDF
              <svg class="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </button>
          <button 
            @click="handleNavClick('backup-delete')"
            class="group w-full px-5 py-3 text-lg font-semibold text-black border-[3px] border-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 rounded-lg shadow-sm hover:shadow-md transform hover:scale-105 active:scale-100 cursor-pointer text-left"
          >
            <span class="relative flex items-center justify-between">
              Backup & Delete
              <svg class="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['navigate'])

const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const handleNavClick = (view) => {
  emit('navigate', view)
  isMobileMenuOpen.value = false // Close menu after navigation
}
</script>

<style scoped>
/* Smooth button animations */
button {
  position: relative;
  overflow: hidden;
}

/* Desktop button ripple effect */
.hidden.sm\:flex button::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(220, 38, 38, 0.1);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.hidden.sm\:flex button:hover::before {
  width: 300px;
  height: 300px;
}

/* Mobile menu animation */
@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.sm\:hidden + div[class*="sm:hidden"] {
  animation: slideDown 0.3s ease-out;
}
</style>
