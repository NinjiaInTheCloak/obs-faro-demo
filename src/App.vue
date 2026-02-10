<script setup lang="ts">
import NavBar from './components/NavBar.vue'
</script>

<template>
  <div class="app">
    <NavBar />
    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  background: #f7fafc;
}

.main-content {
  max-width: 1024px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}
</style>
