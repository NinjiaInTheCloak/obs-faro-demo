import { createRouter, createWebHistory } from 'vue-router'
import { faro } from '../faro'

import DashboardPage from '../pages/DashboardPage.vue'
import CourseCatalogPage from '../pages/CourseCatalogPage.vue'
import EnrollmentPage from '../pages/EnrollmentPage.vue'
import DiagnosticsPage from '../pages/DiagnosticsPage.vue'
import CrashOnLoadPage from '../pages/CrashOnLoadPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'Dashboard', component: DashboardPage },
    { path: '/courses', name: 'Courses', component: CourseCatalogPage },
    { path: '/enroll', name: 'Enroll', component: EnrollmentPage },
    { path: '/diagnostics', name: 'Diagnostics', component: DiagnosticsPage },
    { path: '/crash', name: 'CrashOnLoad', component: CrashOnLoadPage },
  ],
})

// Track every route change as a Faro navigation event
router.beforeEach((to, from, next) => {
  if (from.name) {
    faro.api.pushEvent('navigation', {
      from: from.path,
      to: to.path,
    })
  }
  next()
})

export default router
