<script setup lang="ts">
import { computed } from 'vue'
import type { Presupuesto } from '@/types'

const presupuesto = defineModel<Presupuesto>({ required: true })

// Calcula la suma de todos los productos automáticamente
const subtotal = computed(() => {
  return presupuesto.value.productos.reduce((suma, producto) => suma + (producto.total || 0), 0)
})

// Calcula el total general sumando el subtotal + flete + seguro
const totalGeneral = computed(() => {
  return subtotal.value + (presupuesto.value.condiciones.flete || 0) + (presupuesto.value.condiciones.seguro || 0)
})
</script>

<template>
  <div class="space-y-6">
    
    <!-- Tarjeta de Totales -->
    <div class="bg-gray-100 p-5 rounded-md border border-gray-200 space-y-3 shadow-inner">
      <div class="flex justify-between text-gray-600 text-sm">
        <span>Subtotal (Productos):</span>
        <span class="font-semibold">$ {{ subtotal.toFixed(2) }}</span>
      </div>
      <div class="flex justify-between text-gray-600 text-sm">
        <span>Costo de Flete:</span>
        <span class="font-semibold text-blue-600">+ $ {{ presupuesto.condiciones.flete.toFixed(2) }}</span>
      </div>
      <div class="flex justify-between text-gray-600 text-sm">
        <span>Seguro:</span>
        <span class="font-semibold text-blue-600">+ $ {{ presupuesto.condiciones.seguro.toFixed(2) }}</span>
      </div>
      <div class="flex justify-between text-lg font-bold text-gray-800 border-t border-gray-300 pt-3 mt-2">
        <span>TOTAL GENERAL:</span>
        <span>$ {{ totalGeneral.toFixed(2) }}</span>
      </div>
    </div>

    <!-- Campos Editables -->
    <div class="space-y-4">
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Flete (USD)</label>
          <input 
            v-model.number="presupuesto.condiciones.flete" 
            type="number" step="0.01" 
            class="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none" 
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Seguro (USD)</label>
          <input 
            v-model.number="presupuesto.condiciones.seguro" 
            type="number" step="0.01" 
            class="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none" 
          />
        </div>
      </div>
      
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Términos de Pago</label>
        <input 
          v-model="presupuesto.condiciones.terminosPago" 
          type="text" 
          class="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none" 
          placeholder="Ej. 30% advance 70% BL" 
        />
      </div>
    </div>

  </div>
</template>