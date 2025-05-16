import Image from "next/image"
import Link from "next/link"
import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Product } from "@/types/product"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-lg border border-brand-gold/10 bg-background transition-all hover:shadow-lg hover:shadow-brand-peach/10">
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
          <p className="text-sm text-brand-brownLight mt-1">{product.description}</p>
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
  )
}
