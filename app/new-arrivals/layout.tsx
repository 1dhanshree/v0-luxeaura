import type React from "react"
import Header from "@/components/header"

export const metadata = {
  title: "New Arrivals - LuxeAura",
  description: "Discover our latest cosmetic products and innovations",
}

export default function NewArrivalsLayout({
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
