<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { faro } from '../faro'

const crashCount = ref(0)

onMounted(() => {
  crashCount.value += 1

  faro.api.pushEvent('page_load', {
    page: 'crash-on-load',
    note: 'About to throw an unhandled exception on mount',
  })

  // setTimeout escapes Vue's internal try/catch around lifecycle hooks so
  // this surfaces as a real unhandled error (window.onerror), the same way
  // an unexpected production crash would — not swallowed by Vue's error boundary.
  setTimeout(() => {
    throw new Error('Unhandled exception on page load — CrashOnLoadPage mounted')
  }, 0)
})
</script>

<template>
  <div>
    <h1 class="page-title">Crash On Load</h1>

    <div class="card">
      <h3 class="card-title">What this page does</h3>
      <p>
        This page throws an <strong>unhandled exception</strong> automatically as soon as it
        mounts — no button click required. It's useful for testing that Faro correlates a
        page load (navigation/pageview) with the error that immediately follows it.
      </p>
      <p style="margin-top: 0.75rem;">
        Reload this page, or navigate away and back, to trigger it again.
      </p>
      <p style="margin-top: 0.75rem;" class="badge badge-warning">
        Mounted {{ crashCount }} time{{ crashCount === 1 ? '' : 's' }} this session
      </p>
    </div>

    <p class="faro-note">
      <strong>Faro features active on this page:</strong> pageload/navigation tracking,
      a custom <code>page_load</code> event via <code>pushEvent()</code>, and an
      auto-captured unhandled error thrown on mount.
    </p>
  </div>
</template>

<style scoped>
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
