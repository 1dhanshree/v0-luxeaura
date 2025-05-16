export interface Product {
  id: number
  name: string
  description: string
  price: number
  rating: number
  reviews: number
  image: string
  category: string
  tags: string[]
  isNew?: boolean
  isBestseller?: boolean
}
