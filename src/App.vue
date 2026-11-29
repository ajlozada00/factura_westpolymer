<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Barra superior -->
    <header class="bg-blue-900 text-white p-4 shadow-md">
      <h1 class="text-xl font-bold text-center">App de Presupuestos</h1>
    </header>

    <!-- Aquí se cargarán las demás pantallas -->
    <main class="p-4">
      <RouterView />
    </main>
  </div>
</template>