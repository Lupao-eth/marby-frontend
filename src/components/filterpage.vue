<template>
  <div class="h-full bg-gradient-to-br from-white via-white to-gray-50 flex flex-col overflow-y-auto">
    <!-- Navbar -->
    <Navbar @navigate="handleNavigate" />

    <!-- Main Content -->
    <div class="flex-1 px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div class="max-w-7xl mx-auto">
        <!-- Page Title -->
        <div class="text-center mb-8 sm:mb-12 animate-fade-in">
          <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-black mb-3 sm:mb-4 leading-tight tracking-tight">
            Filter & Search
          </h1>
          <div class="w-24 h-1 bg-red-600 mx-auto rounded-full"></div>
          <p class="text-base sm:text-lg md:text-xl text-gray-700 mt-6 font-light max-w-2xl mx-auto">
            Search and filter delivery records by salesman, date range, and bread type
          </p>
        </div>

        <!-- Filter Card -->
        <div class="bg-white rounded-2xl border-[3px] border-red-600 shadow-xl p-6 sm:p-8 md:p-10 mb-8">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Salesman Filter -->
            <div class="space-y-2">
              <label class="block text-sm font-bold text-black mb-2">
                <span class="flex items-center gap-2">
                  <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Salesman
                </span>
              </label>
              <div class="relative" ref="salesmanDropdownRef">
                <input
                  v-model="salesmanSearch"
                  @input="filterSalesmen"
                  @focus="showSalesmanDropdown = true"
                  type="text"
                  placeholder="Search or select salesman..."
                  class="w-full px-4 py-3 border-[3px] border-gray-300 rounded-lg focus:border-red-600 focus:outline-none transition-all duration-300 text-base"
                />
                <div 
                  v-if="showSalesmanDropdown && filteredSalesmen.length > 0" 
                  @click.stop
                  class="absolute z-10 w-full mt-1 bg-white border-[3px] border-red-600 rounded-lg shadow-xl max-h-60 overflow-y-auto"
                >
                  <button
                    @click="toggleSalesman('all')"
                    :class="[
                      'w-full px-4 py-3 text-left transition-colors duration-200 border-b-2 border-red-200 font-semibold',
                      selectedSalesmen.includes('all') ? 'bg-red-100 text-red-700' : 'bg-red-50 text-red-600 hover:bg-red-100'
                    ]"
                  >
                    <span class="flex items-center gap-2">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      All Salesmen
                      <span v-if="selectedSalesmen.includes('all')" class="text-xs ml-auto">(Selected)</span>
                    </span>
                  </button>
                  <button
                    v-for="salesman in filteredSalesmen"
                    :key="salesman"
                    @click="toggleSalesman(salesman)"
                    :class="[
                      'w-full px-4 py-3 text-left transition-colors duration-200 border-b border-gray-100 last:border-b-0',
                      selectedSalesmen.includes(salesman) ? 'bg-red-100 text-red-700 font-semibold' : 'hover:bg-red-50'
                    ]"
                  >
                    <span class="flex items-center justify-between">
                      <span>{{ salesman }}</span>
                      <span v-if="selectedSalesmen.includes(salesman)" class="text-xs text-red-600">(Selected)</span>
                    </span>
                  </button>
                </div>
              </div>
              <div v-if="selectedSalesmen.length > 0" class="mt-2 flex flex-wrap items-center gap-2">
                <span
                  v-for="salesman in selectedSalesmen"
                  :key="salesman"
                  class="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold flex items-center gap-2"
                >
                  {{ salesman === 'all' ? 'All Salesmen' : salesman }}
                  <button @click="removeSalesman(salesman)" class="hover:text-red-900 transition-colors">×</button>
                </span>
              </div>
              <div v-else class="mt-2">
                <div class="flex items-center gap-2 px-3 py-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <svg class="w-5 h-5 text-yellow-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <p class="text-sm text-yellow-700">Please select at least one salesman to filter results</p>
                </div>
              </div>
            </div>

            <!-- Date Range -->
            <div class="space-y-2">
              <label class="block text-sm font-bold text-black mb-2">
                <span class="flex items-center gap-2">
                  <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Date Range
                </span>
              </label>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs text-gray-600 mb-1">From Date</label>
                  <input
                    v-model="fromDate"
                    type="date"
                    max="9999-12-31"
                    @input="validateDateInput('fromDate', $event)"
                    class="w-full px-4 py-3 border-[3px] border-gray-300 rounded-lg focus:border-red-600 focus:outline-none transition-all duration-300 text-base"
                  />
                </div>
                <div>
                  <label class="block text-xs text-gray-600 mb-1">To Date</label>
                  <input
                    v-model="toDate"
                    type="date"
                    max="9999-12-31"
                    @input="validateDateInput('toDate', $event)"
                    class="w-full px-4 py-3 border-[3px] border-gray-300 rounded-lg focus:border-red-600 focus:outline-none transition-all duration-300 text-base"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Bread Filter -->
          <div class="mt-6 space-y-2">
            <div class="flex items-center justify-between mb-2">
              <label class="block text-sm font-bold text-black">
                <span class="flex items-center gap-2">
                  <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Bread / Item Description
                </span>
              </label>
              <button
                v-if="filteredBreads.length > 0"
                @click="toggleSelectAllBreads"
                class="px-3 py-1 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-lg border border-red-300 transition-colors duration-200 flex items-center gap-2"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {{ allBreadsSelected ? 'Uncheck All' : 'Check All' }}
              </button>
            </div>
            <input
              v-model="breadSearch"
              @input="filterBreads"
              type="text"
              placeholder="Search breads..."
              class="w-full px-4 py-3 border-[3px] border-gray-300 rounded-lg focus:border-red-600 focus:outline-none transition-all duration-300 text-base mb-3"
            />
            <div class="bg-gray-50 border-[3px] border-gray-200 rounded-lg p-4 max-h-64 overflow-y-auto">
              <div v-if="filteredBreads.length === 0" class="text-center text-gray-500 py-4">
                No breads found
              </div>
              <div v-else class="space-y-2">
                <label
                  v-for="bread in filteredBreads"
                  :key="bread"
                  class="flex items-start gap-3 p-2 hover:bg-white rounded-lg cursor-pointer transition-colors duration-200"
                >
                  <input
                    type="checkbox"
                    :value="bread"
                    v-model="selectedBreads"
                    class="mt-1 w-5 h-5 text-red-600 border-gray-300 rounded focus:ring-red-500 focus:ring-2 cursor-pointer"
                  />
                  <span class="flex-1 text-sm text-gray-700">{{ bread }}</span>
                </label>
              </div>
            </div>
            <div v-if="selectedBreads.length > 0" class="mt-3 flex flex-wrap gap-2">
              <span
                v-for="bread in selectedBreads"
                :key="bread"
                class="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold flex items-center gap-2"
              >
                {{ bread.length > 30 ? bread.substring(0, 30) + '...' : bread }}
                <button @click="removeBread(bread)" class="hover:text-red-900 transition-colors">×</button>
              </span>
            </div>
            <div v-else class="mt-2">
              <div class="flex items-center gap-2 px-3 py-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                <svg class="w-5 h-5 text-yellow-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <p class="text-sm text-yellow-700">Please select at least one bread/item to filter results</p>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              @click="applyFilters"
              :disabled="isLoading"
              class="flex-1 px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <svg v-if="!isLoading" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <svg v-else class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ isLoading ? 'Searching...' : 'Search' }}
            </button>
            <button
              @click="clearFilters"
              class="px-6 py-3 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300 transition-all duration-300 border-[3px] border-gray-300"
            >
              Clear All
            </button>
          </div>
        </div>

        <!-- Results Section -->
        <ResultTable 
          :results="results"
          :isLoading="isLoading"
          :hasSearched="hasSearched"
          :fromDate="fromDate"
          :toDate="toDate"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, onUnmounted } from 'vue'
