import CategoryLayout from "@/components/category-layout"

// Sample hair care products data
const hairCareProducts = [
  {
    id: 301,
    name: "Hydrating Shampoo",
    description: "Gentle cleansing for all hair types",
    price: 28.99,
    rating: 5,
    reviews: 132,
    image: "/placeholder.svg?height=300&width=300",
    category: "hair care",
    tags: ["shampoo", "hydrating", "cleansing"],
    isBestseller: true,
  },
  {
    id: 302,
    name: "Nourishing Conditioner",
    description: "Deep conditioning for soft, manageable hair",
    price: 30.5,
    rating: 4,
    reviews: 98,
    image: "/placeholder.svg?height=300&width=300",
    category: "hair care",
    tags: ["conditioner", "nourishing", "softening"],
  },
  {
    id: 303,
    name: "Repair Hair Mask",
    description: "Intensive treatment for damaged hair",
    price: 36.99,
    rating: 5,
    reviews: 84,
    image: "/placeholder.svg?height=300&width=300",
    category: "hair care",
    tags: ["mask", "repair", "treatment"],
  },
  {
    id: 304,
    name: "Volumizing Mousse",
    description: "Adds body and fullness to fine hair",
    price: 24.5,
    rating: 4,
    reviews: 76,
    image: "/placeholder.svg?height=300&width=300",
    category: "hair care",
    tags: ["styling", "volume", "mousse"],
  },
  {
    id: 305,
    name: "Smoothing Serum",
    description: "Eliminates frizz and adds shine",
    price: 32.99,
    rating: 4,
    reviews: 68,
    image: "/placeholder.svg?height=300&width=300",
    category: "hair care",
    tags: ["serum", "smoothing", "anti-frizz"],
  },
  {
    id: 306,
    name: "Scalp Treatment",
    description: "Soothes and balances the scalp",
    price: 38.5,
    rating: 5,
    reviews: 57,
    image: "/placeholder.svg?height=300&width=300",
    category: "hair care",
    tags: ["scalp", "treatment", "soothing"],
  },
  {
    id: 307,
    name: "Heat Protectant Spray",
    description: "Shields hair from heat styling damage",
    price: 26.99,
    rating: 4,
    reviews: 93,
    image: "/placeholder.svg?height=300&width=300",
    category: "hair care",
    tags: ["heat protection", "spray", "styling"],
  },
  {
    id: 308,
    name: "Curl Defining Cream",
    description: "Enhances natural curls without stiffness",
    price: 28.5,
    rating: 5,
    reviews: 104,
    image: "/placeholder.svg?height=300&width=300",
    category: "hair care",
    tags: ["curls", "defining", "cream"],
    isBestseller: true,
  },
  {
    id: 309,
    name: "Color Protection Shampoo",
    description: "Preserves color vibrancy and prevents fading",
    price: 32.99,
    rating: 4,
    reviews: 72,
    image: "/placeholder.svg?height=300&width=300",
    category: "hair care",
    tags: ["color protection", "shampoo", "preserving"],
  },
]

export default function HairCarePage() {
  return (
    <CategoryLayout
      title="Hair Care"
      description="Nourish and style your hair with our premium products"
      bannerImage="/placeholder.svg?height=800&width=1600"
      products={hairCareProducts}
    />
  )
}
