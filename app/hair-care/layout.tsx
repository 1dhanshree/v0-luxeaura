import type React from "react"
import Header from "@/components/header"

export const metadata = {
  title: "Hair Care - LuxeAura",
  description: "Premium hair care products for all hair types",
}

export default function HairCareLayout({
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
