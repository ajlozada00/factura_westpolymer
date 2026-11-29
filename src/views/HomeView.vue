<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
    <h2 class="text-lg font-semibold text-gray-800 mb-2">Mis Presupuestos</h2>
    <p class="text-sm text-gray-500 mb-4">No hay presupuestos guardados todavía.</p>
    
    <!-- Aquí agregamos el evento @click para navegar -->
    <button 
      @click="router.push('/nuevo')" 
      class="w-full bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 transition-colors">
      + Crear Nuevo Presupuesto
    </button>
  </div>
</template>