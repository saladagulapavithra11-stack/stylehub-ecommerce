// Product Types
export interface ProductColor {
  name: string
  hex: string
}

export interface Product {
  id: string
  slug: string
  name: string
  description: string
  price: number
  compareAtPrice?: number
  images: string[]
  category: string
  subcategory: string
  colors: ProductColor[]
  sizes: string[]
  inStock: boolean
  rating: number
  reviewCount: number
  tags: string[]
  createdAt: string
  featured?: boolean
  newArrival?: boolean
}

export interface Category {
  id: string
  slug: string
  name: string
  description: string
  image: string
  subcategories: Subcategory[]
}

export interface Subcategory {
  id: string
  slug: string
  name: string
}

// Cart Types
export interface CartItem {
  id: string
  product: Product
  quantity: number
  size: string
  color: ProductColor
}

export interface Cart {
  items: CartItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
}

// User Types
export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  avatar?: string
  phone?: string
  createdAt: string
}

export interface Address {
  id: string
  firstName: string
  lastName: string
  address1: string
  address2?: string
  city: string
  state: string
  zipCode: string
  country: string
  phone: string
  isDefault: boolean
}

// Order Types
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderItem {
  id: string
  productId: string
  productName: string
  productImage: string
  price: number
  quantity: number
  size: string
  color: ProductColor
}

export interface Order {
  id: string
  orderNumber: string
  items: OrderItem[]
  status: OrderStatus
  shippingAddress: Address
  billingAddress: Address
  paymentMethod: string
  subtotal: number
  shipping: number
  tax: number
  discount: number
  total: number
  trackingNumber?: string
  createdAt: string
  updatedAt: string
}

// Review Types
export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  rating: number
  title: string
  content: string
  createdAt: string
  helpful: number
}

// Wishlist
export interface WishlistItem {
  id: string
  product: Product
  addedAt: string
}

// Filter Types
export interface ProductFilters {
  category?: string
  subcategory?: string
  minPrice?: number
  maxPrice?: number
  colors?: string[]
  sizes?: string[]
  inStock?: boolean
  sortBy?: 'price-asc' | 'price-desc' | 'newest' | 'rating' | 'popular'
}
