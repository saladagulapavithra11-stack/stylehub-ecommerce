'use client'

import { useState } from 'react'
import { X, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { ProductFilters as FilterType } from '@/lib/types'

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const colors = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Grey', hex: '#808080' },
  { name: 'Navy', hex: '#000080' },
  { name: 'Brown', hex: '#964B00' },
  { name: 'Camel', hex: '#C19A6B' },
  { name: 'Red', hex: '#FF0000' },
  { name: 'Blue', hex: '#0000FF' },
]

interface ProductFiltersProps {
  filters: FilterType
  onFilterChange: (filters: FilterType) => void
  productCount: number
}

export function ProductFilters({ filters, onFilterChange, productCount }: ProductFiltersProps) {
  const [open, setOpen] = useState(false)
  const [priceRange, setPriceRange] = useState<[number, number]>([
    filters.minPrice || 0,
    filters.maxPrice || 1000,
  ])

  const handleSizeChange = (size: string, checked: boolean) => {
    const currentSizes = filters.sizes || []
    const newSizes = checked
      ? [...currentSizes, size]
      : currentSizes.filter((s) => s !== size)
    onFilterChange({ ...filters, sizes: newSizes.length > 0 ? newSizes : undefined })
  }

  const handleColorChange = (color: string, checked: boolean) => {
    const currentColors = filters.colors || []
    const newColors = checked
      ? [...currentColors, color]
      : currentColors.filter((c) => c !== color)
    onFilterChange({ ...filters, colors: newColors.length > 0 ? newColors : undefined })
  }

  const handlePriceChange = (values: number[]) => {
    setPriceRange([values[0], values[1]])
  }

  const handlePriceCommit = () => {
    onFilterChange({
      ...filters,
      minPrice: priceRange[0] > 0 ? priceRange[0] : undefined,
      maxPrice: priceRange[1] < 1000 ? priceRange[1] : undefined,
    })
  }

  const handleInStockChange = (checked: boolean) => {
    onFilterChange({ ...filters, inStock: checked || undefined })
  }

  const clearFilters = () => {
    onFilterChange({})
    setPriceRange([0, 1000])
  }

  const hasActiveFilters =
    (filters.sizes && filters.sizes.length > 0) ||
    (filters.colors && filters.colors.length > 0) ||
    filters.minPrice ||
    filters.maxPrice ||
    filters.inStock

  const filterContent = (
    <div className="space-y-6">
      <Accordion type="multiple" defaultValue={['size', 'color', 'price']} className="w-full">
        {/* Size Filter */}
        <AccordionItem value="size">
          <AccordionTrigger className="text-sm font-medium">Size</AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-3 gap-2">
              {sizes.map((size) => (
                <div key={size} className="flex items-center space-x-2">
                  <Checkbox
                    id={`size-${size}`}
                    checked={filters.sizes?.includes(size) || false}
                    onCheckedChange={(checked) => handleSizeChange(size, checked as boolean)}
                  />
                  <Label htmlFor={`size-${size}`} className="text-sm">
                    {size}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Color Filter */}
        <AccordionItem value="color">
          <AccordionTrigger className="text-sm font-medium">Color</AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-2 gap-2">
              {colors.map((color) => (
                <div key={color.name} className="flex items-center space-x-2">
                  <Checkbox
                    id={`color-${color.name}`}
                    checked={filters.colors?.includes(color.name) || false}
                    onCheckedChange={(checked) => handleColorChange(color.name, checked as boolean)}
                  />
                  <Label
                    htmlFor={`color-${color.name}`}
                    className="flex items-center gap-2 text-sm"
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-border"
                      style={{ backgroundColor: color.hex }}
                    />
                    {color.name}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Price Filter */}
        <AccordionItem value="price">
          <AccordionTrigger className="text-sm font-medium">Price</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              <Slider
                value={priceRange}
                min={0}
                max={1000}
                step={10}
                onValueChange={handlePriceChange}
                onValueCommit={handlePriceCommit}
                className="w-full"
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Availability Filter */}
        <AccordionItem value="availability">
          <AccordionTrigger className="text-sm font-medium">Availability</AccordionTrigger>
          <AccordionContent>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="in-stock"
                checked={filters.inStock || false}
                onCheckedChange={(checked) => handleInStockChange(checked as boolean)}
              />
              <Label htmlFor="in-stock" className="text-sm">
                In stock only
              </Label>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {hasActiveFilters && (
        <Button variant="outline" className="w-full" onClick={clearFilters}>
          <X className="mr-2 h-4 w-4" />
          Clear all filters
        </Button>
      )}
    </div>
  )

  return (
    <>
      {/* Desktop Filters */}
      <div className="hidden lg:block lg:w-64 lg:flex-shrink-0">
        <div className="sticky top-24">
          <div className="flex items-center justify-between pb-4">
            <h2 className="text-sm font-semibold">Filters</h2>
            <span className="text-sm text-muted-foreground">{productCount} products</span>
          </div>
          {filterContent}
        </div>
      </div>

      {/* Mobile Filters */}
      <div className="lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full">
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Filters
              {hasActiveFilters && (
                <span className="ml-2 rounded-full bg-foreground px-2 py-0.5 text-xs text-background">
                  {(filters.sizes?.length || 0) +
                    (filters.colors?.length || 0) +
                    (filters.minPrice || filters.maxPrice ? 1 : 0) +
                    (filters.inStock ? 1 : 0)}
                </span>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-full max-w-sm">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6">{filterContent}</div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  )
}
