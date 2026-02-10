<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { faro } from '../faro'
import { courses } from '../mocks/courses'
import { submitEnrollment } from '../mocks/api'

const form = ref({
  studentName: '',
  email: '',
  courseId: '',
  comments: '',
})

const errors = ref<Record<string, string>>({})
const submitting = ref(false)
const result = ref<{ success: boolean; message: string } | null>(null)
let formStartTime = 0

// Record when the user starts filling the form so we can measure completion time
onMounted(() => {
  formStartTime = performance.now()
})

function validate(): boolean {
  errors.value = {}

  if (!form.value.studentName.trim()) {
    errors.value.studentName = 'Student name is required'
  }
  if (!form.value.email.trim()) {
    errors.value.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = 'Invalid email format'
  }
  if (!form.value.courseId) {
    errors.value.courseId = 'Please select a course'
  }

  const hasErrors = Object.keys(errors.value).length > 0

  if (hasErrors) {
    // Report validation errors to Faro so they show up in error tracking
    const validationError = new Error(
      `Form validation failed: ${Object.values(errors.value).join(', ')}`
    )
    validationError.name = 'ValidationError'
    faro.api.pushError(validationError, {
      type: 'validation',
    })

    // Also demonstrate console capture — Faro's console instrumentation picks this up
    console.error('[Enrollment] Validation failed:', errors.value)
  }

  return !hasErrors
}

async function handleSubmit() {
  result.value = null

  if (!validate()) return

  submitting.value = true

  // Measure how long the user took to fill out the form
  const formDuration = Math.round(performance.now() - formStartTime)
  faro.api.pushMeasurement({
    type: 'form_completion',
    values: {
      duration_ms: formDuration,
      fields_filled: Object.values(form.value).filter((v) => v.trim()).length,
    },
  })

  try {
    const response = await submitEnrollment(form.value.courseId, {
      name: form.value.studentName,
      email: form.value.email,
      comments: form.value.comments,
    })
    result.value = response
  } catch (err) {
    // This error is auto-captured by Faro (unhandled in the promise chain above),
    // but we also manually push it to demonstrate pushError()
    const error = err instanceof Error ? err : new Error(String(err))
    faro.api.pushError(error, { type: 'enrollment_api' })
    result.value = { success: false, message: error.message }
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div>
    <h1 class="page-title">Course Enrollment</h1>

    <div class="card">
      <form @submit.prevent="handleSubmit" novalidate>
        <!-- Student Name -->
        <div class="field">
          <label class="label">Student Name</label>
          <input v-model="form.studentName" class="input" placeholder="Full name" />
          <p v-if="errors.studentName" class="field-error">{{ errors.studentName }}</p>
        </div>

        <!-- Email -->
        <div class="field">
          <label class="label">Email</label>
          <input v-model="form.email" class="input" type="email" placeholder="you@example.com" />
          <p v-if="errors.email" class="field-error">{{ errors.email }}</p>
        </div>

        <!-- Course Selection -->
        <div class="field">
          <label class="label">Course</label>
          <select v-model="form.courseId" class="input">
            <option value="">Select a course...</option>
            <option v-for="c in courses" :key="c.id" :value="c.id">
              {{ c.id }} — {{ c.title }}
            </option>
          </select>
          <p v-if="errors.courseId" class="field-error">{{ errors.courseId }}</p>
        </div>

        <!-- Comments -->
        <div class="field">
          <label class="label">Comments (optional)</label>
          <textarea v-model="form.comments" class="input textarea" rows="3" placeholder="Any additional notes..."></textarea>
        </div>

        <button class="btn btn-primary" type="submit" :disabled="submitting">
          {{ submitting ? 'Submitting...' : 'Submit Enrollment' }}
        </button>
      </form>

      <!-- Result Message -->
      <div v-if="result" :class="['result-msg', result.success ? 'result-success' : 'result-error']">
        {{ result.message }}
      </div>
    </div>

    <p class="faro-note">
      <strong>Faro features active on this page:</strong> Error tracking via
      <code>pushError()</code> (validation + API errors), console capture
      (<code>console.error</code>), custom measurements via
      <code>pushMeasurement()</code> (form completion time), user interaction tracking.
      <br /><em>Tip: Submit with empty fields to trigger validation errors. The API randomly fails ~30% of the time.</em>
    </p>
  </div>
</template>

<style scoped>
.field {
  margin-bottom: 1rem;
}

.label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: #4a5568;
  margin-bottom: 0.3rem;
}

.textarea {
  resize: vertical;
}

.field-error {
  color: #c53030;
  font-size: 0.8rem;
  margin-top: 0.25rem;
}

.result-msg {
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  font-size: 0.9rem;
}

.result-success {
  background: #f0fff4;
  color: #276749;
  border: 1px solid #c6f6d5;
}

.result-error {
  background: #fff5f5;
  color: #9b2c2c;
  border: 1px solid #fed7d7;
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
