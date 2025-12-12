<template>
  <div v-if="results.length > 0 || hasSearched" class="bg-white rounded-2xl border-[3px] border-red-600 shadow-xl p-6 sm:p-8">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold text-black">
        Results
        <span v-if="aggregatedResults.length > 0" class="text-lg text-gray-600 font-normal">
          ({{ aggregatedResults.length }} {{ aggregatedResults.length === 1 ? 'item' : 'items' }})
          <span class="text-sm text-gray-500 ml-2">
            from {{ results.length }} {{ results.length === 1 ? 'record' : 'records' }}
          </span>
        </span>
      </h2>
      <div v-if="aggregatedResults.length > 0" class="flex items-center gap-3">
        <button
          @click="exportResults"
          class="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all duration-300 flex items-center gap-2"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export CSV
        </button>
        <button
          @click="exportToPDF"
          class="px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-all duration-300 flex items-center gap-2"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          Export PDF
        </button>
      </div>
    </div>

    <div v-if="isLoading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      <p class="mt-4 text-gray-600">Loading results...</p>
    </div>

    <div v-else-if="results.length === 0 && hasSearched" class="text-center py-12">
      <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <p class="text-gray-600 text-lg">No results found matching your filters</p>
      <p class="text-gray-500 text-sm mt-2">Try adjusting your search criteria</p>
    </div>

    <div v-else-if="aggregatedResults.length > 0" class="overflow-x-auto">
      <table class="w-full">
        <thead class="bg-red-50">
          <tr>
            <th class="px-4 py-3 text-left text-sm font-bold text-black border-b border-red-200">Salesman</th>
            <th class="px-4 py-3 text-left text-sm font-bold text-black border-b border-red-200">Item Description</th>
            <th class="px-4 py-3 text-left text-sm font-bold text-black border-b border-red-200">Total Quantity</th>
            <th class="px-4 py-3 text-left text-sm font-bold text-black border-b border-red-200">Date Range</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr
            v-for="(result, index) in aggregatedResults"
            :key="index"
            class="hover:bg-gray-50 transition-colors duration-200"
          >
            <td class="px-4 py-3 text-sm text-gray-700 font-medium">{{ result.salesman || '-' }}</td>
            <td class="px-4 py-3 text-sm text-gray-700 max-w-xs truncate" :title="result.item_description">
              {{ result.item_description || '-' }}
            </td>
            <td class="px-4 py-3 text-sm text-gray-700 font-semibold">{{ result.item_qty || 0 }}</td>
            <td class="px-4 py-3 text-sm text-gray-700">
              <span v-if="result.dateRange.min && result.dateRange.max">
                <span v-if="formatDate(result.dateRange.min) === formatDate(result.dateRange.max)">
                  {{ formatDate(result.dateRange.min) }}
                </span>
                <span v-else>
                  {{ formatDate(result.dateRange.min) }} - {{ formatDate(result.dateRange.max) }}
                </span>
              </span>
              <span v-else>-</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { defineProps, computed } from 'vue'

const props = defineProps({
  results: {
    type: Array,
    default: () => []
  },
  isLoading: {
    type: Boolean,
    default: false
  },
  hasSearched: {
    type: Boolean,
    default: false
  },
  fromDate: {
    type: String,
    default: null
  },
  toDate: {
    type: String,
    default: null
  }
})

// Aggregate results by salesman AND item description (bread name) and sum quantities
const aggregatedResults = computed(() => {
  if (!props.results || props.results.length === 0) {
    return []
  }
  
  // Group by salesman + item_description combination and sum quantities
  const grouped = {}
  
  props.results.forEach(result => {
    const salesman = result.salesman || 'Unknown'
    const itemDesc = result.item_description || 'Unknown'
    const quantity = parseInt(result.item_qty) || 0
    
    // Create unique key for salesman + item_description combination
    const key = `${salesman}|||${itemDesc}`
    
    if (!grouped[key]) {
      grouped[key] = {
        salesman: salesman,
        item_description: itemDesc,
        item_qty: 0,
        dateRange: {
          min: null,
          max: null
        }
      }
    }
    
    // Sum quantities for this salesman + item combination
    grouped[key].item_qty += quantity
    
    // Track date range
    if (result.ship_date) {
      const date = new Date(result.ship_date)
      if (!grouped[key].dateRange.min || date < grouped[key].dateRange.min) {
        grouped[key].dateRange.min = date
      }
      if (!grouped[key].dateRange.max || date > grouped[key].dateRange.max) {
        grouped[key].dateRange.max = date
      }
    }
  })
  
  // Convert to array and format, sorted by date (latest first, oldest last)
  return Object.values(grouped).map(item => ({
    salesman: item.salesman,
    item_description: item.item_description,
    item_qty: item.item_qty,
    dateRange: item.dateRange,
    sortDate: item.dateRange.max || new Date(0) // Use max date for sorting
  })).sort((a, b) => {
    // Sort by date (latest first), then by salesman, then by item description
    if (a.sortDate.getTime() !== b.sortDate.getTime()) {
      return b.sortDate.getTime() - a.sortDate.getTime() // Descending (latest first)
    }
    if (a.salesman !== b.salesman) {
      return a.salesman.localeCompare(b.salesman)
    }
    return a.item_description.localeCompare(b.item_description)
  })
})

const formatDate = (dateString) => {
  if (!dateString) return '-'
  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  } catch {
    return dateString
  }
}

