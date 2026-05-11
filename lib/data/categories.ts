import { Category } from '@/lib/types'

export const categories: Category[] = [
  {
    id: 'women',
    slug: 'women',
    name: 'Women',
    description: 'Elegant and contemporary styles for the modern woman',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80',
    subcategories: [
      { id: 'women-dresses', slug: 'dresses', name: 'Dresses' },
      { id: 'women-tops', slug: 'tops', name: 'Tops & Blouses' },
      { id: 'women-pants', slug: 'pants', name: 'Pants & Jeans' },
      { id: 'women-skirts', slug: 'skirts', name: 'Skirts' },
      { id: 'women-outerwear', slug: 'outerwear', name: 'Outerwear' },
      { id: 'women-activewear', slug: 'activewear', name: 'Activewear' },
    ],
  },
  {
    id: 'men',
    slug: 'men',
    name: 'Men',
    description: 'Refined essentials and statement pieces for him',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    subcategories: [
      { id: 'men-shirts', slug: 'shirts', name: 'Shirts' },
      { id: 'men-tshirts', slug: 't-shirts', name: 'T-Shirts' },
      { id: 'men-pants', slug: 'pants', name: 'Pants & Jeans' },
      { id: 'men-suits', slug: 'suits', name: 'Suits & Blazers' },
      { id: 'men-outerwear', slug: 'outerwear', name: 'Outerwear' },
      { id: 'men-activewear', slug: 'activewear', name: 'Activewear' },
    ],
  },
  {
    id: 'accessories',
    slug: 'accessories',
    name: 'Accessories',
    description: 'Complete your look with our curated accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    subcategories: [
      { id: 'acc-bags', slug: 'bags', name: 'Bags & Purses' },
      { id: 'acc-jewelry', slug: 'jewelry', name: 'Jewelry' },
      { id: 'acc-watches', slug: 'watches', name: 'Watches' },
      { id: 'acc-belts', slug: 'belts', name: 'Belts' },
      { id: 'acc-scarves', slug: 'scarves', name: 'Scarves' },
      { id: 'acc-sunglasses', slug: 'sunglasses', name: 'Sunglasses' },
    ],
  },
  {
    id: 'shoes',
    slug: 'shoes',
    name: 'Shoes',
    description: 'Step into style with our footwear collection',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    subcategories: [
      { id: 'shoes-sneakers', slug: 'sneakers', name: 'Sneakers' },
      { id: 'shoes-heels', slug: 'heels', name: 'Heels' },
      { id: 'shoes-boots', slug: 'boots', name: 'Boots' },
      { id: 'shoes-loafers', slug: 'loafers', name: 'Loafers' },
      { id: 'shoes-sandals', slug: 'sandals', name: 'Sandals' },
    ],
  },
  {
    id: 'sale',
    slug: 'sale',
    name: 'Sale',
    description: 'Discover amazing deals on premium fashion',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80',
    subcategories: [],
  },
]

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}

export function getSubcategoryBySlug(categorySlug: string, subcategorySlug: string) {
  const category = getCategoryBySlug(categorySlug)
  return category?.subcategories.find((s) => s.slug === subcategorySlug)
}
