"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const categories = [
  {
    name: "Women",
    description: "Dresses, tops & more",
    href: "/category/women",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
    color: "from-rose-500/20 to-rose-900/40",
  },
  {
    name: "Men",
    description: "Shirts, pants & suits",
    href: "/category/men",
    image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&q=80",
    color: "from-blue-500/20 to-blue-900/40",
  },
  {
    name: "Accessories",
    description: "Bags, jewelry & watches",
    href: "/category/accessories",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&q=80",
    color: "from-amber-500/20 to-amber-900/40",
  },
  {
    name: "Shoes",
    description: "Sneakers, heels & boots",
    href: "/category/shoes",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80",
    color: "from-emerald-500/20 to-emerald-900/40",
  },
]

export function CategoryGrid() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Shop by Category
          </h2>
          <p className="mt-4 text-muted-foreground">
            Explore our curated collections for every style
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${category.image})` }}
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${category.color}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-300">
                      {category.description}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-black">
                    <ArrowUpRight className="h-5 w-5 text-white transition-colors group-hover:text-black" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
