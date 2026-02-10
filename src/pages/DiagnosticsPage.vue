<script setup lang="ts">
import { ref } from 'vue'
import { trace, SpanStatusCode } from '@opentelemetry/api'
import { LogLevel } from '@grafana/faro-web-sdk'
import { faro } from '../faro'
import { fetchSlowReport } from '../mocks/api'

interface LogEntry {
  time: string
  action: string
  detail: string
}

const log = ref<LogEntry[]>([])

function addLog(action: string, detail: string) {
  log.value.unshift({
    time: new Date().toLocaleTimeString(),
    action,
    detail,
  })
}

// --- Custom Span ---
function handleCreateSpan() {
  const tracer = trace.getTracer('edu-portal')
  const span = tracer.startSpan('custom_diagnostic_check', {
    attributes: {
      'diagnostic.type': 'manual',
      'diagnostic.trigger': 'button_click',
    },
  })

  // Simulate some work
  setTimeout(() => {
    span.setAttributes({ 'diagnostic.result': 'healthy' })
    span.setStatus({ code: SpanStatusCode.OK })
    span.end()
    addLog('Custom Span', 'Created and ended span "custom_diagnostic_check" (200ms)')
  }, 200)
}

// --- Manual Logs at Different Levels ---
function handlePushLogs() {
  faro.api.pushLog(['Dashboard health check passed', { component: 'diagnostics' }], {
    level: LogLevel.INFO,
  })
  faro.api.pushLog(['Cache hit ratio: 87%'], { level: LogLevel.DEBUG })
  faro.api.pushLog(['Memory usage approaching threshold'], { level: LogLevel.WARN })
  addLog('Manual Logs', 'Pushed 3 logs (info, debug, warn) via pushLog()')
}

// --- Trigger Unhandled Error ---
function handleUnhandledError() {
  addLog('Unhandled Error', 'Throwing uncaught error — Faro auto-captures this')
  // Wrap in setTimeout so it becomes a truly unhandled error (not caught by Vue)
  setTimeout(() => {
    throw new Error('Intentional unhandled error from Diagnostics page')
  }, 0)
}

// --- Simulate Slow Operation with Tracing ---
const slowLoading = ref(false)
async function handleSlowOperation() {
  slowLoading.value = true
  const tracer = trace.getTracer('edu-portal')
  const span = tracer.startSpan('slow_report_generation')

  addLog('Slow Operation', 'Started span "slow_report_generation" — fetching report...')

  try {
    const result = await fetchSlowReport()
    span.setAttributes({
      'report.rows': result.rows,
      'report.duration_ms': result.duration,
    })
    span.setStatus({ code: SpanStatusCode.OK })
    addLog('Slow Operation', `Completed: ${result.rows} rows in ${result.duration}ms`)
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err))
    span.recordException(error)
    span.setStatus({ code: SpanStatusCode.ERROR, message: error.message })
    addLog('Slow Operation', `Failed: ${error.message}`)
  } finally {
    span.end()
    slowLoading.value = false
  }
}

// --- Push Custom Event ---
function handleCustomEvent() {
  faro.api.pushEvent('diagnostic_action', {
    action: 'custom_event_test',
    timestamp: String(Date.now()),
  })
  addLog('Custom Event', 'Pushed event "diagnostic_action" via pushEvent()')
}
</script>

<template>
  <div>
    <h1 class="page-title">Diagnostics &amp; Tracing</h1>

    <!-- Action Buttons -->
    <div class="card">
      <h3 class="card-title">Trigger Faro Features</h3>
      <div class="button-grid">
        <button class="btn btn-primary" @click="handleCreateSpan">
          Create Custom Span
        </button>
        <button class="btn btn-primary" @click="handlePushLogs">
          Push Manual Logs
        </button>
        <button class="btn btn-danger" @click="handleUnhandledError">
          Trigger Unhandled Error
        </button>
        <button class="btn btn-secondary" @click="handleSlowOperation" :disabled="slowLoading">
          {{ slowLoading ? 'Running...' : 'Simulate Slow Operation' }}
        </button>
        <button class="btn btn-secondary" @click="handleCustomEvent">
          Push Custom Event
        </button>
      </div>
    </div>

    <!-- Activity Log -->
    <div class="card">
      <h3 class="card-title">Activity Log</h3>
      <div v-if="log.length === 0" class="empty-log">
        Click the buttons above to see activity here.
      </div>
      <div v-else class="log-list">
        <div v-for="(entry, i) in log" :key="i" class="log-entry">
          <span class="log-time">{{ entry.time }}</span>
          <span class="log-action">{{ entry.action }}</span>
          <span class="log-detail">{{ entry.detail }}</span>
        </div>
      </div>
    </div>

    <p class="faro-note">
      <strong>Faro features active on this page:</strong> OpenTelemetry custom spans
      via <code>trace.getTracer()</code>, manual logs via <code>pushLog()</code>,
      auto-captured unhandled errors, custom events, slow operation tracing.
    </p>
  </div>
</template>

<style scoped>
.button-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.empty-log {
  color: #a0aec0;
  font-size: 0.9rem;
  font-style: italic;
}

.log-list {
  max-height: 400px;
  overflow-y: auto;
}

.log-entry {
  display: flex;
  gap: 0.75rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid #edf2f7;
  font-size: 0.85rem;
}

.log-entry:last-child {
  border-bottom: none;
}

.log-time {
  color: #a0aec0;
  white-space: nowrap;
  font-family: monospace;
  font-size: 0.8rem;
}

.log-action {
  font-weight: 600;
  color: #2b6cb0;
  white-space: nowrap;
}

.log-detail {
  color: #4a5568;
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
