<script setup lang="ts">
import { onMounted } from 'vue'
import { faro } from '../faro'
import { currentStudent, notifications } from '../mocks/students'
import { courses } from '../mocks/courses'

const enrolledCourses = courses.filter((c) =>
  currentStudent.enrolledCourses.includes(c.id)
)

// Identify the current user to Faro on page load — all subsequent
// telemetry (errors, logs, events) will be tagged with this user info.
onMounted(() => {
  faro.api.setUser({
    id: currentStudent.id,
    email: currentStudent.email,
    username: currentStudent.name,
    attributes: {
      department: currentStudent.department,
    },
  })
})
</script>

<template>
  <div>
    <h1 class="page-title">Student Dashboard</h1>

    <!-- Student Info Card -->
    <div class="card">
      <div class="student-header">
        <img :src="currentStudent.avatarUrl" alt="avatar" class="avatar" />
        <div>
          <h2 class="student-name">{{ currentStudent.name }}</h2>
          <p class="student-meta">
            {{ currentStudent.id }} &middot; {{ currentStudent.department }}
          </p>
          <p class="student-meta">{{ currentStudent.email }}</p>
        </div>
      </div>
    </div>

    <!-- Enrolled Courses -->
    <div class="card">
      <h3 class="card-title">Enrolled Courses</h3>
      <div class="course-grid">
        <div v-for="course in enrolledCourses" :key="course.id" class="course-item">
          <div class="course-id">{{ course.id }}</div>
          <div class="course-name">{{ course.title }}</div>
          <div class="course-schedule">{{ course.schedule }}</div>
        </div>
      </div>
    </div>

    <!-- Notifications -->
    <div class="card">
      <h3 class="card-title">Notifications</h3>
      <ul class="notification-list">
        <li v-for="n in notifications" :key="n.id" class="notification-item">
          <span :class="['badge', `badge-${n.type}`]">{{ n.type }}</span>
          <span class="notification-text">{{ n.message }}</span>
          <span class="notification-date">{{ n.date }}</span>
        </li>
      </ul>
    </div>

    <p class="faro-note">
      <strong>Faro features active on this page:</strong> Web Vitals (LCP, FID, CLS),
      session tracking, user identification via <code>setUser()</code>.
    </p>
  </div>
</template>

<style scoped>
.student-header {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #e2e8f0;
}

.student-name {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1a365d;
}

.student-meta {
  font-size: 0.875rem;
  color: #718096;
  margin-top: 0.15rem;
}

.course-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 0.75rem;
}

.course-item {
  background: #f7fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 0.75rem 1rem;
}

.course-id {
  font-size: 0.75rem;
  font-weight: 700;
  color: #2b6cb0;
  text-transform: uppercase;
}

.course-name {
  font-weight: 600;
  margin: 0.25rem 0;
}

.course-schedule {
  font-size: 0.8rem;
  color: #718096;
}

.notification-list {
  list-style: none;
}

.notification-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 0;
  border-bottom: 1px solid #edf2f7;
}

.notification-item:last-child {
  border-bottom: none;
}

.notification-text {
  flex: 1;
  font-size: 0.9rem;
}

.notification-date {
  font-size: 0.8rem;
  color: #a0aec0;
  white-space: nowrap;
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
