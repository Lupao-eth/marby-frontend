<template>
  <div class="h-full bg-gradient-to-br from-white via-white to-gray-50 flex flex-col overflow-y-auto">
    <!-- Navbar -->
    <Navbar @navigate="handleNavigate" />

    <!-- Main Content -->
    <div class="flex-1 px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div class="max-w-7xl mx-auto">
        <!-- Page Header -->
        <div class="text-center mb-8 sm:mb-12 animate-fade-in">
          <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-black mb-3 sm:mb-4 leading-tight tracking-tight">
            Salesman Performance
          </h1>
          <div class="w-24 h-1 bg-red-600 mx-auto rounded-full"></div>
          <p class="text-base sm:text-lg md:text-xl text-gray-700 mt-6 font-light max-w-2xl mx-auto">
            Enter daily sales for each salesman and track trends over time
          </p>
        </div>

        <!-- Chart Container -->
        <div class="bg-white rounded-2xl border-[3px] border-red-600 shadow-xl p-6 sm:p-8 md:p-10">
          <!-- Chart Switch Button -->
          <div class="flex justify-end mb-6">
            <button
              @click="switchToAnalysisChart"
              class="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all duration-300 flex items-center gap-2 border-2 border-gray-300 hover:border-red-400"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              View Analysis Chart
            </button>
          </div>

          <!-- Chart Section (Moved to Top) -->
          <div class="mb-8">
            <div class="mb-4 sm:mb-6">
              <h2 class="text-xl sm:text-2xl font-bold text-black mb-4 text-center">Sales Over Time</h2>
              <p class="text-xs sm:text-sm text-gray-600 mb-4 text-center px-2">View sales trends by Daily, Weekly, or Monthly periods</p>
              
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
              
              <div class="text-sm text-gray-600 text-center mb-4">
                {{ chartData.datasets.length }} salesmen
              </div>
            </div>
            <div v-if="chartData.labels.length === 0" class="h-96 sm:h-[500px] flex items-center justify-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <div class="text-center">
                <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <p class="text-gray-600 font-medium">No sales data yet</p>
                <p class="text-sm text-gray-500 mt-1">Enter sales data for different dates to see the chart</p>
              </div>
            </div>
            <div v-else class="h-96 sm:h-[500px]">
              <Line :data="chartConfig" :options="chartOptions" v-if="chartData.labels.length > 0" />
            </div>
          </div>

          <!-- Date Selection and Manual Sales Input Section (Moved to Bottom) -->
          <div class="bg-gray-50 rounded-xl p-6 border-2 border-gray-200">
            <h2 class="text-xl font-bold text-black mb-4 flex items-center gap-2">
              <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Daily Sales Input
            </h2>
            
            <!-- Date Picker -->
            <div class="mb-6">
              <label class="block text-sm font-semibold text-gray-700 mb-2">Select Date</label>
              <input
                v-model="selectedDate"
                @change="onDateChange"
                type="date"
                max="9999-12-31"
                class="px-4 py-3 border-[3px] border-gray-300 rounded-lg focus:border-red-600 focus:outline-none transition-all text-base w-full sm:w-auto"
              />
            </div>

            <!-- Salesmen Search/Filter -->
            <div v-if="salesmen.length > 0" class="mb-4">
              <label class="block text-sm font-semibold text-gray-700 mb-2">Search Salesman</label>
              <input
                v-model="salesmanSearch"
                type="text"
                placeholder="Type to search salesmen..."
                class="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:outline-none transition-all"
              />
            </div>
            
            <div v-if="salesmen.length === 0" class="text-center py-8">
              <p class="text-gray-500">Loading salesmen list...</p>
            </div>
            
            <!-- Salesmen Input Grid -->
            <div v-else class="space-y-3 max-h-96 overflow-y-auto">
              <div
                v-for="salesman in filteredSalesmen"
                :key="salesman"
                class="flex items-center gap-4 bg-white p-4 rounded-lg border-2 transition-colors"
                :class="getSalesmanInputClass(salesman)"
              >
                <label class="flex-1 font-semibold text-gray-800 min-w-[150px] sm:min-w-[200px]">
                  {{ salesman }}
                </label>
                <div class="flex-1 flex items-center gap-2">
                  <span class="text-gray-600">₱</span>
                  <input
                    :value="getSalesForDate(salesman)"
                    @input="updateSales(salesman, $event)"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    class="flex-1 px-4 py-2 border-2 rounded-lg focus:border-red-600 focus:outline-none transition-all text-base"
                    :class="getInputBorderClass(salesman)"
                  />
                </div>
                <div v-if="!hasSalesForDate(salesman)" class="flex-shrink-0">
                  <span class="text-xs text-yellow-600 font-semibold bg-yellow-50 px-2 py-1 rounded">No data</span>
                </div>
              </div>
            </div>
            
            <!-- Summary -->
            <div v-if="salesmen.length > 0" class="mt-6 pt-4 border-t-2 border-gray-200">
              <div class="flex items-center justify-between mb-2">
                <span class="text-lg font-bold text-gray-700">Total Sales for {{ formatDate(selectedDate) }}:</span>
                <span class="text-2xl font-extrabold text-red-600">
                  ₱{{ getTotalSalesForDate().toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                </span>
              </div>
              <div class="flex items-center justify-between text-sm">
                <span class="text-gray-600">Salesmen with data:</span>
                <span class="font-semibold text-gray-800">
                  {{ getSalesmenWithDataCount() }} / {{ salesmen.length }}
                </span>
              </div>
            </div>
          </div>

          <!-- Alerts for Missing Data -->
          <div v-if="selectedDate && hasMissingSales()" class="mt-6 bg-yellow-50 border-2 border-yellow-300 rounded-xl p-4">
            <div class="flex items-start gap-3">
              <svg class="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div class="flex-1">
                <p class="font-semibold text-yellow-800 mb-1">Missing Sales Data</p>
                <p class="text-sm text-yellow-700">
                  The following salesmen have no sales record for <strong>{{ formatDate(selectedDate) }}</strong>:
                </p>
                <ul class="mt-2 text-sm text-yellow-700 list-disc list-inside">
                  <li v-for="salesman in getMissingSalesmen()" :key="salesman">{{ salesman }}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { Line } from 'vue-chartjs'
import Navbar from './navbar.vue'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

// Navigation
const emit = defineEmits(['navigate'])
const handleNavigate = (view) => {
  emit('navigate', view)
}

// Salesmen list and sales data
const salesmen = ref([])
const salesmanSearch = ref('')
const selectedDate = ref(new Date().toISOString().split('T')[0]) // Today's date
const salesData = ref({}) // Structure: { date: { salesman: amount } }
const isLoadingSales = ref(false)
const saveTimeout = ref(null) // For debouncing saves
const viewMode = ref('daily') // 'daily', 'weekly', 'monthly'

// Filtered salesmen based on search
const filteredSalesmen = computed(() => {
  if (!salesmanSearch.value) return salesmen.value
  const search = salesmanSearch.value.toLowerCase()
  return salesmen.value.filter(s => s.toLowerCase().includes(search))
})

// Load sales data from database
const loadSalesData = async () => {
  isLoadingSales.value = true
  try {
    const response = await fetch(`${API_URL}/api/sales/all`)
    if (response.ok) {
      const result = await response.json()
      if (result.success && result.data) {
        salesData.value = result.data
        updateChart()
      }
    }
  } catch (err) {
    // Error loading sales data from database
  } finally {
    isLoadingSales.value = false
  }
}

// Save sales data to database (with debouncing)
const saveSalesData = () => {
  // Clear existing timeout
  if (saveTimeout.value) {
    clearTimeout(saveTimeout.value)
  }
  
  // Debounce database save (wait 500ms after last change)
  saveTimeout.value = setTimeout(async () => {
    try {
      const currentDateData = salesData.value[selectedDate.value] || {}
      
      // Prepare batch data
      const batchData = {
        sales_date: selectedDate.value,
        sales_data: currentDateData
      }
      
      const response = await fetch(`${API_URL}/api/sales/batch`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(batchData)
      })
      
      if (response.ok) {
        const result = await response.json()
        updateChart()
      } else {
        // Failed to save to database
      }
    } catch (err) {
      // Error saving sales data to database
    }
  }, 500) // Wait 500ms after last change
}

// Get sales for a specific salesman on selected date
const getSalesForDate = (salesman) => {
  if (!salesData.value[selectedDate.value]) return ''
  return salesData.value[selectedDate.value][salesman] || ''
}

// Check if salesman has sales for selected date
const hasSalesForDate = (salesman) => {
  const sales = getSalesForDate(salesman)
  return sales !== '' && parseFloat(sales) > 0
}

// Update sales for a salesman on selected date
const updateSales = (salesman, event) => {
  const value = parseFloat(event.target.value) || 0
  
  if (!salesData.value[selectedDate.value]) {
    salesData.value[selectedDate.value] = {}
  }
  
  salesData.value[selectedDate.value][salesman] = value
  saveSalesData()
}

// Get total sales for selected date
const getTotalSalesForDate = () => {
  if (!salesData.value[selectedDate.value]) return 0
  return Object.values(salesData.value[selectedDate.value]).reduce((sum, sales) => {
    return sum + (parseFloat(sales) || 0)
  }, 0)
}

// Get count of salesmen with data for selected date
const getSalesmenWithDataCount = () => {
  if (!salesData.value[selectedDate.value]) return 0
  return Object.values(salesData.value[selectedDate.value]).filter(sales => parseFloat(sales) > 0).length
}

// Check if there are missing sales
const hasMissingSales = () => {
  if (!salesData.value[selectedDate.value]) return salesmen.value.length > 0
  const salesmenWithData = Object.keys(salesData.value[selectedDate.value] || {})
  return salesmen.value.some(s => !salesmenWithData.includes(s) || !hasSalesForDate(s))
}

// Get list of salesmen with missing data
const getMissingSalesmen = () => {
  if (!salesData.value[selectedDate.value]) return salesmen.value
  return salesmen.value.filter(s => !hasSalesForDate(s))
}

// Get input border class based on whether salesman has data
const getInputBorderClass = (salesman) => {
  if (hasSalesForDate(salesman)) {
    return 'border-green-300 bg-green-50'
  }
  return 'border-gray-300'
}

// Get salesman input container class
const getSalesmanInputClass = (salesman) => {
  if (hasSalesForDate(salesman)) {
    return 'border-green-300'
  }
  return 'border-gray-200 hover:border-yellow-300'
}

// Format date for display
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  try {
    const date = new Date(dateStr + 'T00:00:00')
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  } catch {
    return dateStr
  }
}

