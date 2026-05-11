"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function PromoBanner() {
  return (
    <section className="bg-neutral-950 py-16 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900 px-6 py-16 sm:px-12 sm:py-20">
          {/* Decorative elements */}
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
          
          <div className="relative flex flex-col items-center text-center">
            <span className="mb-4 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider">
              Limited Time Offer
            </span>
            <h2 className="text-balance font-serif text-3xl font-bold sm:text-4xl md:text-5xl">
              Get 20% Off Your First Order
            </h2>
            <p className="mt-4 max-w-xl text-pretty text-neutral-300">
              Sign up for our newsletter and receive an exclusive discount code. 
              Plus, get early access to new arrivals and special promotions.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button 
                asChild 
                size="lg" 
                className="bg-white text-neutral-950 hover:bg-neutral-100"
              >
                <Link href="/register">
                  Create Account
                </Link>
              </Button>
              <Button 
                asChild 
                variant="outline" 
                size="lg"
                className="border-neutral-700 bg-transparent hover:bg-neutral-800"
              >
                <Link href="/products?sale=true">
                  Shop Sale
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