import Navbar from './navbar.vue'
import ResultTable from './resulttable.vue'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

// Navigation
const emit = defineEmits(['navigate'])
const handleNavigate = (view) => {
  emit('navigate', view)
}

// Salesman filter
const salesmen = ref([])
const salesmanSearch = ref('')
const selectedSalesmen = ref([])
const showSalesmanDropdown = ref(false)
const salesmanDropdownRef = ref(null)
const filteredSalesmen = computed(() => {
  if (!salesmanSearch.value) return salesmen.value.slice(0, 20) // Show first 20 when no search
  const search = salesmanSearch.value.toLowerCase()
  return salesmen.value.filter(s => s.toLowerCase().includes(search)).slice(0, 20)
})

// Date range
const fromDate = ref('')
const toDate = ref('')

// Bread filter
const breads = ref([])
const breadSearch = ref('')
const selectedBreads = ref([])
const filteredBreads = computed(() => {
  const search = breadSearch.value.toLowerCase()
  return breads.value.filter(b => b.toLowerCase().includes(search))
})
const allBreadsSelected = computed(() => {
  return filteredBreads.value.length > 0 && filteredBreads.value.every(b => selectedBreads.value.includes(b))
})

// Results
const results = ref([])
const isLoading = ref(false)
const hasSearched = ref(false)

