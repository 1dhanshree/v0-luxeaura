import { Filter, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import ProductCard from "@/components/product-card"
import type { Product } from "@/types/product"

interface CategoryLayoutProps {
  title: string
  description: string
  bannerImage: string
  products: Product[]
}

export default function CategoryLayout({ title, description, bannerImage, products }: CategoryLayoutProps) {
  return (
    <div className="min-h-screen">
      {/* Category Banner */}
      <div
        className="relative w-full h-[300px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${bannerImage})` }}
      >
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h1>
          <p className="text-white text-lg max-w-2xl mx-auto">{description}</p>
        </div>
      </div>

      {/* Filters and Products */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          {/* Filters Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-6 border border-brand-gold/10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-medium text-brand-brown">Filters</h2>
                <Filter className="h-5 w-5 text-brand-brownLight" />
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="text-sm font-medium mb-3 flex justify-between items-center text-brand-brown">
                  Price Range
                  <ChevronDown className="h-4 w-4" />
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input type="checkbox" id="price-1" className="mr-2 accent-brand-peach" />
                    <label htmlFor="price-1" className="text-sm text-brand-brownLight">
                      Under $25
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" id="price-2" className="mr-2 accent-brand-peach" />
                    <label htmlFor="price-2" className="text-sm text-brand-brownLight">
                      $25 - $50
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" id="price-3" className="mr-2 accent-brand-peach" />
                    <label htmlFor="price-3" className="text-sm text-brand-brownLight">
                      $50 - $100
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" id="price-4" className="mr-2 accent-brand-peach" />
                    <label htmlFor="price-4" className="text-sm text-brand-brownLight">
                      $100+
                    </label>
                  </div>
                </div>
              </div>

              <Separator className="my-4 bg-brand-gold/10" />

              {/* Skin Type / Product Type */}
              <div className="mb-6">
                <h3 className="text-sm font-medium mb-3 flex justify-between items-center text-brand-brown">
                  Product Type
                  <ChevronDown className="h-4 w-4" />
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input type="checkbox" id="type-1" className="mr-2 accent-brand-peach" />
                    <label htmlFor="type-1" className="text-sm text-brand-brownLight">
                      Bestsellers
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" id="type-2" className="mr-2 accent-brand-peach" />
                    <label htmlFor="type-2" className="text-sm text-brand-brownLight">
                      New Arrivals
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" id="type-3" className="mr-2 accent-brand-peach" />
                    <label htmlFor="type-3" className="text-sm text-brand-brownLight">
                      Limited Edition
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" id="type-4" className="mr-2 accent-brand-peach" />
                    <label htmlFor="type-4" className="text-sm text-brand-brownLight">
                      Gift Sets
                    </label>
                  </div>
                </div>
              </div>

              <Separator className="my-4 bg-brand-gold/10" />

              {/* Concern */}
              <div className="mb-6">
                <h3 className="text-sm font-medium mb-3 flex justify-between items-center text-brand-brown">
                  Concern
                  <ChevronDown className="h-4 w-4" />
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input type="checkbox" id="concern-1" className="mr-2 accent-brand-peach" />
                    <label htmlFor="concern-1" className="text-sm text-brand-brownLight">
                      Anti-Aging
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" id="concern-2" className="mr-2 accent-brand-peach" />
                    <label htmlFor="concern-2" className="text-sm text-brand-brownLight">
                      Hydration
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" id="concern-3" className="mr-2 accent-brand-peach" />
                    <label htmlFor="concern-3" className="text-sm text-brand-brownLight">
                      Brightening
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" id="concern-4" className="mr-2 accent-brand-peach" />
                    <label htmlFor="concern-4" className="text-sm text-brand-brownLight">
                      Acne-Prone
                    </label>
                  </div>
                </div>
              </div>

              <Button className="w-full bg-brand-peach hover:bg-brand-peachDark text-brand-brown border border-brand-gold/20">
                Apply Filters
              </Button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <p className="text-brand-brownLight">{products.length} products</p>
              <div className="flex items-center">
                <span className="text-sm text-brand-brownLight mr-2">Sort by:</span>
                <select className="text-sm border border-brand-gold/20 rounded-md p-2 text-brand-brown">
                  <option>Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest</option>
                  <option>Best Selling</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex justify-center">
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  className="w-10 h-10 p-0 flex items-center justify-center border-brand-gold/20 text-brand-brown"
                >
                  1
                </Button>
                <Button
                  variant="outline"
                  className="w-10 h-10 p-0 flex items-center justify-center border-brand-gold/20 text-brand-brown"
                >
                  2
                </Button>
                <Button
                  variant="outline"
                  className="w-10 h-10 p-0 flex items-center justify-center border-brand-gold/20 text-brand-brown"
                >
                  3
                </Button>
                <Button
                  variant="outline"
                  className="w-10 h-10 p-0 flex items-center justify-center border-brand-gold/20 text-brand-brown"
                >
                  ...
                </Button>
                <Button
                  variant="outline"
                  className="w-10 h-10 p-0 flex items-center justify-center border-brand-gold/20 text-brand-brown"
                >
                  8
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
