"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X } from "lucide-react"

type Props = {
  query: string
  category: string
  location: string
  sort: string
  categories: string[]
  locations: string[]
  onChange: (next: Partial<Pick<Props, "query" | "category" | "location" | "sort">>) => void
  onReset: () => void
  count: number
}

export function FilterBar({ query, category, location, sort, categories, locations, onChange, onReset, count }: Props) {
  return (
    <section className="flex flex-col gap-4">
      {/* Top line: count, reset, sorting */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="rounded-full bg-teal-600/10 text-teal-700 border border-teal-600/20 px-3 py-1 text-sm font-medium">
          Found Books ({count})
        </div>
        {(query || category || location || sort !== "newest") && (
          <Button variant="outline" size="sm" onClick={onReset} className="gap-1 bg-transparent">
            <X className="h-4 w-4" />
            Reset Search
          </Button>
        )}
        <div className="ms-auto" />
        <div className="w-48">
          <Label htmlFor="sort" className="sr-only">
            Sort
          </Label>
          <Select value={sort} onValueChange={(v) => onChange({ sort: v })}>
            <SelectTrigger id="sort" aria-label="Sort results">
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest to Oldest</SelectItem>
              <SelectItem value="oldest">Oldest to Newest</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
              <SelectItem value="title-asc">Title: A–Z</SelectItem>
              <SelectItem value="title-desc">Title: Z–A</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Inputs row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="flex flex-col gap-2">
          <Label htmlFor="query">Search by title</Label>
          <Input
            id="query"
            placeholder="Type a book title..."
            value={query}
            onChange={(e) => onChange({ query: e.target.value })}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="category">Category</Label>
          <Select value={category || "all"} onValueChange={(v) => onChange({ category: v === "all" ? "" : v })}>
            <SelectTrigger id="category">
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="location">Location</Label>
          <Select value={location || "all"} onValueChange={(v) => onChange({ location: v === "all" ? "" : v })}>
            <SelectTrigger id="location">
              <SelectValue placeholder="All locations" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {locations.map((l) => (
                <SelectItem key={l} value={l}>
                  {l}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </section>
  )
}
