import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <section className="mb-12 text-center">
          <h1 className="text-balance text-4xl font-bold mb-4">BookX Platform</h1>
          <p className="text-lg text-muted-foreground mb-2">The best platform to buy and sell old books</p>
          <p className="text-base text-muted-foreground">Quickly sell your old books for free and easily find the books you need</p>
        </section>
        
        <section className="bg-muted/50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Start Selling Today</h2>
          <p className="text-muted-foreground mb-6">Join thousands of users who trust BookX for buying and selling books</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/dashboard" className="bg-primary text-primary-foreground px-6 py-2 rounded-md hover:bg-primary/90 cursor-pointer inline-block text-center">
              Sell Your Books
            </a>
            <a href="/books" className="border border-input bg-background px-6 py-2 rounded-md hover:bg-accent cursor-pointer inline-block text-center">
              Browse Books
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
