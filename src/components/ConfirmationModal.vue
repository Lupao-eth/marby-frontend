<template>
  <!-- Modal Backdrop -->
  <div
    class="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
    @click.self="$emit('cancel')"
    style="background: rgba(255, 255, 255, 0.1); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);"
  >
    <!-- Modal Content -->
    <div class="bg-white rounded-2xl border-[3px] border-red-600 shadow-2xl max-w-md w-full animate-scale-in">
      <!-- Modal Header -->
      <div class="px-6 sm:px-8 py-6 border-b-[3px] border-red-600 bg-gradient-to-r from-red-50 to-white">
        <div class="flex items-center gap-4">
          <!-- Warning Icon -->
          <div class="flex-shrink-0">
            <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center border-[3px] border-red-600">
              <svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
          <div class="flex-1">
            <h2 class="text-2xl sm:text-3xl font-extrabold text-black mb-1">
              {{ title }}
            </h2>
            <p class="text-sm text-gray-600">
              This action cannot be undone
            </p>
          </div>
        </div>
      </div>

      <!-- Modal Body -->
      <div class="px-6 sm:px-8 py-6">
        <div class="space-y-4">
          <!-- Main Message -->
          <p class="text-base sm:text-lg text-gray-800 leading-relaxed">
            {{ message }}
          </p>
          
          <!-- Additional Details -->
          <div v-if="details" class="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4">
            <div class="flex items-start gap-3">
              <svg class="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p class="text-sm text-yellow-800">{{ details }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal Footer -->
      <div class="px-6 sm:px-8 py-5 sm:py-6 border-t-[3px] border-red-600 bg-gray-50">
        <div class="flex flex-col sm:flex-row items-center justify-end gap-3">
          <!-- Cancel Button -->
          <button
            @click="$emit('cancel')"
            class="w-full sm:w-auto px-6 sm:px-8 py-3 text-base sm:text-lg font-bold text-black border-[3px] border-gray-400 hover:bg-gray-100 hover:border-gray-500 transition-all duration-300 rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            Cancel
          </button>
          
          <!-- Confirm Button -->
          <button
            @click="$emit('confirm')"
            class="w-full sm:w-auto px-6 sm:px-8 py-3 text-base sm:text-lg font-bold text-white bg-red-600 border-[3px] border-red-700 hover:bg-red-700 hover:border-red-800 transition-all duration-300 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            {{ confirmText }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'Confirm Action'
  },
  message: {
    type: String,
    required: true
  },
  details: {
    type: String,
    default: null
  },
  confirmText: {
    type: String,
    default: 'Confirm'
  }
})

defineEmits(['confirm', 'cancel'])
</script>

<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes scale-in {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-fade-in {
  animation: fade-in 0.2s ease-out;
}

.animate-scale-in {
  animation: scale-in 0.3s ease-out;
}
</style>

