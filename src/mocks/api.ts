import { courses } from './courses'
import type { Course } from '../types'

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** Simulates a course search API call with network delay */
export async function searchCourses(query: string): Promise<Course[]> {
  await delay(300 + Math.random() * 700)

  if (!query.trim()) return courses

  const q = query.toLowerCase()
  return courses.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      c.department.toLowerCase().includes(q) ||
      c.instructor.toLowerCase().includes(q)
  )
}

/** Simulates an enrollment API call that randomly fails ~30% of the time */
export async function submitEnrollment(
  _courseId: string,
  _studentData: Record<string, string>
): Promise<{ success: boolean; message: string }> {
  await delay(500 + Math.random() * 1500)

  if (Math.random() < 0.3) {
    throw new Error('Enrollment service unavailable. Please try again later.')
  }

  return {
    success: true,
    message: 'Enrollment submitted successfully. You will receive a confirmation email.',
  }
}

/** Simulates a slow data fetch for the diagnostics page */
export async function fetchSlowReport(): Promise<{ rows: number; duration: number }> {
  const duration = 2000 + Math.random() * 3000
  await delay(duration)
  return { rows: Math.floor(Math.random() * 10000), duration: Math.round(duration) }
}
