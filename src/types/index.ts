export interface Student {
  id: string
  name: string
  email: string
  department: string
  enrolledCourses: string[]
  avatarUrl: string
}

export interface Course {
  id: string
  title: string
  department: string
  instructor: string
  description: string
  schedule: string
  capacity: number
  enrolled: number
}

export interface Notification {
  id: string
  message: string
  type: 'info' | 'warning' | 'success'
  date: string
}
