import CategoryLayout from "@/components/category-layout"

// Sample new arrivals products data
const newArrivalsProducts = [
  {
    id: 501,
    name: "Peptide Eye Cream",
    description: "Advanced formula with peptides and caffeine",
    price: 54.99,
    rating: 5,
    reviews: 28,
    image: "/placeholder.svg?height=300&width=300",
    category: "skincare",
    tags: ["eye cream", "peptides", "anti-aging"],
    isNew: true,
  },
  {
    id: 502,
    name: "Liquid Blush",
    description: "Buildable color for a natural flush",
    price: 32.5,
    rating: 4,
    reviews: 16,
    image: "/placeholder.svg?height=300&width=300",
    category: "makeup",
    tags: ["blush", "liquid", "cheeks"],
    isNew: true,
  },
  {
    id: 503,
    name: "Overnight Hair Mask",
    description: "Intensive repair while you sleep",
    price: 38.99,
    rating: 5,
    reviews: 12,
    image: "/placeholder.svg?height=300&width=300",
    category: "hair care",
    tags: ["mask", "overnight", "repair"],
    isNew: true,
  },
  {
    id: 504,
    name: "Illuminating Body Oil",
    description: "Subtle shimmer for a radiant glow",
    price: 46.5,
    rating: 4,
    reviews: 8,
    image: "/placeholder.svg?height=300&width=300",
    category: "body care",
    tags: ["oil", "illuminating", "glow"],
    isNew: true,
  },
  {
    id: 505,
    name: "Probiotic Serum",
    description: "Balances skin microbiome for healthier skin",
    price: 62.99,
    rating: 4,
    reviews: 14,
    image: "/placeholder.svg?height=300&width=300",
    category: "skincare",
    tags: ["serum", "probiotic", "balancing"],
    isNew: true,
  },
  {
    id: 506,
    name: "Tinted Lip Oil",
    description: "Sheer color with nourishing benefits",
    price: 24.5,
    rating: 5,
    reviews: 22,
    image: "/placeholder.svg?height=300&width=300",
    category: "makeup",
    tags: ["lip", "oil", "tinted"],
    isNew: true,
  },
  {
    id: 507,
    name: "Scalp Exfoliating Scrub",
    description: "Removes buildup for a healthier scalp",
    price: 34.99,
    rating: 4,
    reviews: 18,
    image: "/placeholder.svg?height=300&width=300",
    category: "hair care",
    tags: ["scalp", "exfoliating", "scrub"],
    isNew: true,
  },
  {
    id: 508,
    name: "Firming Neck Cream",
    description: "Targets sagging and fine lines on the neck",
    price: 58.5,
    rating: 5,
    reviews: 10,
    image: "/placeholder.svg?height=300&width=300",
    category: "skincare",
    tags: ["neck", "firming", "anti-aging"],
    isNew: true,
  },
  {
    id: 509,
    name: "Biodegradable Body Scrub",
    description: "Eco-friendly exfoliation with natural ingredients",
    price: 36.99,
    rating: 4,
    reviews: 6,
    image: "/placeholder.svg?height=300&width=300",
    category: "body care",
    tags: ["scrub", "biodegradable", "eco-friendly"],
    isNew: true,
  },
]

export default function NewArrivalsPage() {
  return (
    <CategoryLayout
      title="New Arrivals"
      description="Discover our latest products and innovations"
      bannerImage="/placeholder.svg?height=800&width=1600"
      products={newArrivalsProducts}
    />
  )
}