// Timeout refs for cleanup
const notificationTimeouts = ref([])

// Click outside handler for salesman dropdown
const handleClickOutside = (event) => {
  if (salesmanDropdownRef.value && !salesmanDropdownRef.value.contains(event.target)) {
    showSalesmanDropdown.value = false
  }
}

// Fetch data on mount
onMounted(async () => {
  await Promise.all([fetchSalesmen(), fetchBreads()])
  // Add click outside listener
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  // Remove click outside listener
  document.removeEventListener('click', handleClickOutside)
  // Clear all notification timeouts
  notificationTimeouts.value.forEach(timeoutId => {
    clearTimeout(timeoutId)
  })
  notificationTimeouts.value = []
})

const fetchSalesmen = async () => {
  try {
    const response = await fetch(`${API_URL}/api/salesmen`)
    if (response.ok) {
      const data = await response.json()
      salesmen.value = data.salesmen || []
    }
  } catch (error) {
    // Error fetching salesmen
  }
}

const fetchBreads = async () => {
  try {
    const response = await fetch(`${API_URL}/api/breads`)
    if (response.ok) {
      const data = await response.json()
      // Remove duplicates - keep only unique bread names (case-insensitive)
      const uniqueBreads = []
      const seen = new Set()
      for (const bread of data.breads || []) {
        const lower = bread.toLowerCase().trim()
        if (lower && !seen.has(lower)) {
          seen.add(lower)
          uniqueBreads.push(bread)
        }
      }
      breads.value = uniqueBreads.sort()
    }
  } catch (error) {
    // Error fetching breads
  }
}

const toggleSalesman = (salesman) => {
  // If "All Salesmen" is selected, clear all and select only "all"
  if (salesman === 'all') {
    if (selectedSalesmen.value.includes('all')) {
      // Deselect "all"
      selectedSalesmen.value = []
      salesmanSearch.value = ''
    } else {
      // Select "all" and clear others
      selectedSalesmen.value = ['all']
      salesmanSearch.value = 'All Salesmen'
    }
    showSalesmanDropdown.value = false
    return
  }
  
  // For regular salesmen, toggle selection
  const index = selectedSalesmen.value.indexOf(salesman)
  if (index > -1) {
    // Remove if already selected
    selectedSalesmen.value.splice(index, 1)
    // If "all" was selected, remove it too
    const allIndex = selectedSalesmen.value.indexOf('all')
    if (allIndex > -1) {
      selectedSalesmen.value.splice(allIndex, 1)
    }
  } else {
    // Add if not selected
    // Remove "all" if it's selected
    const allIndex = selectedSalesmen.value.indexOf('all')
    if (allIndex > -1) {
      selectedSalesmen.value.splice(allIndex, 1)
    }
    selectedSalesmen.value.push(salesman)
  }
  
  // Update search field to show selected count or names
  if (selectedSalesmen.value.length === 0) {
    salesmanSearch.value = ''
  } else if (selectedSalesmen.value.length === 1) {
    salesmanSearch.value = selectedSalesmen.value[0] === 'all' ? 'All Salesmen' : selectedSalesmen.value[0]
  } else {
    salesmanSearch.value = `${selectedSalesmen.value.length} salesmen selected`
  }
  
  // Keep dropdown open for multiple selections
  // showSalesmanDropdown.value = false
}

