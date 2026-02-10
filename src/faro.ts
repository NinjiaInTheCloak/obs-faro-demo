import { initializeFaro, getWebInstrumentations } from '@grafana/faro-web-sdk'
import { TracingInstrumentation } from '@grafana/faro-web-tracing'

// ============================================================
// FARO CONFIGURATION
// Set VITE_FARO_URL in .env (local) or in your hosting provider's env vars.
// Format: https://faro-collector-prod-<region>.grafana.net/collect/<app-key>
// ============================================================
const FARO_COLLECTOR_URL =
  import.meta.env.VITE_FARO_URL ||
  'https://faro-collector-prod-au-southeast-0.grafana.net/collect/9ec919111f87536316636b0b4a8001e7'

export const faro = initializeFaro({
  url: FARO_COLLECTOR_URL,

  app: {
    name: 'Faro Edu App Demo',
    version: '1.0.0',
    environment: 'development',
  },

  instrumentations: [
    // OOB instrumentations: errors, web vitals, console capture, session tracking
    ...getWebInstrumentations(),

    // OpenTelemetry-based tracing: auto-instruments fetch/XHR, document load, user interactions
    new TracingInstrumentation(),
  ],

  sessionTracking: {
    enabled: true,
    persistent: true,
  },
})
