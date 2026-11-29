<script setup lang="ts">
import type { Producto } from '@/types'

const productos = defineModel<Producto[]>({ required: true })

const agregarProducto = () => {
  productos.value.push({
    id: crypto.randomUUID(), // Crea un ID temporal único para cada tarjeta
    codigoHS: '3901.10', // Ponemos este por defecto basado en tus PDFs
    descripcion: '',
    cantidad: 0,
    precioUnitario: 0,
    total: 0
  })
}

const eliminarProducto = (index: number) => {
  productos.value.splice(index, 1)
}

// Función que se ejecuta cada vez que el usuario teclea un precio o cantidad
const calcularTotal = (producto: Producto) => {
  producto.total = producto.cantidad * producto.precioUnitario
}
</script>

<template>
  <div class="space-y-4">
    
    <!-- Lista dinámica de productos -->
    <div v-for="(producto, index) in productos" :key="producto.id" class="border border-gray-200 rounded-md p-4 bg-gray-50 relative">
      
      <!-- Botón para eliminar esta línea -->
      <button @click="eliminarProducto(index)" class="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold px-2">
        ✕
      </button>
      
      <h4 class="font-semibold text-gray-700 mb-3 border-b pb-1">Producto {{ index + 1 }}</h4>
      
      <div class="space-y-3">
        <!-- Fila 1: Código y Cantidad -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">HS CODE</label>
            <input v-model="producto.codigoHS" type="text" class="w-full border border-gray-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">Cantidad (MT)</label>
            <input v-model.number="producto.cantidad" @input="calcularTotal(producto)" type="number" step="0.01" class="w-full border border-gray-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
        </div>

        <!-- Fila 2: Descripción -->
        <div>
          <label class="block text-xs font-medium text-gray-700 mb-1">Descripción del Material</label>
          <input v-model="producto.descripcion" type="text" placeholder="Ej. LINEAR LOW DENSITY POLYETHYLENE..." class="w-full border border-gray-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>

        <!-- Fila 3: Precio y Total Calculado -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">Precio Unit. (USD/MT)</label>
            <input v-model.number="producto.precioUnitario" @input="calcularTotal(producto)" type="number" step="0.01" class="w-full border border-gray-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">Total (USD)</label>
            <div class="w-full bg-gray-200 border border-gray-300 rounded p-2 text-sm font-semibold text-gray-800 text-right">
              $ {{ producto.total.toFixed(2) }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Mensaje cuando la lista está vacía -->
    <div v-if="productos.length === 0" class="text-center py-6 text-gray-400 text-sm italic">
      No hay productos agregados.
    </div>

    <!-- Botón para añadir una nueva tarjeta -->
    <button @click="agregarProducto" class="w-full border-2 border-dashed border-blue-400 text-blue-600 font-semibold py-3 rounded-md hover:bg-blue-50 transition-colors">
      + Agregar Producto
    </button>
  </div>
</template>