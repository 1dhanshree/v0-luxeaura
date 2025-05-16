import Image from "next/image"
import Link from "next/link"
import { Star } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh">
      {/* Hero Section */}
      <section className="relative w-full bg-gradient-to-r from-brand-peachLight to-brand-goldLight py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_600px] lg:gap-12 xl:grid-cols-[1fr_800px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-brand-brown">
                  Discover Your Natural Beauty
                </h1>
                <p className="max-w-[600px] text-brand-brownLight md:text-xl">
                  Luxurious, cruelty-free cosmetics made with natural ingredients. Enhance your beauty routine with our
                  premium products.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button
                  size="lg"
                  className="bg-brand-peach hover:bg-brand-peachDark text-brand-brown border border-brand-gold/20"
                >
                  Shop Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-brand-gold text-brand-brown hover:bg-brand-goldLight"
                >
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative h-[300px] overflow-hidden rounded-xl sm:h-[400px] lg:h-[500px]">
              <Image
                src="/images/makeup_collection.jpeg"
                alt="Luxury cosmetics collection with gold accents"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl text-brand-brown">Featured Products</h2>
              <p className="max-w-[700px] text-brand-brownLight md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Discover our bestselling products loved by customers worldwide
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="group relative overflow-hidden rounded-lg border border-brand-gold/10 bg-background transition-all hover:shadow-lg hover:shadow-brand-peach/10"
              >
                <Link href={`/products/${product.id}`}>
                  <div className="aspect-square overflow-hidden">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={300}
                      height={300}
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-brand-brown">{product.name}</h3>
                    <div className="flex items-center gap-2 pt-1">
                      <div className="flex items-center">
                        {Array(5)
                          .fill(0)
                          .map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < product.rating ? "fill-brand-gold text-brand-gold" : "fill-gray-200 text-gray-200"
                              }`}
                            />
                          ))}
                      </div>
                      <span className="text-sm text-brand-brownLight">({product.reviews})</span>
                    </div>
                    <div className="flex items-center justify-between pt-3">
                      <div className="font-semibold text-brand-brown">${product.price.toFixed(2)}</div>
                      <Button size="sm" className="bg-brand-peach hover:bg-brand-peachDark text-brand-brown">
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          <div className="flex justify-center">
            <Button size="lg" variant="outline" className="border-brand-gold text-brand-brown hover:bg-brand-goldLight">
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full bg-gradient-to-r from-brand-peachLight to-brand-goldLight py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl text-brand-brown">
                What Our Customers Say
              </h2>
              <p className="max-w-[700px] text-brand-brownLight md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Real experiences from our valued customers
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex flex-col justify-between rounded-lg bg-white p-6 shadow-lg border border-brand-gold/10"
              >
                <div className="space-y-4">
                  <div className="flex items-center">
                    {Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-brand-gold text-brand-gold" />
                      ))}
                  </div>
                  <p className="text-brand-brownLight">{testimonial.comment}</p>
                </div>
                <div className="flex items-center pt-4">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full">
                    <Image
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={40}
                      height={40}
                      className="object-cover"
                    />
                  </div>
                  <div className="ml-4">
                    <p className="font-semibold text-brand-brown">{testimonial.name}</p>
                    <p className="text-sm text-brand-brownLight">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl text-brand-brown">
                Join Our Beauty Community
              </h2>
              <p className="max-w-[700px] text-brand-brownLight md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Subscribe to our newsletter for exclusive offers, beauty tips, and new product announcements
              </p>
            </div>
            <div className="w-full max-w-md space-y-2">
              <form className="flex space-x-2">
                <input
                  className="flex h-10 w-full rounded-md border border-brand-gold/20 bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-peach focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Enter your email"
                  type="email"
                  required
                />
                <Button className="bg-brand-peach hover:bg-brand-peachDark text-brand-brown">Subscribe</Button>
              </form>
              <p className="text-xs text-brand-brownLight">
                By subscribing, you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-brand-gold/20 bg-background py-6 md:py-12">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            <div className="space-y-3">
              <h3 className="text-lg font-medium text-brand-brown">Shop</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/skincare" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                    Skincare
                  </Link>
                </li>
                <li>
                  <Link href="/makeup" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                    Makeup
                  </Link>
                </li>
                <li>
                  <Link href="/hair-care" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                    Hair Care
                  </Link>
                </li>
                <li>
                  <Link href="/body-care" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                    Body Care
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-medium text-brand-brown">About</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                    Ingredients
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                    Sustainability
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                    Press
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-medium text-brand-brown">Help</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                    Shipping
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                    Returns
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-medium text-brand-brown">Connect</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                    Instagram
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                    Facebook
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                    Pinterest
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                    TikTok
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-brand-gold/20 pt-6 md:flex-row">
            <p className="text-sm text-brand-brownLight">© 2025 LuxeAura. All rights reserved.</p>
            <div className="flex gap-4">
              <Link href="#" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                Terms of Service
              </Link>
              <Link href="#" className="text-sm text-brand-brownLight hover:text-brand-peachDark">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Sample product data with updated images
const products = [
  {
    id: 1,
    name: "Auraglow Serum",
    price: 48.99,
    rating: 5,
    reviews: 124,
    image: "/images/auraglow_serum.jpeg",
  },
  {
    id: 2,
    name: "Hydrating Rose Mist",
    price: 36.5,
    rating: 4,
    reviews: 89,
    image: "/images/rose_water_mist.jpeg",
  },
  {
    id: 3,
    name: "Purifying Clay Mask",
    price: 24.99,
    rating: 5,
    reviews: 76,
    image: "/images/purifying_clay_mask.jpeg",
  },
  {
    id: 4,
    name: "Satin Finish Lipstick",
    price: 22.5,
    rating: 4,
    reviews: 112,
    image: "/images/pink_lipstick.jpeg",
  },
]

// Sample testimonial data with updated images
const testimonials = [
  {
    name: "Emma Johnson",
    location: "New York, NY",
    comment:
      "I've been using the Auraglow Serum for a month now and my skin has never looked better! The glow is real and my friends keep asking what I'm doing differently.",
    avatar: "/images/woman_radiant_skin.jpeg",
  },
  {
    name: "Sophia Martinez",
    location: "Los Angeles, CA",
    comment:
      "The Hydrating Rose Mist saved my dry skin during winter. It's lightweight but incredibly nourishing. Will definitely repurchase!",
    avatar: "/images/woman_radiant_skin.jpeg",
  },
  {
    name: "Olivia Chen",
    location: "Chicago, IL",
    comment:
      "I'm obsessed with the Satin Finish Lipstick! It doesn't dry out my lips and stays on all day without smudging. My lips look amazing.",
    avatar: "/images/woman_radiant_skin.jpeg",
  },
]
