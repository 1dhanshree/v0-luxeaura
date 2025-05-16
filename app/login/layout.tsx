import type React from "react"

export const metadata = {
  title: "Sign In - LuxeAura",
  description: "Sign in to your LuxeAura account",
}

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
