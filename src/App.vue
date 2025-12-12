<script setup>
import { ref } from 'vue'
import Navbar from './components/navbar.vue'
import LandingPage from './components/landingpage.vue'
import UploadPDF from './components/uploadpdf.vue'
import FilterPage from './components/filterpage.vue'
import AnalysisChart from './components/analysischart.vue'
import SalesmanChart from './components/salesmanchart.vue'
import BackupDelete from './components/backupdelete.vue'

const currentView = ref('home')

const handleNavigate = (view) => {
  currentView.value = view
}

const handleViewAnalysis = () => {
  // Navigate to analysis chart
  currentView.value = 'analysis-chart'
}
</script>

<template>
  <div class="h-screen bg-white antialiased overflow-hidden flex flex-col">
    <main class="relative flex-1 overflow-hidden">
      <LandingPage v-if="currentView === 'home'" @navigate="handleNavigate" @view-analysis="handleViewAnalysis" />
      <UploadPDF v-if="currentView === 'upload'" @navigate="handleNavigate" />
      <FilterPage v-if="currentView === 'filter'" @navigate="handleNavigate" />
      <AnalysisChart v-if="currentView === 'analysis-chart'" @navigate="handleNavigate" />
      <SalesmanChart v-if="currentView === 'salesman-chart'" @navigate="handleNavigate" />
      <BackupDelete v-if="currentView === 'backup-delete'" @navigate="handleNavigate" />
    </main>
  </div>
</template>

<style scoped>
/* Global smooth scrolling */
* {
  scroll-behavior: smooth;
}
</style>
