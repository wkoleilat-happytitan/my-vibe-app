"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"
import { APP_NAME, ROUTES } from "@/constants"

export function Header() {
  const { user, isAuthenticated, logout } = useAuth()

  return (
    <header className="border-b">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <Link href={ROUTES.HOME} className="text-xl font-bold">
          {APP_NAME}
        </Link>

        <nav className="flex items-center space-x-4">
          {isAuthenticated ? (
            <>
              <span className="text-muted-foreground text-sm">
                Welcome, {user?.name || user?.email}
              </span>
              <Button variant="outline" onClick={logout}>
                Sign Out
              </Button>
            </>
          ) : (
            <Link href={ROUTES.SIGNIN}>
              <Button>Sign In</Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
