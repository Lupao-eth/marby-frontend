<template>
  <!-- Modal Backdrop -->
  <div
    class="fixed inset-0 bg-white bg-opacity-20 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in"
    @click.self="$emit('close')"
  >
    <!-- Modal Content -->
    <div class="bg-white rounded-2xl border-[3px] border-red-600 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col animate-scale-in">
      <!-- Modal Header -->
      <div class="px-6 sm:px-8 py-5 sm:py-6 border-b-[3px] border-red-600 bg-gradient-to-r from-red-50 to-white">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-black mb-1">
              Upload Results
            </h2>
            <p class="text-sm sm:text-base text-gray-600">
              {{ results.length }} file{{ results.length > 1 ? 's' : '' }} processed
            </p>
          </div>
          <button
            @click="$emit('close')"
            class="w-10 h-10 flex items-center justify-center border-[3px] border-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all duration-300 cursor-pointer group"
          >
            <svg class="w-5 h-5 text-red-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Modal Body -->
      <div class="flex-1 overflow-y-auto px-6 sm:px-8 py-6">
        <div class="space-y-3">
          <div
            v-for="(result, index) in results"
            :key="index"
            class="bg-gray-50 border-[3px] rounded-xl p-4 animate-fade-in-up"
            :class="getStatusBorderClass(result.status)"
          >
            <div class="flex items-start gap-4">
              <!-- Status Icon -->
              <div class="flex-shrink-0">
                <div
                  class="w-12 h-12 rounded-lg flex items-center justify-center"
                  :class="getStatusIconClass(result.status)"
                >
                  <!-- Done Icon -->
                  <svg v-if="result.status === 'done'" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-6 h-6 text-green-600">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <!-- Pending Icon -->
                  <svg v-else-if="result.status === 'pending'" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-6 h-6 text-yellow-600">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <!-- Already Exist Icon -->
                  <svg v-else-if="result.status === 'already_exist'" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-6 h-6 text-orange-600">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <!-- Error Icon -->
                  <svg v-else fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-6 h-6 text-red-600">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
              </div>

              <!-- File Info -->
              <div class="flex-1 min-w-0">
                <h4 class="text-base sm:text-lg font-semibold text-black mb-1 truncate">
                  {{ result.fileName }}
                </h4>
                <p class="text-sm font-medium" :class="getStatusTextClass(result.status)">
                  {{ result.message }}
                </p>
              </div>

              <!-- Status Badge -->
              <div class="flex-shrink-0">
                <span
                  class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide"
                  :class="getStatusBadgeClass(result.status)"
                >
                  {{ getStatusLabel(result.status) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal Footer -->
      <div class="px-6 sm:px-8 py-5 sm:py-6 border-t-[3px] border-red-600 bg-gray-50">
        <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
          <!-- Summary Stats -->
          <div class="flex items-center gap-4 text-sm">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 bg-green-500 rounded-full"></div>
              <span class="text-gray-700 font-medium">{{ getCountByStatus('done') }} Done</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span class="text-gray-700 font-medium">{{ getCountByStatus('pending') }} Pending</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span class="text-gray-700 font-medium">{{ getCountByStatus('already_exist') }} Exists</span>
            </div>
          </div>

          <!-- Close Button -->
          <button
            @click="$emit('close')"
            class="w-full sm:w-auto px-6 sm:px-8 py-3 text-base sm:text-lg font-bold text-black border-[3px] border-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  results: {
    type: Array,
    required: true,
    default: () => []
  }
})

defineEmits(['close'])

const getStatusIconClass = (status) => {
  const classes = {
    done: 'bg-green-100',
    pending: 'bg-yellow-100',
    already_exist: 'bg-orange-100',
    error: 'bg-red-100'
  }
  return classes[status] || 'bg-gray-100'
}

const getStatusBorderClass = (status) => {
  const classes = {
    done: 'border-green-500',
    pending: 'border-yellow-500',
    already_exist: 'border-orange-500',
    error: 'border-red-500'
  }
  return classes[status] || 'border-gray-300'
}

const getStatusTextClass = (status) => {
  const classes = {
    done: 'text-green-700',
    pending: 'text-yellow-700',
    already_exist: 'text-orange-700',
    error: 'text-red-700'
  }
  return classes[status] || 'text-gray-700'
}

const getStatusBadgeClass = (status) => {
  const classes = {
    done: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    already_exist: 'bg-orange-100 text-orange-800',
    error: 'bg-red-100 text-red-800'
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const getStatusLabel = (status) => {
  const labels = {
    done: 'Done',
    pending: 'Pending',
    already_exist: 'Exists',
    error: 'Error'
  }
  return labels[status] || 'Unknown'
}

const getCountByStatus = (status) => {
  return props.results.filter(r => r.status === status).length
}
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

@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.3s ease-out;
}

.animate-scale-in {
  animation: scale-in 0.3s ease-out;
}

.animate-fade-in-up {
  animation: fade-in-up 0.4s ease-out;
}
</style>

