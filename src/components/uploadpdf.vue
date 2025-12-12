<template>
  <div class="h-full bg-gradient-to-br from-white via-white to-gray-50 flex flex-col overflow-y-auto">
    <!-- Navbar -->
    <Navbar @navigate="handleNavigate" />

    <!-- Main Content -->
    <div class="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div class="w-full max-w-4xl">
        <!-- Page Title -->
        <div class="text-center mb-8 sm:mb-12 animate-fade-in">
          <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-black mb-3 sm:mb-4 leading-tight tracking-tight">
            Upload PDF
          </h1>
          <div class="w-24 h-1 bg-red-600 mx-auto rounded-full"></div>
          <p class="text-base sm:text-lg md:text-xl text-gray-700 mt-6 font-light max-w-2xl mx-auto">
            Upload multiple PDF documents to extract and analyze data
          </p>
        </div>

        <!-- Upload Area -->
        <div class="bg-white rounded-2xl border-[3px] border-red-600 shadow-xl p-6 sm:p-8 md:p-10">
          <!-- Drag and Drop Zone -->
          <div
            @click="triggerFileInput"
            @dragover.prevent="handleDragOver"
            @dragleave.prevent="handleDragLeave"
            @drop.prevent="handleDrop"
            :class="[
              'relative border-2 border-dashed rounded-xl p-8 sm:p-12 md:p-16 text-center cursor-pointer transition-all duration-300',
              isDragging ? 'border-red-600 bg-red-50 scale-[1.02]' : 'border-gray-300 hover:border-red-400 hover:bg-gray-50'
            ]"
          >
            <input
              ref="fileInput"
              type="file"
              accept=".pdf"
              multiple
              @change="handleFileSelect"
              class="hidden"
            />

            <!-- Upload Icon -->
            <div class="mb-6 flex justify-center">
              <div class="w-20 h-20 sm:w-24 sm:h-24 bg-red-100 rounded-full flex items-center justify-center transform transition-transform duration-300 hover:scale-110">
                <svg class="w-10 h-10 sm:w-12 sm:h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
            </div>

            <!-- Upload Text -->
            <h3 class="text-xl sm:text-2xl font-bold text-black mb-2">
              Drag & Drop your PDFs here
            </h3>
            <p class="text-sm sm:text-base text-gray-600 mb-4">
              or click to browse files (Multiple files supported)
            </p>
            <p class="text-xs sm:text-sm text-gray-500">
              Supported format: PDF (Max size: 10MB per file)
            </p>
          </div>

          <!-- Selected Files Display -->
          <div v-if="selectedFiles.length > 0" class="mt-6 sm:mt-8 space-y-3">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-bold text-black">
                Selected Files ({{ selectedFiles.length }})
              </h3>
              <button
                @click="clearAllFiles"
                class="text-sm text-red-600 hover:text-red-700 font-semibold cursor-pointer"
              >
                Clear All
              </button>
            </div>

            <div class="space-y-3 max-h-64 overflow-y-auto">
              <div
                v-for="(file, index) in selectedFiles"
                :key="index"
                class="bg-gray-50 border-[3px] border-red-600 rounded-xl p-4 animate-fade-in-up"
              >
                <div class="flex items-start justify-between gap-4">
                  <div class="flex items-start gap-4 flex-1">
                    <!-- File Icon -->
                    <div class="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                      <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </div>

                    <!-- File Info -->
                    <div class="flex-1 min-w-0">
                      <h4 class="text-base sm:text-lg font-semibold text-black mb-1 truncate">
                        {{ file.name }}
                      </h4>
                      <p class="text-sm text-gray-600">
                        {{ formatFileSize(file.size) }}
                      </p>
                    </div>
                  </div>

                  <!-- Remove Button -->
                  <button
                    @click="removeFile(index)"
                    class="flex-shrink-0 w-10 h-10 flex items-center justify-center border-[3px] border-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all duration-300 cursor-pointer group"
                  >
                    <svg class="w-5 h-5 text-red-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <!-- Upload Button -->
            <button
              @click="handleUpload"
              :disabled="isUploading || selectedFiles.length === 0"
              class="mt-6 w-full px-6 sm:px-8 py-4 sm:py-5 text-base sm:text-lg font-bold text-white bg-red-600 border-[3px] border-red-600 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 hover:scale-[1.02] active:translate-y-0 active:scale-100 transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              <span v-if="!isUploading">Upload {{ selectedFiles.length }} PDF{{ selectedFiles.length > 1 ? 's' : '' }}</span>
              <span v-else class="flex items-center gap-2">
                <svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Uploading...
              </span>
              <svg v-if="!isUploading" class="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Results Modal -->
    <UploadResultsModal
      v-if="showResultsModal"
      :results="uploadResults"
      @close="closeResultsModal"
    />
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'
import Navbar from './navbar.vue'
import UploadResultsModal from './UploadResultsModal.vue'

