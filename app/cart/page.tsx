"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, X, ArrowLeft, ShoppingBag } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

// Sample cart data with updated images
const initialCartItems = [
  {
    id: 1,
    name: "Auraglow Serum",
    description: "Brightening formula with vitamin C",
    price: 48.99,
    quantity: 1,
    image: "/images/auraglow_serum.jpeg",
  },
  {
    id: 2,
    name: "Hydrating Rose Mist",
    description: "Refreshes and hydrates throughout the day",
    price: 36.5,
    quantity: 2,
    image: "/images/rose_water_mist.jpeg",
  },
  {
    id: 3,
    name: "Purifying Clay Mask",
    description: "For all skin types",
    price: 24.99,
    quantity: 1,
    image: "/images/purifying_clay_mask.jpeg",
  },
]

export default function CartPage() {
  const [cartItems, setCartItems] = useState(initialCartItems)

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return

    setCartItems(cartItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
  }

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  const calculateSubtotal = (price: number, quantity: number) => {
    return (price * quantity).toFixed(2)
  }

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)
  }

  const calculateTax = () => {
    const subtotal = Number.parseFloat(calculateTotal())
    return (subtotal * 0.08).toFixed(2) // Assuming 8% tax
  }

  const calculateShipping = () => {
    return cartItems.length > 0 ? "5.99" : "0.00"
  }

  const calculateGrandTotal = () => {
    const subtotal = Number.parseFloat(calculateTotal())
    const tax = Number.parseFloat(calculateTax())
    const shipping = Number.parseFloat(calculateShipping())
    return (subtotal + tax + shipping).toFixed(2)
  }

  return (
    <div className="bg-gradient-to-r from-brand-peachLight to-brand-goldLight min-h-screen pb-20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-brand-brown">Your Shopping Bag</h1>
          <Link href="/" className="flex items-center text-brand-peachDark hover:text-brand-brown transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Continue Shopping
          </Link>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center border border-brand-gold/10">
            <div className="flex justify-center mb-4">
              <ShoppingBag className="h-16 w-16 text-brand-peach" />
            </div>
            <h2 className="text-xl font-semibold mb-2 text-brand-brown">Your cart is empty</h2>
            <p className="text-brand-brownLight mb-6">Looks like you haven't added any products to your cart yet.</p>
            <Button className="bg-brand-peach hover:bg-brand-peachDark text-brand-brown border border-brand-gold/20">
              <Link href="/">Start Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md overflow-hidden border border-brand-gold/10">
                <div className="p-6">
                  <div className="hidden md:grid md:grid-cols-6 text-sm font-medium text-brand-brownLight mb-4">
                    <div className="col-span-3">Product</div>
                    <div className="text-center">Quantity</div>
                    <div className="text-center">Price</div>
                    <div className="text-right">Subtotal</div>
                  </div>
                  <Separator className="mb-6 hidden md:block bg-brand-gold/10" />

                  {cartItems.map((item) => (
                    <div key={item.id} className="mb-6">
                      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-center">
                        <div className="md:col-span-3 flex items-center">
                          <div className="relative h-20 w-20 rounded-md overflow-hidden flex-shrink-0">
                            <Image
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="ml-4 flex-grow">
                            <h3 className="text-sm md:text-base font-medium text-brand-brown">{item.name}</h3>
                            <p className="text-sm text-brand-brownLight hidden md:block">{item.description}</p>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-brand-peachDark hover:text-brand-brown text-xs flex items-center mt-1"
                            >
                              <X className="h-3 w-3 mr-1" />
                              Remove
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between md:justify-center">
                          <span className="md:hidden text-brand-brownLight">Quantity:</span>
                          <div className="flex items-center border border-brand-gold/20 rounded-md">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="px-2 py-1 text-brand-brown hover:bg-brand-peachLight"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2 py-1 text-center w-8 text-brand-brown">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="px-2 py-1 text-brand-brown hover:bg-brand-peachLight"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between md:justify-center">
                          <span className="md:hidden text-brand-brownLight">Price:</span>
                          <span className="text-brand-brown">${item.price.toFixed(2)}</span>
                        </div>

                        <div className="flex items-center justify-between md:justify-end">
                          <span className="md:hidden text-brand-brownLight">Subtotal:</span>
                          <span className="font-medium text-brand-brown">
                            ${calculateSubtotal(item.price, item.quantity)}
                          </span>
                        </div>
                      </div>
                      {item !== cartItems[cartItems.length - 1] && <Separator className="my-6 bg-brand-gold/10" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-20 border border-brand-gold/10">
                <h2 className="text-lg font-semibold mb-4 text-brand-brown">Order Summary</h2>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-brand-brownLight">Subtotal</span>
                    <span className="text-brand-brown">${calculateTotal()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-brownLight">Tax</span>
                    <span className="text-brand-brown">${calculateTax()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-brownLight">Shipping</span>
                    <span className="text-brand-brown">${calculateShipping()}</span>
                  </div>
                  <Separator className="bg-brand-gold/10" />
                  <div className="flex justify-between font-semibold text-lg">
                    <span className="text-brand-brown">Total</span>
                    <span className="text-brand-brown">${calculateGrandTotal()}</span>
                  </div>

                  <Button className="w-full bg-brand-peach hover:bg-brand-peachDark text-brand-brown py-3 rounded-md transition-colors mt-6 border border-brand-gold/20">
                    Proceed to Checkout
                  </Button>

                  <div className="mt-4">
                    <h3 className="text-sm font-medium mb-2 text-brand-brown">We Accept</h3>
                    <div className="flex space-x-2">
                      <div className="h-8 w-12 bg-brand-goldLight rounded border border-brand-gold/20"></div>
                      <div className="h-8 w-12 bg-brand-goldLight rounded border border-brand-gold/20"></div>
                      <div className="h-8 w-12 bg-brand-goldLight rounded border border-brand-gold/20"></div>
                      <div className="h-8 w-12 bg-brand-goldLight rounded border border-brand-gold/20"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
