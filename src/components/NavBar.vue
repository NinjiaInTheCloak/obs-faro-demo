<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <nav class="navbar">
    <div class="navbar-brand">
      <span class="brand-icon">🎓</span>
      <span class="brand-text">EduPortal</span>
    </div>
    <ul class="navbar-links">
      <li><RouterLink to="/" active-class="active">Dashboard</RouterLink></li>
      <li><RouterLink to="/courses" active-class="active">Courses</RouterLink></li>
      <li><RouterLink to="/enroll" active-class="active">Enroll</RouterLink></li>
      <li><RouterLink to="/diagnostics" active-class="active">Diagnostics</RouterLink></li>
      <li><RouterLink to="/crash" active-class="active">Crash Test</RouterLink></li>
    </ul>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  height: 56px;
  background: #1a365d;
  color: #fff;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.2rem;
  font-weight: 700;
}

.brand-icon {
  font-size: 1.4rem;
}

.navbar-links {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 0.25rem;
}

.navbar-links a {
  color: #cbd5e0;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 0.9rem;
  transition: background 0.15s, color 0.15s;
}

.navbar-links a:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.navbar-links a.active {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
  font-weight: 600;
}
</style>
