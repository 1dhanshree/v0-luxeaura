import type React from "react"
import Header from "@/components/header"

export const metadata = {
  title: "Shopping Cart - LuxeAura",
  description: "Review and checkout your selected cosmetic products",
}

export default function CartLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Header />
      <main>{children}</main>
    </>
  )
}
