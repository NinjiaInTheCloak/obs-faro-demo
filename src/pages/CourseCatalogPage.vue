<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { faro } from '../faro'
import { searchCourses } from '../mocks/api'
import type { Course } from '../types'

const query = ref('')
const results = ref<Course[]>([])
const loading = ref(false)
const searchCount = ref(0)

async function handleSearch() {
  loading.value = true
  searchCount.value++

  // Push a custom event so Faro records every search action with its query and sequence number
  faro.api.pushEvent('course_search', {
    query: query.value,
    searchNumber: String(searchCount.value),
  })

  try {
    results.value = await searchCourses(query.value)
  } finally {
    loading.value = false
  }
}

// Load all courses on mount
onMounted(() => {
  handleSearch()
})
</script>

<template>
  <div>
    <h1 class="page-title">Course Catalog</h1>

    <!-- Search -->
    <div class="card search-card">
      <div class="search-row">
        <input
          v-model="query"
          class="input"
          placeholder="Search by title, department, or instructor..."
          @keyup.enter="handleSearch"
        />
        <button class="btn btn-primary" @click="handleSearch" :disabled="loading">
          {{ loading ? 'Searching...' : 'Search' }}
        </button>
      </div>
      <p class="search-meta" v-if="!loading">
        {{ results.length }} course{{ results.length !== 1 ? 's' : '' }} found
      </p>
    </div>

    <!-- Results -->
    <div v-for="course in results" :key="course.id" class="card course-card">
      <div class="course-header">
        <span class="course-id">{{ course.id }}</span>
        <span class="course-dept badge badge-info">{{ course.department }}</span>
      </div>
      <h3 class="course-title">{{ course.title }}</h3>
      <p class="course-desc">{{ course.description }}</p>
      <div class="course-footer">
        <span>{{ course.instructor }}</span>
        <span>{{ course.schedule }}</span>
        <span class="capacity" :class="{ full: course.enrolled >= course.capacity }">
          {{ course.enrolled }}/{{ course.capacity }} enrolled
        </span>
      </div>
    </div>

    <p class="faro-note">
      <strong>Faro features active on this page:</strong> Fetch/XHR auto-instrumentation
      (network monitoring), custom events via <code>pushEvent()</code> on each search,
      user interaction tracking (click/keypress).
    </p>
  </div>
</template>

<style scoped>
.search-card {
  margin-bottom: 1.5rem;
}

.search-row {
  display: flex;
  gap: 0.75rem;
}

.search-row .input {
  flex: 1;
}

.search-meta {
  margin-top: 0.5rem;
  font-size: 0.8rem;
  color: #718096;
}

.course-card {
  transition: box-shadow 0.15s;
}

.course-card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.course-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.25rem;
}

.course-id {
  font-size: 0.75rem;
  font-weight: 700;
  color: #2b6cb0;
}

.course-dept {
  font-size: 0.7rem;
}

.course-title {
  font-size: 1.05rem;
  font-weight: 600;
  color: #1a365d;
  margin-bottom: 0.4rem;
}

.course-desc {
  font-size: 0.875rem;
  color: #4a5568;
  margin-bottom: 0.75rem;
}

.course-footer {
  display: flex;
  gap: 1.5rem;
  font-size: 0.8rem;
  color: #718096;
}

.capacity.full {
  color: #c53030;
  font-weight: 600;
}

.faro-note {
  margin-top: 1.5rem;
  padding: 0.75rem 1rem;
  background: #ebf8ff;
  border-left: 3px solid #2b6cb0;
  border-radius: 4px;
  font-size: 0.85rem;
  color: #2c5282;
}

.faro-note code {
  background: rgba(43, 108, 176, 0.1);
  padding: 0.1rem 0.35rem;
  border-radius: 3px;
  font-size: 0.8rem;
}
</style>