const showNotification = (message, type = 'info') => {
  const notificationDiv = document.createElement('div')
  const bgColor = type === 'info' ? 'bg-blue-600' : 'bg-red-600'
  notificationDiv.className = `fixed top-20 left-1/2 transform -translate-x-1/2 z-50 ${bgColor} text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 animate-slide-down`
  notificationDiv.innerHTML = `
    <svg class="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    <div>
      <p class="font-bold">${message}</p>
    </div>
  `
  document.body.appendChild(notificationDiv)
  
  const timeout1 = setTimeout(() => {
    notificationDiv.classList.add('animate-fade-out')
    const timeout2 = setTimeout(() => {
      if (document.body.contains(notificationDiv)) {
        document.body.removeChild(notificationDiv)
      }
      // Remove timeout IDs from array after completion
      const index1 = notificationTimeouts.value.indexOf(timeout1)
      const index2 = notificationTimeouts.value.indexOf(timeout2)
      if (index1 > -1) notificationTimeouts.value.splice(index1, 1)
      if (index2 > -1) notificationTimeouts.value.splice(index2, 1)
    }, 300)
    notificationTimeouts.value.push(timeout2)
  }, 3000)
  notificationTimeouts.value.push(timeout1)
}

const removeSalesman = (salesman) => {
  const index = selectedSalesmen.value.indexOf(salesman)
  if (index > -1) {
    selectedSalesmen.value.splice(index, 1)
  }
  
  // Update search field
  if (selectedSalesmen.value.length === 0) {
    salesmanSearch.value = ''
  } else if (selectedSalesmen.value.length === 1) {
    salesmanSearch.value = selectedSalesmen.value[0] === 'all' ? 'All Salesmen' : selectedSalesmen.value[0]
  } else {
    salesmanSearch.value = `${selectedSalesmen.value.length} salesmen selected`
  }
}

const filterSalesmen = () => {
  // Filter is handled by computed property
  showSalesmanDropdown.value = true
}

const filterBreads = () => {
  // Filter is handled by computed property
}

const toggleSelectAllBreads = () => {
  if (allBreadsSelected.value) {
    // Uncheck all filtered breads
    selectedBreads.value = selectedBreads.value.filter(b => !filteredBreads.value.includes(b))
  } else {
    // Check all filtered breads
    const newBreads = filteredBreads.value.filter(b => !selectedBreads.value.includes(b))
    selectedBreads.value = [...selectedBreads.value, ...newBreads]
  }
}

const removeBread = (bread) => {
  selectedBreads.value = selectedBreads.value.filter(b => b !== bread)
}

// Validate date input to ensure year is exactly 4 digits
const validateDateInput = (field, event) => {
  const inputValue = event.target.value
  if (!inputValue) return
  
  // Check if the date string has a year with more than 4 digits
  const dateParts = inputValue.split('-')
  if (dateParts.length === 3) {
    const year = dateParts[0]
    if (year && year.length > 4) {
      // Truncate to 4 digits
      const validYear = year.substring(0, 4)
      const validDate = `${validYear}-${dateParts[1]}-${dateParts[2]}`
      
      if (field === 'fromDate') {
        fromDate.value = validDate
      } else if (field === 'toDate') {
        toDate.value = validDate
      }
      
      // Update the input value
      event.target.value = validDate
    }
  }
}

