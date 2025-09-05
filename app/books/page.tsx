import { FilterableBooks } from "@/components/filterable-books"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function BooksPage() {
  return (
    <main>
      <SiteHeader />
      <FilterableBooks />
      <SiteFooter />
    </main>
  )
}
