import { APP_NAME } from "@/constants"

export function Footer() {
  return (
    <footer className="mt-auto border-t">
      <div className="text-muted-foreground container mx-auto px-4 py-6 text-center text-sm">
        <p>
          &copy; 2024 {APP_NAME}. Built with Next.js, shadcn/ui, and Prisma.
        </p>
      </div>
    </footer>
  )
}
