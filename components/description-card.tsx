"use client"
import type * as React from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, PhoneCall } from "lucide-react"
import type { Book } from "./types"

type Props = {
  book: Book | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

function formatPrice(book: Book | null) {
  if (!book) return ""
  if (book.price === null) return "Price On Call"
  const rupee = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
    book.price,
  )
  return book.negotiable ? `${rupee} (Negotiable)` : `${rupee} (Fixed)`
}

export function BookDescriptionDialog({ book, open, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* no trigger here; we open programmatically from the card */}
      <DialogContent className="max-w-5xl p-0 gap-0">
        {book ? (
          <div className="w-full">
            <div className="px-6 pt-6 pb-4 bg-slate-900 text-white">
              {/* meta/breadcrumbs */}
              <div className="text-xs text-white/80">{book.category}</div>
              <DialogHeader className="mt-1">
                <DialogTitle className="text-pretty text-2xl md:text-3xl font-semibold">{book.title}</DialogTitle>
              </DialogHeader>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {book.featured ? <Badge className="bg-amber-500 hover:bg-amber-500 text-white">Featured</Badge> : null}
                <div className="flex items-center gap-1 text-sm">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{book.location}</span>
                </div>
                <div className="ml-auto text-base md:text-lg font-semibold text-amber-400">{formatPrice(book)}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
              {/* image */}
              <div className="md:col-span-2">
                <img
                  src={book.image || "/placeholder.svg"}
                  alt={`Large view of ${book.title}`}
                  className="w-full rounded-md border"
                />
                <div className="mt-4 rounded-md border p-4">
                  <h4 className="font-semibold text-slate-900">Description</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {book.description || "No description provided."}
                  </p>
                </div>
              </div>

              {/* specs / actions */}
              <aside className="space-y-4">
                <div className="rounded-md border">
                  <dl className="divide-y">
                    <SpecRow label="Price" value={formatPrice(book)} />
                    <SpecRow label="Type" value={book.type || "Sell"} />
                    <SpecRow label="Condition" value={book.condition || "Used"} />
                    <SpecRow label="Author" value={book.author || "—"} />
                    <SpecRow label="Publisher" value={book.publisher || "—"} />
                    <SpecRow label="Edition" value={book.edition || "—"} />
                    <SpecRow label="Pages" value={book.pages ? String(book.pages) : "—"} />
                    <SpecRow label="Posted" value={new Date(book.dateISO).toLocaleDateString()} />
                    <SpecRow label="Views" value={`${book.views}`} />
                  </dl>
                </div>

                <div className="rounded-md border p-4">
                  <h5 className="font-semibold text-slate-900">Contact Seller</h5>
                  <p className="mt-1 text-sm text-slate-600">
                    For safety, meet in a public place and verify items before paying.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <Button className="bg-emerald-600 hover:bg-emerald-600/90">Message</Button>
                    <Button
                      variant="outline"
                      className="border-emerald-600 text-emerald-700 hover:bg-emerald-50 bg-transparent"
                    >
                      <PhoneCall className="h-4 w-4 mr-2" />
                      Call
                    </Button>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}

function SpecRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-2 gap-3 p-3">
      <dt className="text-sm text-slate-600">{label}</dt>
      <dd className="text-sm font-medium text-slate-900">{value}</dd>
    </div>
  )
}
