"use client"

import { useState } from "react"
import Link from "next/link"
import { ShoppingBag, User, Search, Menu, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useMobile } from "@/hooks/use-mobile"

export default function Header() {
  const isMobile = useMobile()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-gold/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          {isMobile && (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMenu}
              aria-label="Toggle Menu"
              className="text-brand-brown"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          )}
          <Link href="/" className="flex items-center">
            <span className="text-xl font-bold tracking-tight text-brand-brown">LuxeAura</span>
          </Link>
          {!isMobile && (
            <nav className="flex gap-6">
              <Link
                href="/skincare"
                className="text-sm font-medium text-brand-brown hover:text-brand-peachDark transition-colors"
              >
                Skincare
              </Link>
              <Link
                href="/makeup"
                className="text-sm font-medium text-brand-brown hover:text-brand-peachDark transition-colors"
              >
                Makeup
              </Link>
              <Link
                href="/hair-care"
                className="text-sm font-medium text-brand-brown hover:text-brand-peachDark transition-colors"
              >
                Hair Care
              </Link>
              <Link
                href="/body-care"
                className="text-sm font-medium text-brand-brown hover:text-brand-peachDark transition-colors"
              >
                Body Care
              </Link>
              <Link
                href="/new-arrivals"
                className="text-sm font-medium text-brand-brown hover:text-brand-peachDark transition-colors"
              >
                New Arrivals
              </Link>
            </nav>
          )}
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" aria-label="Search" className="text-brand-brown">
            <Search className="h-5 w-5" />
          </Button>
          <Link href="/signup">
            <Button variant="ghost" size="icon" aria-label="Account" className="text-brand-brown">
              <User className="h-5 w-5" />
            </Button>
          </Link>
          <Link href="/cart">
            <Button variant="ghost" size="icon" aria-label="Shopping Bag" className="text-brand-brown">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-peach text-[10px] font-medium text-brand-brown">
                3
              </span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobile && isMenuOpen && (
        <div className="absolute left-0 right-0 top-16 z-50 border-b border-brand-gold/20 bg-background p-4">
          <nav className="flex flex-col space-y-4">
            <Link
              href="/skincare"
              className="text-sm font-medium text-brand-brown hover:text-brand-peachDark"
              onClick={toggleMenu}
            >
              Skincare
            </Link>
            <Link
              href="/makeup"
              className="text-sm font-medium text-brand-brown hover:text-brand-peachDark"
              onClick={toggleMenu}
            >
              Makeup
            </Link>
            <Link
              href="/hair-care"
              className="text-sm font-medium text-brand-brown hover:text-brand-peachDark"
              onClick={toggleMenu}
            >
              Hair Care
            </Link>
            <Link
              href="/body-care"
              className="text-sm font-medium text-brand-brown hover:text-brand-peachDark"
              onClick={toggleMenu}
            >
              Body Care
            </Link>
            <Link
              href="/new-arrivals"
              className="text-sm font-medium text-brand-brown hover:text-brand-peachDark"
              onClick={toggleMenu}
            >
              New Arrivals
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