const exportResults = () => {
  if (aggregatedResults.value.length === 0) return
  
  // Convert aggregated results to CSV
  const headers = ['Salesman', 'Item Description', 'Total Quantity', 'Date Range']
  const rows = aggregatedResults.value.map(r => [
    r.salesman || '',
    r.item_description || '',
    r.item_qty || 0,
    r.dateRange.min && r.dateRange.max
      ? (formatDate(r.dateRange.min) === formatDate(r.dateRange.max)
          ? formatDate(r.dateRange.min)
          : `${formatDate(r.dateRange.min)} - ${formatDate(r.dateRange.max)}`)
      : ''
  ])
  
  const csv = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n')
  
  // Download CSV
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `filter-results-${new Date().toISOString().split('T')[0]}.csv`
  a.click()
  window.URL.revokeObjectURL(url)
}

const exportToPDF = async () => {
  if (aggregatedResults.value.length === 0) return
  
  // Dynamically import jsPDF and autoTable
  const { jsPDF } = await import('jspdf')
  const autoTable = (await import('jspdf-autotable')).default
  
  // Create PDF document - A4 size, portrait orientation
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  })
  
  // Format date for range display
  const formatDateForRange = (dateStr) => {
    if (!dateStr) return ''
    try {
      // Parse date string (format: YYYY-MM-DD) to avoid timezone issues
      const [year, month, day] = dateStr.split('-').map(Number)
      const date = new Date(year, month - 1, day) // month is 0-indexed
      return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    } catch {
      return dateStr
    }
  }
  
  // Date Range (centered at top)
  let dateRangeText = ''
  if (props.fromDate && props.toDate) {
    // Both dates provided
    if (props.fromDate === props.toDate) {
      // Single date
      dateRangeText = formatDateForRange(props.fromDate)
    } else {
      // Date range
      dateRangeText = `${formatDateForRange(props.fromDate)} - ${formatDateForRange(props.toDate)}`
    }
  } else if (props.fromDate) {
    // Only from date
    dateRangeText = formatDateForRange(props.fromDate)
  } else if (props.toDate) {
    // Only to date
    dateRangeText = formatDateForRange(props.toDate)
  }
  
  if (dateRangeText) {
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(0, 0, 0) // Black color
    doc.text(
      `Date Range: ${dateRangeText}`,
      doc.internal.pageSize.getWidth() / 2,
      15,
      { align: 'center' }
    )
  }
  
  // Prepare table data
  const tableData = aggregatedResults.value.map(row => {
    let dateText = '-'
    if (row.dateRange.min && row.dateRange.max) {
      const minDate = formatDateForPDF(row.dateRange.min)
      const maxDate = formatDateForPDF(row.dateRange.max)
      dateText = minDate === maxDate ? minDate : `${minDate} - ${maxDate}`
    }
    
    return [
      row.salesman || '-',
      row.item_description || '-',
      String(row.item_qty || 0),
      dateText
    ]
  })
  
  // Create table using autoTable - A4 portrait print ready
  autoTable(doc, {
    startY: dateRangeText ? 22 : 15,
    head: [['Salesman', 'Item Description', 'Total Quantity', 'Date Range']],
    body: tableData,
    theme: 'striped',
    headStyles: {
      fillColor: [220, 38, 38], // Red-600
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 10
    },
    bodyStyles: {
      fontSize: 8,
      textColor: [55, 65, 81] // Gray-700
    },
    alternateRowStyles: {
      fillColor: [243, 244, 246] // Gray-100
    },
    columnStyles: {
      0: { cellWidth: 40 }, // Salesman
      1: { cellWidth: 80 }, // Item Description
      2: { cellWidth: 30, halign: 'center', fontStyle: 'bold' }, // Total Quantity
      3: { cellWidth: 40 } // Date Range
    },
    margin: { 
      left: 10, 
      right: 10, 
      top: dateRangeText ? 25 : 18 
    },
    styles: {
      cellPadding: 2,
      overflow: 'linebreak',
      fontSize: 8
    },
    // A4 portrait print settings
    pageBreak: 'auto',
    showHead: 'everyPage'
  })
  
  // Add disclaimer at the bottom of the last page
  const pageHeight = doc.internal.pageSize.getHeight()
  const lastPage = doc.internal.getNumberOfPages()
  doc.setPage(lastPage)
  
  doc.setFontSize(9)
  doc.setTextColor(100, 100, 100)
  doc.setFont('helvetica', 'italic')
  const disclaimer = "All data is accurately recorded. We maintain a complete raw dataset of these records, ensuring the reliability of this information."
  
  // Get the final Y position after the table
  const finalY = doc.lastAutoTable.finalY || pageHeight - 30
  
  doc.text(
    disclaimer,
    doc.internal.pageSize.getWidth() / 2,
    finalY + 15,
    { 
      align: 'center',
      maxWidth: doc.internal.pageSize.getWidth() - 30
    }
  )
  
  // Save PDF
  const fileName = `sales-report-${new Date().toISOString().split('T')[0]}.pdf`
  doc.save(fileName)
}

const formatDateForPDF = (dateString) => {
  if (!dateString) return ''
  try {
    const date = typeof dateString === 'string' ? new Date(dateString) : dateString
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  } catch {
    return dateString
  }
}
</script>

<style scoped>
/* Table styles are handled by Tailwind classes */
</style>

