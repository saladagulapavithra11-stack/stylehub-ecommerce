import type { Metadata } from "next"
import Link from "next/link"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about StyleHub - shipping, returns, orders, and more.",
}

const faqCategories = [
  {
    title: "Orders & Shipping",
    questions: [
      {
        question: "How long does shipping take?",
        answer: "Standard shipping typically takes 5-7 business days within the continental US. Express shipping (2-3 business days) and overnight shipping options are also available at checkout. International shipping times vary by destination, typically 7-14 business days.",
      },
      {
        question: "How can I track my order?",
        answer: "Once your order ships, you'll receive a confirmation email with a tracking number. You can also track your order by logging into your account and viewing your order history. Click on the specific order to see real-time tracking information.",
      },
      {
        question: "Do you offer free shipping?",
        answer: "Yes! We offer free standard shipping on all orders over $100 within the continental US. Orders under $100 have a flat rate shipping fee of $7.95.",
      },
      {
        question: "Can I change or cancel my order?",
        answer: "Orders can be modified or cancelled within 1 hour of placement. After that, orders enter our fulfillment process and cannot be changed. Please contact our customer service team immediately if you need to make changes.",
      },
    ],
  },
  {
    title: "Returns & Exchanges",
    questions: [
      {
        question: "What is your return policy?",
        answer: "We offer a 30-day return policy for unworn items in original condition with tags attached. Items must be returned in their original packaging. Sale items are final sale and cannot be returned.",
      },
      {
        question: "How do I initiate a return?",
        answer: "Log into your account, go to your order history, and select the item(s) you wish to return. You'll receive a prepaid return label via email. Pack your items securely and drop them off at any authorized shipping location.",
      },
      {
        question: "How long do refunds take?",
        answer: "Once we receive your return, please allow 5-7 business days for processing. Refunds will be issued to your original payment method. You'll receive an email confirmation once your refund has been processed.",
      },
      {
        question: "Can I exchange an item for a different size?",
        answer: "Yes! You can request an exchange for a different size during the return process. If the desired size is available, we'll ship it as soon as we receive your return. If not, we'll issue a full refund.",
      },
    ],
  },
  {
    title: "Products & Sizing",
    questions: [
      {
        question: "How do I find my size?",
        answer: "Each product page includes a detailed size guide with measurements. We recommend measuring yourself and comparing to our size charts for the best fit. If you're between sizes, we generally recommend sizing up for a more comfortable fit.",
      },
      {
        question: "Are your products true to size?",
        answer: "Most of our products are true to size. However, some items may fit differently based on style and fabric. Check the product description for specific fit notes, and refer to customer reviews for real-world feedback on sizing.",
      },
      {
        question: "How should I care for my items?",
        answer: "Care instructions are included on each product's label and listed on the product page. Generally, we recommend washing in cold water, avoiding bleach, and laying flat to dry for delicate items. Always check specific care instructions before washing.",
      },
      {
        question: "Do you restock sold-out items?",
        answer: "Popular items are often restocked. You can sign up for back-in-stock notifications on any sold-out product page. We'll email you as soon as it's available again.",
      },
    ],
  },
  {
    title: "Account & Payment",
    questions: [
      {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards (Visa, Mastercard, American Express, Discover), PayPal, Apple Pay, and Google Pay. All transactions are secured with SSL encryption.",
      },
      {
        question: "Is my payment information secure?",
        answer: "Absolutely. We use industry-standard SSL encryption to protect your payment information. We never store your full credit card details on our servers. All transactions are processed through secure, PCI-compliant payment processors.",
      },
      {
        question: "Do I need an account to make a purchase?",
        answer: "No, you can checkout as a guest. However, creating an account allows you to track orders, save favorites, and enjoy a faster checkout experience. Account holders also get early access to sales and exclusive offers.",
      },
      {
        question: "How do I reset my password?",
        answer: "Click 'Forgot Password' on the login page and enter your email address. You'll receive a password reset link within a few minutes. If you don't see it, check your spam folder or contact support.",
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-bold tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Find answers to common questions about orders, shipping, returns, and more.
          </p>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {faqCategories.map((category) => (
              <div key={category.title}>
                <h2 className="mb-6 font-serif text-2xl font-bold">
                  {category.title}
                </h2>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((faq, index) => (
                    <AccordionItem 
                      key={index} 
                      value={`${category.title}-${index}`}
                    >
                      <AccordionTrigger className="text-left">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-bold">
            Still have questions?
          </h2>
          <p className="mt-2 text-muted-foreground">
            Our customer support team is here to help.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <Button asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button asChild variant="outline">
              <a href="mailto:support@stylehub.com">Email Support</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
