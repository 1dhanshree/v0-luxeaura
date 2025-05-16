import CategoryLayout from "@/components/category-layout"

// Sample skincare products data with updated images
const skincareProducts = [
  {
    id: 101,
    name: "Auraglow Facial Serum",
    description: "Intense hydration with vitamin C",
    price: 48.99,
    rating: 5,
    reviews: 124,
    image: "/images/auraglow_serum.jpeg",
    category: "skincare",
    tags: ["hydration", "serum", "vitamin c"],
    isBestseller: true,
  },
  {
    id: 102,
    name: "Purifying Clay Mask",
    description: "Deep cleans pores and removes impurities",
    price: 38.99,
    rating: 4,
    reviews: 65,
    image: "/images/purifying_clay_mask.jpeg",
    category: "skincare",
    tags: ["mask", "purifying", "clay"],
  },
  {
    id: 103,
    name: "Rose Water Hydrating Mist",
    description: "Refreshes and hydrates throughout the day",
    price: 34.99,
    rating: 5,
    reviews: 76,
    image: "/images/rose_water_mist.jpeg",
    category: "skincare",
    tags: ["hydration", "mist", "rose"],
  },
  {
    id: 104,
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
    id: 105,
    name: "Purifying Clay Mask",
    description: "Deep cleans pores and removes impurities",
    price: 38.99,
    rating: 4,
    reviews: 65,
    image: "/images/purifying_clay_mask.jpeg",
    category: "skincare",
    tags: ["mask", "purifying", "clay"],
  },
  {
    id: 106,
    name: "Hydrating Toner",
    description: "Alcohol-free formula that balances skin pH",
    price: 28.5,
    rating: 5,
    reviews: 94,
    image: "/images/rose_water_mist.jpeg",
    category: "skincare",
    tags: ["toner", "hydration", "pH balance"],
  },
  {
    id: 107,
    name: "Eye Contour Cream",
    description: "Reduces dark circles and puffiness",
    price: 42.99,
    rating: 4,
    reviews: 78,
    image: "/images/auraglow_serum.jpeg",
    category: "skincare",
    tags: ["eye cream", "dark circles", "anti-aging"],
  },
  {
    id: 108,
    name: "Daily SPF 50 Moisturizer",
    description: "Lightweight protection from UV rays",
    price: 44.5,
    rating: 5,
    reviews: 136,
    image: "/images/foundation_bottle.jpeg",
    category: "skincare",
    tags: ["SPF", "moisturizer", "protection"],
    isBestseller: true,
  },
  {
    id: 109,
    name: "Retinol Night Serum",
    description: "Advanced anti-aging formula",
    price: 68.99,
    rating: 4,
    reviews: 57,
    image: "/images/auraglow_serum.jpeg",
    category: "skincare",
    tags: ["retinol", "anti-aging", "serum"],
  },
]

export default function SkincarePage() {
  return (
    <CategoryLayout
      title="Skincare"
      description="Nourish your skin with our premium skincare products"
      bannerImage="/images/woman_radiant_skin.jpeg"
      products={skincareProducts}
    />
  )
}
