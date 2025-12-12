<template>
  <div class="h-full bg-gradient-to-br from-white via-white to-gray-50 flex flex-col overflow-y-auto">
    <!-- Navbar -->
    <Navbar @navigate="handleNavigate" />

    <!-- Main Content -->
    <div class="flex-1 px-2 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8 lg:py-12">
      <div class="max-w-7xl mx-auto">
        <!-- Page Header -->
        <div class="text-center mb-4 sm:mb-6 md:mb-8 lg:mb-12 animate-fade-in">
          <h1 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-black mb-2 sm:mb-3 md:mb-4 leading-tight tracking-tight">
            Sales Analysis
          </h1>
          <div class="w-16 sm:w-20 md:w-24 h-1 bg-red-600 mx-auto rounded-full"></div>
          <p class="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 mt-4 sm:mt-6 font-light max-w-2xl mx-auto px-2">
            View total sales aggregated from all salesmen
          </p>
        </div>

        <!-- Chart Container -->
        <div class="bg-white rounded-2xl border-[3px] border-red-600 shadow-xl p-4 sm:p-6 md:p-8 lg:p-10 relative z-0">
          <!-- Chart Switch Button -->
          <div class="flex justify-end mb-4 sm:mb-6">
            <button
              @click="switchToSalesmanChart"
              class="px-4 py-2 sm:px-6 sm:py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all duration-300 flex items-center gap-2 border-2 border-gray-300 hover:border-red-400 text-sm sm:text-base relative z-10"
              style="pointer-events: auto;"
            >
              <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span class="hidden sm:inline">View Salesman Chart</span>
              <span class="sm:hidden">Chart</span>
            </button>
          </div>

          <!-- Sales Comparison Display -->
          <div class="relative z-0">
            <div class="mb-4 sm:mb-6 md:mb-8">
              <h2 class="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-2 text-center">Sales Comparison</h2>
              <p class="text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6 text-center px-2">View sales trends by Daily, Weekly, or Monthly periods</p>
              
              <!-- View Toggle Buttons -->
              <div class="flex justify-center gap-2 sm:gap-3 mb-4 sm:mb-6 px-2">
                <button
                  @click="viewMode = 'daily'"
                  :class="[
                    'px-3 py-2 sm:px-4 sm:py-2 md:px-6 md:py-3 font-semibold rounded-lg transition-all duration-300 border-2 text-xs sm:text-sm md:text-base relative z-10',
                    viewMode === 'daily' 
                      ? 'bg-red-600 text-white border-red-600 shadow-lg' 
                      : 'bg-gray-100 text-gray-700 border-gray-300 hover:border-red-400'
                  ]"
                  style="pointer-events: auto;"
                >
                  Daily
                </button>
                <button
                  @click="viewMode = 'weekly'"
                  :class="[
                    'px-3 py-2 sm:px-4 sm:py-2 md:px-6 md:py-3 font-semibold rounded-lg transition-all duration-300 border-2 text-xs sm:text-sm md:text-base relative z-10',
                    viewMode === 'weekly' 
                      ? 'bg-red-600 text-white border-red-600 shadow-lg' 
                      : 'bg-gray-100 text-gray-700 border-gray-300 hover:border-red-400'
                  ]"
                  style="pointer-events: auto;"
                >
                  Weekly
                </button>
                <button
                  @click="viewMode = 'monthly'"
                  :class="[
                    'px-3 py-2 sm:px-4 sm:py-2 md:px-6 md:py-3 font-semibold rounded-lg transition-all duration-300 border-2 text-xs sm:text-sm md:text-base relative z-10',
                    viewMode === 'monthly' 
                      ? 'bg-red-600 text-white border-red-600 shadow-lg' 
                      : 'bg-gray-100 text-gray-700 border-gray-300 hover:border-red-400'
                  ]"
                  style="pointer-events: auto;"
                >
                  Monthly
                </button>
              </div>
              
              <!-- Sales Table -->
              <div v-if="currentViewData.length > 0" class="mb-4 sm:mb-6 md:mb-8 bg-gray-50 rounded-xl p-3 sm:p-4 md:p-6 border-2 border-gray-200 relative z-0">
                <h3 class="text-lg sm:text-xl font-bold text-black mb-3 sm:mb-4 flex items-center gap-2">
                  <svg class="w-5 h-5 sm:w-6 sm:h-6 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <span class="text-sm sm:text-base md:text-xl">{{ viewMode.charAt(0).toUpperCase() + viewMode.slice(1) }} Sales Comparison</span>
                </h3>
                <p class="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">See {{ viewMode }} totals and period-to-period differences</p>
                
                <div class="bg-white rounded-lg border-2 border-gray-200 overflow-hidden">
                  <div class="overflow-x-auto max-h-64 sm:max-h-80 md:max-h-96 overflow-y-auto">
                    <table class="w-full min-w-[500px] sm:min-w-[600px]">
                      <thead class="bg-red-50 sticky top-0 z-20">
                        <tr>
                          <th class="px-2 py-2 sm:px-3 sm:py-2 md:px-4 md:py-3 text-left text-xs sm:text-sm font-bold text-gray-700 border-b-2 border-red-200">Period</th>
                          <th class="px-2 py-2 sm:px-3 sm:py-2 md:px-4 md:py-3 text-right text-xs sm:text-sm font-bold text-gray-700 border-b-2 border-red-200">{{ viewMode === 'daily' ? 'Daily' : viewMode === 'weekly' ? 'Weekly' : 'Monthly' }} Total</th>
                          <th class="px-2 py-2 sm:px-3 sm:py-2 md:px-4 md:py-3 text-right text-xs sm:text-sm font-bold text-gray-700 border-b-2 border-red-200">Difference</th>
                          <th class="px-2 py-2 sm:px-3 sm:py-2 md:px-4 md:py-3 text-center text-xs sm:text-sm font-bold text-gray-700 border-b-2 border-red-200">Change</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr
                          v-for="(item, index) in currentViewData"
                          :key="item.period"
                          class="hover:bg-gray-50 transition-colors border-b border-gray-100"
                        >
                          <td class="px-2 py-2 sm:px-3 sm:py-2 md:px-4 md:py-3 text-xs sm:text-sm font-semibold text-gray-800">
                            {{ item.periodLabel }}
                          </td>
                          <td class="px-2 py-2 sm:px-3 sm:py-2 md:px-4 md:py-3 text-right text-xs sm:text-sm font-bold text-gray-900">
                            ₱{{ item.total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                          </td>
                          <td class="px-2 py-2 sm:px-3 sm:py-2 md:px-4 md:py-3 text-right text-xs sm:text-sm font-semibold"
                              :class="item.difference >= 0 ? 'text-green-600' : 'text-red-600'">
                            <span v-if="index > 0">
                              {{ item.difference >= 0 ? '+' : '' }}₱{{ item.difference.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                            </span>
                            <span v-else class="text-gray-400">-</span>
                          </td>
                          <td class="px-2 py-2 sm:px-3 sm:py-2 md:px-4 md:py-3 text-center">
                            <span v-if="index > 0 && item.percentageChange !== null"
                                  class="px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-xs font-bold whitespace-nowrap"
                                  :class="item.percentageChange >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'">
                              {{ item.percentageChange >= 0 ? '+' : '' }}{{ item.percentageChange.toFixed(1) }}%
                            </span>
                            <span v-else class="text-gray-400 text-xs">-</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              
              <!-- Empty State -->
              <div v-if="currentViewData.length === 0" class="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6">
                <div class="flex items-center gap-3">
                  <svg class="w-6 h-6 text-yellow-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <p class="text-yellow-800">
                    No sales data entered yet. Go to <strong>Salesman Chart</strong> to input sales amounts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import Navbar from './navbar.vue'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

// Navigation
const emit = defineEmits(['navigate'])
const handleNavigate = (view) => {
  emit('navigate', view)
}

// Sales data - structure: { date: { salesman: amount } }
const salesData = ref({})
const isLoadingSales = ref(false)
const viewMode = ref('daily') // 'daily', 'weekly', 'monthly'

// Load sales data from database
const loadSalesData = async () => {
  isLoadingSales.value = true
  try {
    const response = await fetch(`${API_URL}/api/sales/all`)
    if (response.ok) {
      const result = await response.json()
      if (result.success && result.data) {
        salesData.value = result.data
      }
    }
  } catch (err) {
    // Error loading sales data from database
  } finally {
    isLoadingSales.value = false
  }
}

// Computed total sales - sum of all sales across all dates and all salesmen
const totalSales = computed(() => {
  let total = 0
  Object.values(salesData.value).forEach(dateData => {
    Object.values(dateData || {}).forEach(sales => {
      total += parseFloat(sales) || 0
    })
  })
  return total
})

// Helper: Get week start date (Sunday)
const getWeekStart = (dateStr) => {
  const date = new Date(dateStr + 'T00:00:00')
  const day = date.getDay()
  const diff = date.getDate() - day
  const weekStart = new Date(date.setDate(diff))
  return weekStart.toISOString().split('T')[0]
}

// Helper: Get month start date
const getMonthStart = (dateStr) => {
  const date = new Date(dateStr + 'T00:00:00')
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-01`
}

// Helper: Format period label
const formatPeriodLabel = (period, mode) => {
  if (mode === 'daily') {
    return formatDate(period)
  } else if (mode === 'weekly') {
    try {
      const startDate = new Date(period + 'T00:00:00')
      const endDate = new Date(startDate)
      endDate.setDate(startDate.getDate() + 6)
      return `${formatDateShort(period)} - ${formatDateShort(endDate.toISOString().split('T')[0])}`
    } catch {
      return period
    }
  } else { // monthly
    try {
      const date = new Date(period + 'T00:00:00')
      return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    } catch {
      return period
    }
  }
}

// Format date short
const formatDateShort = (dateStr) => {
  if (!dateStr) return ''
  try {
    const date = new Date(dateStr + 'T00:00:00')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${month}/${day}`
  } catch {
    return dateStr
  }
}

// Current view data based on selected mode
const currentViewData = computed(() => {
  const dates = Object.keys(salesData.value)
    .filter(date => {
      const dateData = salesData.value[date]
      return dateData && Object.values(dateData).some(sales => parseFloat(sales) > 0)
    })
    .sort()
  
  if (dates.length === 0) return []
  
  if (viewMode.value === 'daily') {
    // Limit to last 7 days
    const limitedDates = dates.slice(-7)
    
    return limitedDates.map((date, index) => {
      const dateData = salesData.value[date] || {}
      const total = Object.values(dateData).reduce((sum, sales) => {
        return sum + (parseFloat(sales) || 0)
      }, 0)
      
      let difference = 0
      let percentageChange = null
      if (index > 0) {
        const prevDate = limitedDates[index - 1]
        const prevDateData = salesData.value[prevDate] || {}
        const prevTotal = Object.values(prevDateData).reduce((sum, sales) => {
          return sum + (parseFloat(sales) || 0)
        }, 0)
        
        difference = total - prevTotal
        if (prevTotal > 0) {
          percentageChange = (difference / prevTotal) * 100
        }
      }
      
      return {
        period: date,
        periodLabel: formatPeriodLabel(date, 'daily'),
        total,
        difference,
        percentageChange
      }
    })
  } else if (viewMode.value === 'weekly') {
    // Group by week
    const weekGroups = {}
    dates.forEach(date => {
      const weekStart = getWeekStart(date)
      if (!weekGroups[weekStart]) {
        weekGroups[weekStart] = []
      }
      weekGroups[weekStart].push(date)
    })
    
    const weekStarts = Object.keys(weekGroups).sort()
    // Limit to last 4 weeks
    const limitedWeekStarts = weekStarts.slice(-4)
    
    return limitedWeekStarts.map((weekStart, index) => {
      // Sum all days in this week
      const weekDates = weekGroups[weekStart]
      const total = weekDates.reduce((sum, date) => {
        const dateData = salesData.value[date] || {}
        const dayTotal = Object.values(dateData).reduce((daySum, sales) => {
          return daySum + (parseFloat(sales) || 0)
        }, 0)
        return sum + dayTotal
      }, 0)
      
      let difference = 0
      let percentageChange = null
      if (index > 0) {
        const prevWeekStart = limitedWeekStarts[index - 1]
        const prevWeekDates = weekGroups[prevWeekStart]
        const prevTotal = prevWeekDates.reduce((sum, date) => {
          const dateData = salesData.value[date] || {}
          const dayTotal = Object.values(dateData).reduce((daySum, sales) => {
            return daySum + (parseFloat(sales) || 0)
          }, 0)
          return sum + dayTotal
        }, 0)
        
        difference = total - prevTotal
        if (prevTotal > 0) {
          percentageChange = (difference / prevTotal) * 100
        }
      }
      
      return {
        period: weekStart,
        periodLabel: formatPeriodLabel(weekStart, 'weekly'),
        total,
        difference,
        percentageChange
      }
    })
  } else { // monthly
    // Group by month
    const monthGroups = {}
    dates.forEach(date => {
      const monthStart = getMonthStart(date)
      if (!monthGroups[monthStart]) {
        monthGroups[monthStart] = []
      }
      monthGroups[monthStart].push(date)
    })
    
    const monthStarts = Object.keys(monthGroups).sort()
    
    return monthStarts.map((monthStart, index) => {
      // Sum all days in this month
      const monthDates = monthGroups[monthStart]
      const total = monthDates.reduce((sum, date) => {
        const dateData = salesData.value[date] || {}
        const dayTotal = Object.values(dateData).reduce((daySum, sales) => {
          return daySum + (parseFloat(sales) || 0)
        }, 0)
        return sum + dayTotal
      }, 0)
      
      let difference = 0
      let percentageChange = null
      if (index > 0) {
        const prevMonthStart = monthStarts[index - 1]
        const prevMonthDates = monthGroups[prevMonthStart]
        const prevTotal = prevMonthDates.reduce((sum, date) => {
          const dateData = salesData.value[date] || {}
          const dayTotal = Object.values(dateData).reduce((daySum, sales) => {
            return daySum + (parseFloat(sales) || 0)
          }, 0)
          return sum + dayTotal
        }, 0)
        
        difference = total - prevTotal
        if (prevTotal > 0) {
          percentageChange = (difference / prevTotal) * 100
        }
      }
      
      return {
        period: monthStart,
        periodLabel: formatPeriodLabel(monthStart, 'monthly'),
        total,
        difference,
        percentageChange
      }
    })
  }
})


// Format date for display
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  try {
    const date = new Date(dateStr + 'T00:00:00')
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    })
  } catch {
    return dateStr
  }
}


// Fetch chart data (no longer needed, but keeping for compatibility)
const fetchChartData = () => {
  loadSalesData()
}

// Refresh data when component is visible
let refreshInterval = null

const startAutoRefresh = () => {
  refreshInterval = setInterval(() => {
    loadSalesData()
  }, 2000) // Refresh every 2 seconds to catch updates from salesman chart
}

// Switch to salesman chart
const switchToSalesmanChart = () => {
  handleNavigate('salesman-chart')
}

// Fetch data on mount
onMounted(() => {
  fetchChartData()
  startAutoRefresh()
})

onUnmounted(() => {
  if (refreshInterval) {
    clearInterval(refreshInterval)
  }
})
</script>

<style scoped>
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
</style>