const applyFilters = async () => {
  // Validate date range
  if (!fromDate.value && !toDate.value) {
    // Show beautiful error message
    const errorDiv = document.createElement('div')
    errorDiv.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-red-600 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 animate-slide-down'
    errorDiv.innerHTML = `
      <svg class="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <div>
        <p class="font-bold">Date Range Required</p>
        <p class="text-sm opacity-90">Please select at least a "From Date" or "To Date" to search</p>
      </div>
    `
    document.body.appendChild(errorDiv)
    
    setTimeout(() => {
      errorDiv.classList.add('animate-fade-out')
      setTimeout(() => {
        document.body.removeChild(errorDiv)
      }, 300)
    }, 4000)
    
    return
  }
  
  // Validate salesman
  if (selectedSalesmen.value.length === 0) {
    const errorDiv = document.createElement('div')
    errorDiv.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-red-600 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 animate-slide-down'
    errorDiv.innerHTML = `
      <svg class="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <div>
        <p class="font-bold">Salesman Required</p>
        <p class="text-sm opacity-90">Please select at least one salesman to filter results</p>
      </div>
    `
    document.body.appendChild(errorDiv)
    
    setTimeout(() => {
      errorDiv.classList.add('animate-fade-out')
      setTimeout(() => {
        if (document.body.contains(errorDiv)) {
          document.body.removeChild(errorDiv)
        }
      }, 300)
    }, 4000)
    
    return
  }
  
  // Validate bread selection
  if (selectedBreads.value.length === 0) {
    const errorDiv = document.createElement('div')
    errorDiv.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-red-600 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 animate-slide-down'
    errorDiv.innerHTML = `
      <svg class="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <div>
        <p class="font-bold">Bread Selection Required</p>
        <p class="text-sm opacity-90">Please select at least one bread/item to filter results</p>
      </div>
    `
    document.body.appendChild(errorDiv)
    
    setTimeout(() => {
      errorDiv.classList.add('animate-fade-out')
      setTimeout(() => {
        if (document.body.contains(errorDiv)) {
          document.body.removeChild(errorDiv)
        }
      }, 300)
    }, 4000)
    
    return
  }
  
  isLoading.value = true
  hasSearched.value = true
  
  try {
    const payload = {}
    
    // Handle multiple salesmen selection
    if (selectedSalesmen.value.length > 0) {
      // If "all" is selected, don't filter by salesman (get all)
      if (!selectedSalesmen.value.includes('all')) {
        // If multiple salesmen selected, we'll need to handle this in backend
        // For now, send as array
        if (selectedSalesmen.value.length === 1) {
          payload.salesman = selectedSalesmen.value[0]
        } else {
          payload.salesmen = selectedSalesmen.value
        }
      }
    }
    
    if (fromDate.value) {
      payload.from_date = fromDate.value
    }
    
    if (toDate.value) {
      payload.to_date = toDate.value
    }
    
    if (selectedBreads.value.length > 0) {
      payload.breads = selectedBreads.value
    }
    
    const response = await fetch(`${API_URL}/api/filter`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    })
    
    if (response.ok) {
      const data = await response.json()
      results.value = data.results || []
    } else {
      const error = await response.json()
      alert(`Error: ${error.error || 'Failed to fetch results'}`)
      results.value = []
    }
  } catch (error) {
    // Error applying filters
    alert('Error applying filters. Please try again.')
    results.value = []
  } finally {
    isLoading.value = false
  }
}

const clearFilters = () => {
  selectedSalesmen.value = []
  salesmanSearch.value = ''
  fromDate.value = ''
  toDate.value = ''
  selectedBreads.value = []
  breadSearch.value = ''
  results.value = []
  hasSearched.value = false
  showSalesmanDropdown.value = false
}

</script>

<style scoped>
/* Smooth animations */
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.5s ease-out;
}

/* Custom scrollbar */
.overflow-y-auto::-webkit-scrollbar {
  width: 8px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: #dc2626;
  border-radius: 4px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background: #b91c1c;
}

/* Error message animations */
@keyframes slide-down {
  from {
    opacity: 0;
    transform: translate(-50%, -20px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

@keyframes fade-out {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}

.animate-slide-down {
  animation: slide-down 0.3s ease-out;
}

.animate-fade-out {
  animation: fade-out 0.3s ease-out;
}
</style>

