import type React from "react"
import Header from "@/components/header"

export const metadata = {
  title: "Skincare - LuxeAura",
  description: "Premium skincare products for all skin types",
}

export default function SkincareLayout({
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