const emit = defineEmits(['navigate'])

const fileInput = ref(null)
const selectedFiles = ref([])
const isDragging = ref(false)
const isUploading = ref(false)
const showResultsModal = ref(false)
const uploadResults = ref([])
const clearFilesTimeout = ref(null)

const handleNavigate = (view) => {
  emit('navigate', view)
}

const triggerFileInput = () => {
  fileInput.value?.click()
}

const handleFileSelect = (event) => {
  const files = Array.from(event.target.files)
  addFiles(files)
  // Reset input to allow selecting the same file again
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

const addFiles = (files) => {
  const errors = []
  const validFiles = files.filter(file => {
    // Check file extension
    const fileName = file.name.toLowerCase()
    if (!fileName.endsWith('.pdf')) {
      errors.push(`${file.name} is not a PDF file. Only PDF files are allowed.`)
      return false
    }
    
    // Check MIME type
    if (file.type && file.type !== 'application/pdf' && file.type !== 'application/x-pdf') {
      errors.push(`${file.name} is not a valid PDF file (type: ${file.type})`)
      return false
    }
    
    // Check file size
    if (file.size > 10 * 1024 * 1024) {
      errors.push(`${file.name} exceeds 10MB limit`)
      return false
    }
    
    // Check for duplicates
    if (selectedFiles.value.some(f => f.name === file.name && f.size === file.size)) {
      errors.push(`${file.name} is already selected`)
      return false
    }
    return true
  })
  
  // Show errors if any
  if (errors.length > 0) {
    alert('Upload Error:\n\n' + errors.join('\n'))
  }
  
  selectedFiles.value.push(...validFiles)
}

const handleDragOver = (event) => {
  event.preventDefault()
  isDragging.value = true
}

const handleDragLeave = () => {
  isDragging.value = false
}

const handleDrop = (event) => {
  event.preventDefault()
  isDragging.value = false
  
  const files = Array.from(event.dataTransfer.files)
  if (files.length > 0) {
    addFiles(files)
  } else {
    alert('Please drop valid PDF files')
  }
}

const removeFile = (index) => {
  selectedFiles.value.splice(index, 1)
}

const clearAllFiles = () => {
  selectedFiles.value = []
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

// Backend API URL - uses environment variable or defaults to localhost
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const checkFileExists = async (fileName) => {
  try {
    const response = await fetch(`${API_URL}/check-file`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ filename: fileName })
    })
    
    if (!response.ok) {
      return false
    }
    
    const data = await response.json()
    return data.exists || false
  } catch (error) {
    return false
  }
}

const handleUpload = async () => {
  if (selectedFiles.value.length === 0) return

  isUploading.value = true
  uploadResults.value = []

  // Initialize results with pending status
  selectedFiles.value.forEach(file => {
    uploadResults.value.push({
      fileName: file.name,
      status: 'pending',
      message: 'Uploading...'
    })
  })

  try {
    // Create FormData for file upload
    const formData = new FormData()
    selectedFiles.value.forEach(file => {
      formData.append('files', file)
    })

    // Upload all files to backend
    const response = await fetch(`${API_URL}/upload-multiple`, {
      method: 'POST',
      body: formData
    })

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`)
    }

    const data = await response.json()
    
    // Update results based on backend response
    if (data.results && Array.isArray(data.results)) {
      uploadResults.value = data.results.map(result => ({
        fileName: result.fileName,
        status: result.status,
        message: result.message
      }))
    } else {
      throw new Error('Invalid response from server')
    }

  } catch (error) {
    // Mark all as error if request fails
    uploadResults.value = selectedFiles.value.map(file => ({
      fileName: file.name,
      status: 'error',
      message: error.message || 'Upload failed. Make sure the Python backend is running.'
    }))
  } finally {
    isUploading.value = false
    showResultsModal.value = true
    
    // Clear files after showing results
    if (clearFilesTimeout.value) {
      clearTimeout(clearFilesTimeout.value)
    }
    clearFilesTimeout.value = setTimeout(() => {
      clearAllFiles()
      clearFilesTimeout.value = null
    }, 1000)
  }
}

onUnmounted(() => {
  // Clear timeout if component unmounts before timeout completes
  if (clearFilesTimeout.value) {
    clearTimeout(clearFilesTimeout.value)
    clearFilesTimeout.value = null
  }
})

const closeResultsModal = () => {
  showResultsModal.value = false
  uploadResults.value = []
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
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.6s ease-out;
}

.animate-fade-in-up {
  animation: fade-in-up 0.6s ease-out;
}
</style>

