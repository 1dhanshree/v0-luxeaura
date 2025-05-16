import type React from "react"
import Header from "@/components/header"

export const metadata = {
  title: "Makeup - LuxeAura",
  description: "Premium makeup products for every look",
}

export default function MakeupLayout({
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
