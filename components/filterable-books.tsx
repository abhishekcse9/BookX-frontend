"use client"

import { useMemo, useState, useEffect } from "react"
import { FilterBar } from "./filter-bar"
import { BookCard } from "./book-card"
import { Book } from "@/types/types"

type SortKey = "newest" | "oldest" | "sellPrice-asc" | "sellPrice-desc" | "bookTitle-asc" | "bookTitle-desc"

export function FilterableBooks() {
  const [books, setBooks] = useState<Book[]>([])
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("")
  const [location, setLocation] = useState("")
  const [sort, setSort] = useState<SortKey>("newest")
  const [isLoading, setIsLoading] = useState(true)


  useEffect(() => {
    async function fetchBooks() {
      try {
        const res = await fetch(`http://localhost:8080/api/books`)
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`)
        }
        const data = await res.json()
        const booksWithImage = data.map((b: any) => ({
          ...b,
          image: b.image ? `data:image/jpeg;base64,${b.image}` : null,
        }))
        setBooks(booksWithImage)
        setIsLoading(false)
      } catch (err) {
        console.error("Error fetching books:", err)
        setIsLoading(false)
      }
    }

    fetchBooks()
  }, [])

  const categories = useMemo(() => Array.from(new Set(books.map((b) => b.category))).filter(Boolean).sort(), [books])
  const locations = useMemo(() => Array.from(new Set(books.map((b) => b.location))).filter(Boolean).sort(), [books])

  const filteredBooks = useMemo(() => {
    let rows = [...books]

    if (query.trim()) {
      const q = query.toLowerCase().trim()
      rows = rows.filter((b) => b.bookTitle.toLowerCase().includes(q))
    }
    if (category) rows = rows.filter((b) => b.category === category)
    if (location) rows = rows.filter((b) => b.location === location)

    rows.sort((a, b) => {
      switch (sort) {
        case "newest":
          return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
        case "oldest":
          return new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime()
        case "sellPrice-asc":
          return (a.sellPrice ?? Number.POSITIVE_INFINITY) - (b.sellPrice ?? Number.POSITIVE_INFINITY)
        case "sellPrice-desc":
          return (b.sellPrice ?? Number.NEGATIVE_INFINITY) - (a.sellPrice ?? Number.NEGATIVE_INFINITY)
        case "bookTitle-asc":
          return a.bookTitle.localeCompare(b.bookTitle)
        case "bookTitle-desc":
          return b.bookTitle.localeCompare(a.bookTitle)
        default:
          return 0
      }
    })

    return rows
  }, [books, query, category, location, sort])

  function handleChange(patch: { query?: string; category?: string; location?: string; sort?: string }) {
    if (patch.query !== undefined) setQuery(patch.query)
    if (patch.category !== undefined) setCategory(patch.category)
    if (patch.location !== undefined) setLocation(patch.location)
    if (patch.sort !== undefined) setSort(patch.sort as SortKey)
  }

  function reset() {
    setQuery("")
    setCategory("")
    setLocation("")
    setSort("newest")
  }

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-7xl">
        <header className="mb-6">
          <h2 className="mt-4 text-2xl font-semibold text-slate-900 md:text-3xl">Browse Used Books</h2>
          <div className="mt-2 h-1 w-32 rounded bg-teal-600" />
        </header>
        <div className="flex items-center justify-center py-12">
          <p className="text-slate-600">Loading books...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-7xl mb-12">
      <header className="mb-6">
        <h2 className="mt-4 text-2xl font-semibold text-slate-900 md:text-3xl">Browse Used Books</h2>
        <div className="mt-2 h-1 w-32 rounded bg-teal-600" />
      </header>

      <FilterBar
        query={query}
        category={category}
        location={location}
        sort={sort}
        categories={categories}
        locations={locations}
        onChange={handleChange}
        onReset={reset}
        count={filteredBooks.length}
      />

      <section aria-label="Books results" className="mt-6">
        {filteredBooks.length === 0 ? (
          <p className="text-slate-600">No books match your filters. Try resetting the search.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredBooks.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}