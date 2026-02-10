import type { Student, Notification } from '../types'

export const currentStudent: Student = {
  id: 'STU-2024-0847',
  name: 'Alex Johnson',
  email: 'alex.johnson@edu.gov.au',
  department: 'Computer Science',
  enrolledCourses: ['CS101', 'CS205', 'MATH301'],
  avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=AJ',
}

export const notifications: Notification[] = [
  {
    id: 'n1',
    message: 'Assignment 3 for CS205 is due on Friday',
    type: 'warning',
    date: '2026-02-12',
  },
  {
    id: 'n2',
    message: 'You have been enrolled in MATH301 successfully',
    type: 'success',
    date: '2026-02-09',
  },
  {
    id: 'n3',
    message: 'Campus maintenance scheduled for Saturday',
    type: 'info',
    date: '2026-02-08',
  },
]
