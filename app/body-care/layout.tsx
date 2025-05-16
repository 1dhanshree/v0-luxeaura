import type React from "react"
import Header from "@/components/header"

export const metadata = {
  title: "Body Care - LuxeAura",
  description: "Premium body care products for luxurious self-care",
}

export default function BodyCareLayout({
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
