import { initializeFaro, getWebInstrumentations } from '@grafana/faro-web-sdk'
import { TracingInstrumentation } from '@grafana/faro-web-tracing'

// ============================================================
// FARO CONFIGURATION
// Set VITE_FARO_URL in .env (local) or in your hosting provider's env vars.
// Step A (Grafana Cloud): https://faro-collector-prod-<region>.grafana.net/collect/<app-key>
// Step B (Self-hosted Alloy): https://faro.obs.education.nsw.gov.au/collect
// ============================================================
const FARO_COLLECTOR_URL =
  import.meta.env.VITE_FARO_URL ||
  'https://faro.obs.education.nsw.gov.au/collect'

export const faro = initializeFaro({
  url: FARO_COLLECTOR_URL,
  dedupe: false,

  app: {
    name: 'Faro Edu App Demo',
    version: '1.0.0',
    environment: 'development',
    namespace: 'faro-edu-app-demo.development',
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
