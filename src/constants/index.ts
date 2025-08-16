// Application constants

export const APP_NAME = "My Vibe App"
export const APP_DESCRIPTION = "A modern full-stack web application"

// Navigation routes
export const ROUTES = {
  HOME: "/",
  SIGNIN: "/auth/signin",
  SIGNUP: "/auth/signup",
  DASHBOARD: "/dashboard",
  PROFILE: "/profile",
} as const

// API endpoints
export const API_ENDPOINTS = {
  AUTH: "/api/auth",
  USERS: "/api/users",
  POSTS: "/api/posts",
} as const

// Validation constants
export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 8,
  MAX_POST_TITLE_LENGTH: 100,
  MAX_POST_CONTENT_LENGTH: 5000,
} as const
