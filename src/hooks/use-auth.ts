"use client"

import { useSession, signIn, signOut } from "next-auth/react"
import { LoginCredentials } from "@/types"

export function useAuth() {
  const { data: session, status } = useSession()

  const login = async (credentials: LoginCredentials) => {
    return await signIn("credentials", {
      email: credentials.email,
      password: credentials.password,
      redirect: false,
    })
  }

  const logout = async () => {
    await signOut({ callbackUrl: "/" })
  }

  return {
    user: session?.user,
    isLoading: status === "loading",
    isAuthenticated: status === "authenticated",
    login,
    logout,
  }
}