// Handle date change
const onDateChange = () => {
  // Initialize date entry if it doesn't exist
  if (!salesData.value[selectedDate.value]) {
    salesData.value[selectedDate.value] = {}
  }
  saveSalesData()
  updateChart()
}

// Watch for viewMode changes
watch(viewMode, () => {
  updateChart()
})

// Fetch salesmen list
const fetchSalesmen = async () => {
  try {
    const response = await fetch(`${API_URL}/api/salesmen`)
    if (response.ok) {
      const data = await response.json()
      salesmen.value = data.salesmen || []
      
      // Initialize current date entry
      if (!salesData.value[selectedDate.value]) {
        salesData.value[selectedDate.value] = {}
      }
    }
  } catch (err) {
    // Error fetching salesmen
  }
}

// Chart data - built from manual input
const chartData = ref({
  labels: [],
  datasets: []
})

// Format date for chart display
const formatDateForChart = (dateStr) => {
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

// Update chart based on sales data
const updateChart = () => {
  // Get all dates with sales data, sorted
  let dates = Object.keys(salesData.value)
    .filter(date => {
      const dateData = salesData.value[date]
      return dateData && Object.values(dateData).some(sales => parseFloat(sales) > 0)
    })
    .sort()
  
  if (dates.length === 0) {
    chartData.value = { labels: [], datasets: [], originalDates: [] }
    return
  }
  
  let displayDates = []
  let dateLabels = []
  let isGrouped = false
  let dateRangeInfo = {} // Store date ranges for each period (for tooltip)
  
  if (viewMode.value === 'daily') {
    // Limit to last 7 days
    dates = dates.slice(-7)
    dateLabels = dates.map(date => formatDateForChart(date))
    displayDates = dates
    // For daily, each date is its own range
    dates.forEach(date => {
      dateRangeInfo[date] = [date]
    })
  } else if (viewMode.value === 'weekly') {
    // Group by week and limit to last 4 weeks
    isGrouped = true
    const weekGroups = {}
    dates.forEach(date => {
      const weekStart = getWeekStart(date)
      if (!weekGroups[weekStart]) {
        weekGroups[weekStart] = []
      }
      weekGroups[weekStart].push(date)
    })
    
    const weekStarts = Object.keys(weekGroups).sort().slice(-4) // Limit to last 4 weeks
    displayDates = weekStarts
    
    // Store date ranges for tooltip
    weekStarts.forEach(weekStart => {
      dateRangeInfo[weekStart] = weekGroups[weekStart].sort()
    })
    
    dateLabels = weekStarts.map(weekStart => {
      const weekDates = weekGroups[weekStart]
      const firstDate = weekDates[0]
      const lastDate = weekDates[weekDates.length - 1]
      if (firstDate === lastDate) {
        return formatDateForChart(firstDate)
      }
      return `${formatDateForChart(firstDate)} - ${formatDateForChart(lastDate)}`
    })
  } else { // monthly
    // Group by month
    isGrouped = true
    const monthGroups = {}
    dates.forEach(date => {
      const monthStart = getMonthStart(date)
      if (!monthGroups[monthStart]) {
        monthGroups[monthStart] = []
      }
      monthGroups[monthStart].push(date)
    })
    
    const monthStarts = Object.keys(monthGroups).sort()
    displayDates = monthStarts
    
    // Store date ranges for tooltip
    monthStarts.forEach(monthStart => {
      dateRangeInfo[monthStart] = monthGroups[monthStart].sort()
    })
    
    dateLabels = monthStarts.map(monthStart => {
      const date = new Date(monthStart + 'T00:00:00')
      return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    })
  }
  
  // Get all salesmen who have data (from original dates, not display dates)
  const allSalesmen = new Set()
  dates.forEach(date => {
    Object.keys(salesData.value[date] || {}).forEach(salesman => {
      if (parseFloat(salesData.value[date][salesman]) > 0) {
        allSalesmen.add(salesman)
      }
    })
  })
  
  const salesmenList = Array.from(allSalesmen).sort()
  
  // Build datasets for each salesman
  const colors = [
    'rgba(220, 38, 38, 1)',   // Red
    'rgba(59, 130, 246, 1)',  // Blue
    'rgba(16, 185, 129, 1)',  // Green
    'rgba(245, 158, 11, 1)',  // Yellow
    'rgba(139, 92, 246, 1)',  // Purple
    'rgba(236, 72, 153, 1)',  // Pink
    'rgba(14, 165, 233, 1)',  // Sky
    'rgba(34, 197, 94, 1)',   // Emerald
    'rgba(251, 146, 60, 1)',  // Orange
    'rgba(168, 85, 247, 1)',  // Violet
    'rgba(239, 68, 68, 1)',   // Red-500
    'rgba(37, 99, 235, 1)',   // Blue-600
    'rgba(5, 150, 105, 1)',   // Emerald-600
    'rgba(217, 119, 6, 1)',   // Amber-600
    'rgba(147, 51, 234, 1)'   // Purple-600
  ]
  
  const datasets = salesmenList.map((salesman, idx) => {
    let data
    if (isGrouped) {
      if (viewMode.value === 'weekly') {
        // For weekly, sum sales for each week (only from dates in the last 4 weeks)
        const weekGroups = {}
        // Get all dates that belong to the last 4 weeks
        const allDates = Object.keys(salesData.value).filter(date => {
          const dateData = salesData.value[date]
          return dateData && Object.values(dateData).some(sales => parseFloat(sales) > 0)
        }).sort()
        
        allDates.forEach(date => {
          const weekStart = getWeekStart(date)
          // Only include dates from the last 4 weeks
          if (displayDates.includes(weekStart)) {
            if (!weekGroups[weekStart]) {
              weekGroups[weekStart] = 0
            }
            weekGroups[weekStart] += parseFloat(salesData.value[date][salesman] || 0)
          }
        })
        data = displayDates.map(weekStart => weekGroups[weekStart] || 0)
      } else { // monthly
        // For monthly, sum sales for each month
        const monthGroups = {}
        dates.forEach(date => {
          const monthStart = getMonthStart(date)
          if (!monthGroups[monthStart]) {
            monthGroups[monthStart] = 0
          }
          monthGroups[monthStart] += parseFloat(salesData.value[date][salesman] || 0)
        })
        data = displayDates.map(monthStart => monthGroups[monthStart] || 0)
      }
    } else {
      // For daily, use daily data
      data = displayDates.map(date => {
        return parseFloat(salesData.value[date][salesman] || 0)
      })
    }
    
    return {
      label: salesman,
      data: data,
      borderColor: colors[idx % colors.length],
      backgroundColor: colors[idx % colors.length].replace('1)', '0.1)'),
      tension: 0.4,
      fill: false,
      pointRadius: dates.length > 30 ? 2 : 4, // Smaller points if many dates
      pointHoverRadius: dates.length > 30 ? 4 : 6
    }
  })
  
  chartData.value = {
    labels: dateLabels,
    datasets: datasets,
    originalDates: displayDates, // Store for tooltip
    dateRangeInfo: dateRangeInfo // Store date ranges for each period
  }
}

// Chart configuration
const chartConfig = computed(() => ({
  labels: chartData.value.labels,
  datasets: chartData.value.datasets
}))

// Chart options (computed to react to data changes)
const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    mode: 'index',
    intersect: false
  },
  plugins: {
    legend: {
      display: true,
      position: 'top',
      labels: {
        usePointStyle: true,
        padding: 15,
        font: {
          size: 11,
          weight: '600'
        },
        boxWidth: 12
      }
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.9)',
      padding: 12,
      titleFont: {
        size: 14,
        weight: 'bold'
      },
      bodyFont: {
        size: 12
      },
      titleColor: '#fff',
      bodyColor: '#fff',
      borderColor: 'rgba(220, 38, 38, 0.5)',
      borderWidth: 1,
      displayColors: true,
      callbacks: {
        title: function(context) {
          // Show the date/period being hovered
          const index = context[0].dataIndex
          const originalDates = chartData.value.originalDates || chartData.value.labels
          const dateRangeInfo = chartData.value.dateRangeInfo || {}
          const currentViewMode = viewMode.value
          
          if (originalDates && originalDates[index]) {
            const periodKey = originalDates[index]
            const dateRange = dateRangeInfo[periodKey]
            
            if (currentViewMode === 'daily') {
              // Daily view: show single date
              try {
                const date = new Date(periodKey + 'T00:00:00')
                return date.toLocaleDateString('en-US', { 
                  weekday: 'short',
                  month: 'short', 
                  day: 'numeric', 
                  year: 'numeric' 
                })
              } catch {
                return periodKey
              }
            } else if (currentViewMode === 'weekly') {
              // Weekly view: show week range with day count
              if (dateRange && dateRange.length > 0) {
                const firstDate = new Date(dateRange[0] + 'T00:00:00')
                const lastDate = new Date(dateRange[dateRange.length - 1] + 'T00:00:00')
                const dayCount = dateRange.length
                return `Week: ${firstDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${lastDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} (${dayCount} days)`
              }
              return context[0].label || 'Week'
            } else { // monthly
              // Monthly view: show month with day count
              if (dateRange && dateRange.length > 0) {
                const firstDate = new Date(dateRange[0] + 'T00:00:00')
                const dayCount = dateRange.length
                return `${firstDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })} (${dayCount} days)`
              }
              return context[0].label || 'Month'
            }
          }
          return context[0].label || 'Date'
        },
        label: function(context) {
          // Show all salesmen's values at once with indication it's a sum
          const value = context.parsed.y
          const label = context.dataset.label
          const index = context.dataIndex
          const originalDates = chartData.value.originalDates || []
          const dateRangeInfo = chartData.value.dateRangeInfo || {}
          const periodKey = originalDates[index]
          const dateRange = dateRangeInfo[periodKey]
          const currentViewMode = viewMode.value
          
          let suffix = ''
          if (currentViewMode === 'weekly' && dateRange && dateRange.length > 1) {
            suffix = ` (sum of ${dateRange.length} days)`
          } else if (currentViewMode === 'monthly' && dateRange && dateRange.length > 1) {
            suffix = ` (sum of ${dateRange.length} days)`
          }
          
          return `${label}: ₱${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}${suffix}`
        },
        afterBody: function(context) {
          // Add summary at bottom of tooltip
          const total = context.reduce((sum, item) => sum + (item.parsed.y || 0), 0)
          const count = context.filter(item => item.parsed.y > 0).length
          const index = context[0].dataIndex
          const originalDates = chartData.value.originalDates || []
          const dateRangeInfo = chartData.value.dateRangeInfo || {}
          const periodKey = originalDates[index]
          const dateRange = dateRangeInfo[periodKey]
          const currentViewMode = viewMode.value
          
          let periodInfo = ''
          if (currentViewMode === 'weekly' && dateRange && dateRange.length > 0) {
            periodInfo = `\nSum of all sales from ${dateRange.length} days in this week`
          } else if (currentViewMode === 'monthly' && dateRange && dateRange.length > 0) {
            periodInfo = `\nSum of all sales from ${dateRange.length} days in this month`
          }
          
          return [
            '',
            `Total: ₱${total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            `${count} salesmen with sales${periodInfo}`
          ]
        },
        labelColor: function(context) {
          return {
            borderColor: context.dataset.borderColor,
            backgroundColor: context.dataset.borderColor
          }
        }
      }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: function(value) {
          return '₱' + value.toLocaleString()
        },
        font: {
          size: 11
        }
      },
      grid: {
        color: 'rgba(0, 0, 0, 0.05)'
      }
    },
    x: {
      ticks: {
        maxRotation: chartData.value.labels.length > 30 ? 45 : 0,
        minRotation: chartData.value.labels.length > 30 ? 45 : 0,
        font: {
          size: chartData.value.labels.length > 30 ? 9 : 10
        },
        autoSkip: true,
        maxTicksLimit: chartData.value.labels.length > 60 ? 20 : 30
      },
      grid: {
        color: 'rgba(0, 0, 0, 0.05)'
      }
    }
  },
  elements: {
    point: {
      radius: chartData.value.labels.length > 30 ? 2 : 4,
      hoverRadius: chartData.value.labels.length > 30 ? 4 : 6
    },
    line: {
      borderWidth: 3
    }
  }
}))

// Switch to analysis chart
const switchToAnalysisChart = () => {
  handleNavigate('analysis-chart')
}

// Watch for date changes
watch(selectedDate, () => {
  onDateChange()
})

// Fetch data on mount
onMounted(async () => {
  await fetchSalesmen()
  await loadSalesData()
  updateChart()
})

// Cleanup on unmount
onUnmounted(() => {
  if (saveTimeout.value) {
    clearTimeout(saveTimeout.value)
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
</style>
