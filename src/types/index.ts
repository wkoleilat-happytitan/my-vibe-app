// Common types used across the application

export interface User {
  id: string
  email: string
  name?: string
  image?: string
}

export interface Post {
  id: string
  title: string
  content?: string
  published: boolean
  authorId: string
  author: User
  createdAt: Date
  updatedAt: Date
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}

// Form types
export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData extends LoginCredentials {
  name: string
}
