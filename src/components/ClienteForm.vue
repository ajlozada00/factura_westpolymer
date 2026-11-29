<script setup lang="ts">
import type { Cliente } from '@/types'

// defineModel nos permite sincronizar los datos automáticamente con el componente padre
const cliente = defineModel<Cliente>({ required: true })
</script>

<template>
  <div class="space-y-4">
    <!-- Razón Social -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1">Razón Social *</label>
      <input 
        v-model="cliente.razonSocial" 
        type="text" 
        placeholder="Ej. INDUSTRIAS MUNDO PLASTIC, C.A."
        class="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
      />
    </div>

    <!-- RIF y Teléfono (En dos columnas) -->
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">RIF / VAT *</label>
        <input 
          v-model="cliente.rif" 
          type="text" 
          placeholder="J-123456789"
          class="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
        <input 
          v-model="cliente.telefono" 
          type="text" 
          placeholder="0414-0000000"
          class="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>
    </div>

    <!-- Correo -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
      <input 
        v-model="cliente.correo" 
        type="email" 
        placeholder="contacto@empresa.com"
        class="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
      />
    </div>

    <!-- Dirección -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1">Dirección Física</label>
      <textarea 
        v-model="cliente.direccion" 
        rows="2"
        placeholder="Av. Principal, Galpón..."
        class="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
      ></textarea>
    </div>

    <!-- Destino -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1">Puerto de Destino</label>
      <select 
        v-model="cliente.destino"
        class="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
        <option value="LA GUAIRA">La Guaira, Venezuela</option>
        <option value="PTO CABELLO">Puerto Cabello, Venezuela</option>
        <option value="HOUSTON TX">Houston, TX</option>
      </select>
    </div>
  </div>
</template>