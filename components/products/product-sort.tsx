'use client'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ProductFilters } from '@/lib/types'

interface ProductSortProps {
  sortBy: ProductFilters['sortBy']
  onSortChange: (sortBy: ProductFilters['sortBy']) => void
}

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popular', label: 'Most Popular' },
]

export function ProductSort({ sortBy, onSortChange }: ProductSortProps) {
  return (
    <Select value={sortBy || 'newest'} onValueChange={(value) => onSortChange(value as ProductFilters['sortBy'])}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent>
        {sortOptions.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
