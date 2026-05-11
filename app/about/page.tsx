import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about StyleHub - our story, mission, and commitment to sustainable fashion.",
}

const values = [
  {
    title: "Quality First",
    description: "We source only the finest materials and work with skilled artisans to create pieces that last.",
  },
  {
    title: "Sustainable Practices",
    description: "From eco-friendly packaging to ethical manufacturing, we&apos;re committed to reducing our environmental impact.",
  },
  {
    title: "Timeless Design",
    description: "Our collections blend contemporary trends with classic aesthetics for enduring style.",
  },
  {
    title: "Customer Focus",
    description: "Your satisfaction is our priority, with personalized service and hassle-free returns.",
  },
]

const team = [
  {
    name: "Sarah Chen",
    role: "Founder & Creative Director",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  },
  {
    name: "Michael Torres",
    role: "Head of Design",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    name: "Emma Williams",
    role: "Head of Sustainability",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  },
  {
    name: "David Kim",
    role: "Operations Director",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
]

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-neutral-950 py-24 text-white">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-900 to-neutral-950" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl">
            Our Story
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-300">
            Founded in 2020, StyleHub was born from a simple belief: fashion should be 
            accessible, sustainable, and timeless. We&apos;re more than a store; we&apos;re a 
            community of style enthusiasts.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
                Our Mission
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                At StyleHub, we believe that great style shouldn&apos;t come at the expense of 
                our planet or the people who make our clothes. We&apos;re committed to 
                creating a fashion industry that&apos;s both beautiful and responsible.
              </p>
              <p className="mt-4 text-muted-foreground">
                Every piece in our collection is carefully curated to ensure it meets our 
                high standards for quality, sustainability, and design. We work directly 
                with manufacturers who share our values and treat their workers with 
                dignity and respect.
              </p>
              <Button asChild className="mt-8">
                <Link href="/products">Explore Our Collection</Link>
              </Button>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                alt="Fashion studio"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-muted/30 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              Our Values
            </h2>
            <p className="mt-4 text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div 
                key={value.title} 
                className="rounded-xl bg-background p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 font-semibold text-primary">
                  {index + 1}
                </div>
                <h3 className="mt-4 font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              Meet the Team
            </h2>
            <p className="mt-4 text-muted-foreground">
              The passionate people behind StyleHub
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className="relative mx-auto aspect-square w-48 overflow-hidden rounded-full">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-neutral-950 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Join the StyleHub Community
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-300">
            Be part of our journey towards more sustainable and stylish fashion. 
            Sign up for exclusive offers and style inspiration.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button 
              asChild 
              className="bg-white text-neutral-950 hover:bg-neutral-100"
            >
              <Link href="/register">Create Account</Link>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              className="border-neutral-700 bg-transparent hover:bg-neutral-800"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
