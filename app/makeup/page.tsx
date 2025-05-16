import CategoryLayout from "@/components/category-layout"

// Sample makeup products data with updated images
const makeupProducts = [
  {
    id: 201,
    name: "Luminous Foundation",
    description: "Medium coverage with a natural finish",
    price: 42.99,
    rating: 5,
    reviews: 148,
    image: "/images/foundation_bottle.jpeg",
    category: "makeup",
    tags: ["foundation", "face", "medium coverage"],
    isBestseller: true,
  },
  {
    id: 202,
    name: "Satin Finish Lipstick",
    description: "Creamy formula with long-lasting color",
    price: 24.5,
    rating: 4,
    reviews: 112,
    image: "/images/pink_lipstick.jpeg",
    category: "makeup",
    tags: ["lipstick", "lips", "satin"],
  },
  {
    id: 203,
    name: "Matte Lipstick",
    description: "Long-lasting color with a velvety finish",
    price: 22.99,
    rating: 5,
    reviews: 96,
    image: "/images/matte_lipstick_lips.jpeg",
    category: "makeup",
    tags: ["lipstick", "lips", "matte"],
  },
  {
    id: 204,
    name: "Highlighter Palette",
    description: "Four shimmering shades for a radiant glow",
    price: 38.99,
    rating: 4,
    reviews: 67,
    image: "/images/highlighter_palette.jpeg",
    category: "makeup",
    tags: ["highlighter", "face", "glow"],
  },
  {
    id: 205,
    name: "Brow Defining Pencil",
    description: "Precise application for natural-looking brows",
    price: 18.99,
    rating: 4,
    reviews: 74,
    image: "/images/makeup_collection.jpeg",
    category: "makeup",
    tags: ["brow", "pencil", "defining"],
  },
  {
    id: 206,
    name: "Cream Blush",
    description: "Buildable color for a natural flush",
    price: 26.5,
    rating: 5,
    reviews: 63,
    image: "/images/makeup_collection.jpeg",
    category: "makeup",
    tags: ["blush", "cheeks", "cream"],
  },
  {
    id: 207,
    name: "Setting Powder",
    description: "Translucent powder for a flawless finish",
    price: 32.99,
    rating: 4,
    reviews: 92,
    image: "/images/foundation_bottle.jpeg",
    category: "makeup",
    tags: ["powder", "setting", "face"],
  },
  {
    id: 208,
    name: "Liquid Eyeliner",
    description: "Waterproof formula for precise lines",
    price: 20.5,
    rating: 5,
    reviews: 118,
    image: "/images/makeup_collection.jpeg",
    category: "makeup",
    tags: ["eyeliner", "eyes", "liquid"],
    isBestseller: true,
  },
  {
    id: 209,
    name: "Highlighter Palette",
    description: "Four shimmering shades for a radiant glow",
    price: 38.99,
    rating: 4,
    reviews: 67,
    image: "/images/highlighter_palette.jpeg",
    category: "makeup",
    tags: ["highlighter", "face", "glow"],
  },
]

export default function MakeupPage() {
  return (
    <CategoryLayout
      title="Makeup"
      description="Express yourself with our premium makeup collection"
      bannerImage="/images/matte_lipstick_lips.jpeg"
      products={makeupProducts}
    />
  )
}
