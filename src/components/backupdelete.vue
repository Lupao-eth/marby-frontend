<template>
  <div class="h-full bg-gradient-to-br from-white via-white to-gray-50 flex flex-col overflow-y-auto">
    <!-- Navbar -->
    <Navbar @navigate="handleNavigate" />

    <!-- Main Content -->
    <div class="flex-1 px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div class="max-w-4xl mx-auto">
        <!-- Page Header -->
        <div class="text-center mb-8 sm:mb-12 animate-fade-in">
          <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-black mb-3 sm:mb-4 leading-tight tracking-tight">
            Backup & Delete
          </h1>
          <div class="w-24 h-1 bg-red-600 mx-auto rounded-full"></div>
          <p class="text-base sm:text-lg md:text-xl text-gray-700 mt-6 font-light max-w-2xl mx-auto">
            Import CSV backups and delete data by date range
          </p>
        </div>

        <!-- Warning Banner -->
        <div class="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-4 mb-8">
          <div class="flex items-start gap-3">
            <svg class="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <p class="font-semibold text-yellow-800 mb-1"> Important Warning</p>
              <p class="text-sm text-yellow-700">
                Backup and delete operations are permanent. Always create a backup before deleting data. 
                Import operations will replace all existing data in the database.
              </p>
            </div>
          </div>
        </div>

        <!-- Import CSV Section -->
        <div class="bg-white rounded-2xl border-[3px] border-blue-600 shadow-xl p-6 sm:p-8 mb-6">
          <div class="flex items-center gap-3 mb-4">
            <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <h2 class="text-2xl font-bold text-black">Import CSV</h2>
          </div>
          <p class="text-gray-600 mb-4">
            Import CSV files to add data to your database. <strong class="text-blue-600">The imported data will be added to your existing data (no data will be deleted).</strong>
          </p>
          
          <div class="mb-4">
            <label class="block text-sm font-semibold text-gray-700 mb-2">
              Select CSV Files (delivery_items.csv and/or manual_sales.csv)
            </label>
            <input
              ref="importFileInput"
              type="file"
              accept=".csv"
              multiple
              @change="handleImportFileSelect"
              class="hidden"
            />
            <button
              @click="triggerImportFileInput"
              class="px-6 py-3 bg-blue-100 text-blue-700 font-semibold rounded-lg hover:bg-blue-200 transition-all duration-300 border-2 border-blue-300 mb-3"
            >
              Choose CSV Files
            </button>
            <div v-if="selectedImportFiles.length > 0" class="mt-3 space-y-2">
              <div
                v-for="(file, index) in selectedImportFiles"
                :key="index"
                class="flex items-center justify-between bg-gray-50 p-3 rounded-lg border-2 border-gray-200"
              >
                <span class="text-sm font-medium text-gray-700">{{ file.name }}</span>
                <button
                  @click="removeImportFile(index)"
                  class="text-red-600 hover:text-red-700"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <button
            @click="importCSV"
            :disabled="isImporting || selectedImportFiles.length === 0"
            class="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all duration-300 border-[3px] border-blue-700 shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
          >
            <svg v-if="!isImporting" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <svg v-else class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {{ isImporting ? 'Importing...' : 'Import CSV (Delete & Replace All Data)' }}
          </button>
        </div>

        <!-- Delete with Date Range Section -->
        <div class="bg-white rounded-2xl border-[3px] border-red-600 shadow-xl p-6 sm:p-8">
          <div class="flex items-center gap-3 mb-4">
            <svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <h2 class="text-2xl font-bold text-black">Delete with Date Range</h2>
          </div>
          <p class="text-gray-600 mb-6">
            Delete data within a specific date range. A CSV backup will be automatically created before deletion.
          </p>

          <div class="space-y-4 mb-6">
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">From Date</label>
              <input
                v-model="deleteFromDate"
                @input="validateDateInput('deleteFromDate', $event)"
                type="date"
                max="9999-12-31"
                class="w-full px-4 py-3 border-[3px] border-gray-300 rounded-lg focus:border-red-600 focus:outline-none transition-all duration-300 text-base"
              />
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">To Date</label>
              <input
                v-model="deleteToDate"
                @input="validateDateInput('deleteToDate', $event)"
                type="date"
                max="9999-12-31"
                class="w-full px-4 py-3 border-[3px] border-gray-300 rounded-lg focus:border-red-600 focus:outline-none transition-all duration-300 text-base"
              />
            </div>
          </div>

          <button
            @click="confirmDeleteWithRange"
            :disabled="isDeleting || !deleteFromDate || !deleteToDate"
            class="w-full sm:w-auto px-8 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all duration-300 border-[3px] border-red-700 shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
          >
            <svg v-if="!isDeleting" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <svg v-else class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {{ isDeleting ? 'Deleting...' : 'Delete & Backup by Date Range' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Confirmation Modal -->
    <ConfirmationModal
      v-if="showConfirmModal"
      :title="confirmModal.title"
      :message="confirmModal.message"
      :details="confirmModal.details"
      :confirm-text="confirmModal.confirmText"
      @confirm="handleConfirm"
      @cancel="handleCancel"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Navbar from './navbar.vue'
import ConfirmationModal from './ConfirmationModal.vue'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const emit = defineEmits(['navigate'])
const handleNavigate = (view) => {
  emit('navigate', view)
}

// Import state
const importFileInput = ref(null)
const selectedImportFiles = ref([])
const isImporting = ref(false)

// Delete state
const deleteFromDate = ref('')
const deleteToDate = ref('')
const isDeleting = ref(false)

// Confirmation modal state
const showConfirmModal = ref(false)
const confirmModal = ref({
  title: '',
  message: '',
  details: null,
  confirmText: 'Confirm',
  action: null // Will store the function to execute on confirm
})

// Date validation
const validateDateInput = (field, event) => {
  const inputValue = event.target.value
  if (!inputValue) return
  
  const dateParts = inputValue.split('-')
  if (dateParts.length === 3) {
    const year = dateParts[0]
    if (year && year.length > 4) {
      const validYear = year.substring(0, 4)
      const validDate = `${validYear}-${dateParts[1]}-${dateParts[2]}`
      if (field === 'deleteFromDate') {
        deleteFromDate.value = validDate
      } else if (field === 'deleteToDate') {
        deleteToDate.value = validDate
      }
    }
  }
}

// Import file handling
const triggerImportFileInput = () => {
  importFileInput.value?.click()
}

const handleImportFileSelect = (event) => {
  const files = Array.from(event.target.files)
  const csvFiles = files.filter(file => file.name.toLowerCase().endsWith('.csv'))
  
  if (csvFiles.length !== files.length) {
    alert('Only CSV files are allowed. Non-CSV files were ignored.')
  }
  
  selectedImportFiles.value = csvFiles
}

const removeImportFile = (index) => {
  selectedImportFiles.value.splice(index, 1)
}

// Import CSV
const importCSV = async () => {
  // Show confirmation modal
  confirmModal.value = {
    title: '📥 Import CSV',
    message: 'This will ADD the imported CSV data to your existing database.',
    details: 'Existing data will remain unchanged. Duplicate records (if any) will be skipped.',
    confirmText: 'Yes, Import & Add Data',
    action: 'import'
  }
  showConfirmModal.value = true
}

const executeImport = async () => {
  isImporting.value = true
  try {
    const formData = new FormData()
    selectedImportFiles.value.forEach(file => {
      formData.append('files', file)
    })

    const response = await fetch(`${API_URL}/api/backup/import`, {
      method: 'POST',
      body: formData
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Import failed')
    }

    const result = await response.json()
    showNotification(`Import successful! ${result.message}`, 'success')
    selectedImportFiles.value = []
    if (importFileInput.value) {
      importFileInput.value.value = ''
    }
  } catch (error) {
    showNotification(`Import failed: ${error.message}`, 'error')
  } finally {
    isImporting.value = false
  }
}

// Delete with date range
const confirmDeleteWithRange = () => {
  if (!deleteFromDate.value || !deleteToDate.value) {
    showNotification('Please select both from and to dates', 'error')
    return
  }

  if (deleteFromDate.value > deleteToDate.value) {
    showNotification('From date must be before or equal to to date', 'error')
    return
  }

  // Show confirmation modal
  confirmModal.value = {
    title: '⚠️ Delete Data Warning',
    message: `This will DELETE all data between ${deleteFromDate.value} and ${deleteToDate.value}.`,
    details: 'A CSV backup will be created automatically before deletion. This action cannot be undone!',
    confirmText: 'Yes, Delete & Create Backup',
    action: 'delete'
  }
  showConfirmModal.value = true
}

const executeDelete = async () => {
  isDeleting.value = true
  try {
    const response = await fetch(`${API_URL}/api/backup/delete-range`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from_date: deleteFromDate.value,
        to_date: deleteToDate.value
      })
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Delete failed')
    }

    // Download the backup ZIP
    const blob = await response.blob()
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `backup-deleted-${deleteFromDate.value}-to-${deleteToDate.value}.zip`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)

    // Get message from response header if available
    let message = 'Data deleted successfully!'
    try {
      const headerMessage = response.headers.get('X-Message')
      if (headerMessage) {
        message = headerMessage
      }
    } catch (e) {
      // Header might not be accessible, use default message
    }
    
    showNotification(`Data deleted successfully! Backup downloaded. ${message}`, 'success')
    deleteFromDate.value = ''
    deleteToDate.value = ''
  } catch (error) {
    showNotification(`Delete failed: ${error.message}`, 'error')
  } finally {
    isDeleting.value = false
  }
}

// Modal handlers
const handleConfirm = () => {
  showConfirmModal.value = false
  
  if (confirmModal.value.action === 'import') {
    executeImport()
  } else if (confirmModal.value.action === 'delete') {
    executeDelete()
  }
  
  // Reset modal
  confirmModal.value = {
    title: '',
    message: '',
    details: null,
    confirmText: 'Confirm',
    action: null
  }
}

const handleCancel = () => {
  showConfirmModal.value = false
  // Reset modal
  confirmModal.value = {
    title: '',
    message: '',
    details: null,
    confirmText: 'Confirm',
    action: null
  }
}

// Notification helper
const showNotification = (message, type = 'info') => {
  const notificationDiv = document.createElement('div')
  const bgColor = type === 'success' ? 'bg-green-600' : type === 'error' ? 'bg-red-600' : 'bg-blue-600'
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
  
  setTimeout(() => {
    notificationDiv.classList.add('animate-fade-out')
    setTimeout(() => {
      if (document.body.contains(notificationDiv)) {
        document.body.removeChild(notificationDiv)
      }
    }, 300)
  }, 5000)
}
</script>

<style scoped>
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

.animate-fade-in {
  animation: fade-in 0.6s ease-out;
}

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
</style>

