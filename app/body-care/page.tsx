import CategoryLayout from "@/components/category-layout"

// Sample body care products data
const bodyCareProducts = [
  {
    id: 401,
    name: "Hydrating Body Lotion",
    description: "24-hour moisture for soft, smooth skin",
    price: 32.99,
    rating: 5,
    reviews: 142,
    image: "/placeholder.svg?height=300&width=300",
    category: "body care",
    tags: ["lotion", "hydrating", "moisturizer"],
    isBestseller: true,
  },
  {
    id: 402,
    name: "Exfoliating Body Scrub",
    description: "Smooths and refines skin texture",
    price: 28.5,
    rating: 4,
    reviews: 96,
    image: "/placeholder.svg?height=300&width=300",
    category: "body care",
    tags: ["scrub", "exfoliating", "smoothing"],
  },
  {
    id: 403,
    name: "Luxurious Body Wash",
    description: "Gentle cleansing with nourishing ingredients",
    price: 24.99,
    rating: 5,
    reviews: 88,
    image: "/placeholder.svg?height=300&width=300",
    category: "body care",
    tags: ["body wash", "cleansing", "nourishing"],
  },
  {
    id: 404,
    name: "Hand Cream",
    description: "Intensive repair for dry, cracked hands",
    price: 18.5,
    rating: 4,
    reviews: 112,
    image: "/placeholder.svg?height=300&width=300",
    category: "body care",
    tags: ["hand cream", "repair", "moisturizing"],
  },
  {
    id: 405,
    name: "Body Oil",
    description: "Lightweight, fast-absorbing nourishment",
    price: 36.99,
    rating: 4,
    reviews: 74,
    image: "/placeholder.svg?height=300&width=300",
    category: "body care",
    tags: ["oil", "nourishing", "hydrating"],
  },
  {
    id: 406,
    name: "Foot Treatment",
    description: "Softens and smooths rough, callused feet",
    price: 22.5,
    rating: 5,
    reviews: 63,
    image: "/placeholder.svg?height=300&width=300",
    category: "body care",
    tags: ["foot", "treatment", "softening"],
  },
  {
    id: 407,
    name: "Body Butter",
    description: "Rich, creamy formula for extra dry skin",
    price: 34.99,
    rating: 4,
    reviews: 92,
    image: "/placeholder.svg?height=300&width=300",
    category: "body care",
    tags: ["butter", "rich", "dry skin"],
  },
  {
    id: 408,
    name: "Firming Body Cream",
    description: "Improves skin elasticity and firmness",
    price: 42.5,
    rating: 5,
    reviews: 78,
    image: "/placeholder.svg?height=300&width=300",
    category: "body care",
    tags: ["firming", "cream", "elasticity"],
    isBestseller: true,
  },
  {
    id: 409,
    name: "Relaxing Bath Salts",
    description: "Soothes muscles and calms the mind",
    price: 26.99,
    rating: 4,
    reviews: 67,
    image: "/placeholder.svg?height=300&width=300",
    category: "body care",
    tags: ["bath", "salts", "relaxing"],
  },
]

export default function BodyCarePage() {
  return (
    <CategoryLayout
      title="Body Care"
      description="Pamper your body with our luxurious body care collection"
      bannerImage="/placeholder.svg?height=800&width=1600"
      products={bodyCareProducts}
    />
  )
}
