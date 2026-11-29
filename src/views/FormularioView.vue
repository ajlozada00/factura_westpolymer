<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import type { Presupuesto } from '@/types'
import ClienteForm from '@/components/ClienteForm.vue'
import ProductosForm from '@/components/ProductosForm.vue'
import ResumenForm from '@/components/ResumenForm.vue'
import { generarPDF } from '@/utils/pdfGenerator'

const router = useRouter()

// Control de la interfaz
const pasoActual = ref(1)

// El estado centralizado de nuestro presupuesto
const presupuesto = ref<Presupuesto>({
  numeroProforma: '',
  fecha: new Date().toISOString().slice(0, 10),
  cliente: {
    razonSocial: '',
    rif: '',
    direccion: '',
    telefono: '',
    correo: '',
    destino: 'LA GUAIRA'
  },
  productos: [],
  condiciones: {
    flete: 0,
    seguro: 0,
    terminosPago: '30% advance 70% BL'
  }
})

const avanzarPaso = () => {
  if (pasoActual.value < 3) pasoActual.value++
}

const retrocederPaso = () => {
  if (pasoActual.value > 1) pasoActual.value--
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 pb-20">
    <!-- Cabecera con botón de retroceso -->
    <div class="bg-white p-4 shadow-sm flex items-center justify-between sticky top-0 z-10">
      <h2 class="text-lg font-bold text-blue-900">
        Paso {{ pasoActual }} de 3
      </h2>
      <button @click="router.push('/')" class="text-sm font-semibold text-gray-500 hover:text-red-600">
        Cancelar
      </button>
    </div>

    <!-- Contenedor dinámico de los pasos -->
    <div class="p-4">
      
      <!-- Paso 1 -->
      <div v-if="pasoActual === 1" class="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <h3 class="font-semibold text-gray-700 mb-4 border-b pb-2">Datos del Cliente</h3>
        <ClienteForm v-model="presupuesto.cliente" />
      </div>

      <!-- Paso 2 -->
      <div v-if="pasoActual === 2" class="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <h3 class="font-semibold text-gray-700 mb-4 border-b pb-2">Líneas de Productos</h3>
        <ProductosForm v-model="presupuesto.productos" />
      </div>

      <!-- Paso 3 -->
      <div v-if="pasoActual === 3" class="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <h3 class="font-semibold text-gray-700 mb-4 border-b pb-2">Resumen y Condiciones</h3>
        <ResumenForm v-model="presupuesto" />
      </div>

    </div>

    <!-- Barra de navegación inferior -->
    <div class="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 flex justify-between z-10">
      <button 
        @click="retrocederPaso" 
        :disabled="pasoActual === 1"
        class="px-6 py-2 rounded-md font-semibold text-blue-900 disabled:opacity-30">
        Atrás
      </button>
      <button 
        @click="avanzarPaso" 
        v-if="pasoActual < 3"
        class="px-6 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700">
        Siguiente
      </button>
      <button 
        v-if="pasoActual === 3"
        @click="generarPDF(presupuesto)"
        class="px-6 py-2 bg-green-600 text-white rounded-md font-semibold hover:bg-green-700">
        Generar PDF
      </button>
    </div>
  </div>
</template>