"use client"

import type React from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, PhoneCall, MessageSquareText } from "lucide-react"
import type { Book } from "./types"
import { formatPrice } from "./book-card"

type Props = {
  book: Book | null
  open: boolean
  onOpenChange: (v: boolean) => void
}

export function BookDescriptionDialog({ book, open, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl p-0 gap-0">
        {book ? (
          <div className="w-full">
            <div className="px-6 pt-6 pb-4 bg-primary text-white">
              <div className="text-xs text-white/80">{book.category}</div>
              <DialogHeader className="mt-1">
                <DialogTitle className="text-pretty text-2xl md:text-3xl font-semibold">{book.title}</DialogTitle>
              </DialogHeader>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {book.featured ? <Badge className="bg-warning hover:bg-warning text-white">Featured</Badge> : null}
                <div className="flex items-center gap-1 text-sm">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{book.location}</span>
                </div>
                <div className="ml-auto text-base md:text-lg font-semibold text-warning">{formatPrice(book)}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
              <div className="md:col-span-2">
                <img
                  src={book.image || "/placeholder.svg?height=460&width=700&query=book%20detail%20image"}
                  alt={`Large view of ${book.title}`}
                  className="w-full rounded-md border"
                />
                <div className="mt-4 rounded-md border p-4">
                  <h4 className="font-semibold text-primary">Description</h4>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {book.description || "No description provided."}
                  </p>
                </div>
              </div>

              <aside className="space-y-4">
                <div className="rounded-md border">
                  <dl className="divide-y">
                    <Spec label="Price" value={formatPrice(book)} />
                    <Spec label="Type" value={book.type || "Sell"} />
                    <Spec label="Condition" value={book.condition || "Used"} />
                    <Spec label="Author" value={book.author || "—"} />
                    <Spec label="Publisher" value={book.publisher || "—"} />
                    <Spec label="Edition" value={book.edition || "—"} />
                    <Spec label="Pages" value={book.pages ? String(book.pages) : "—"} />
                    <Spec label="Posted" value={new Date(book.dateISO).toLocaleDateString()} />
                    <Spec label="Views" value={`${book.views}`} />
                  </dl>
                </div>

                <div className="rounded-md border p-4">
                  <h5 className="font-semibold text-primary">Contact Seller</h5>
                  <p className="mt-1 text-sm text-secondary">
                    For safety, meet in a public place and verify items before paying.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <Button className="bg-primary hover:bg-primary/90">
                      <MessageSquareText className="h-4 w-4 mr-2" />
                      Message
                    </Button>
                    <Button variant="outline" className="border-primary text-primary hover:bg-white bg-transparent">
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

function Spec({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-2 gap-3 p-3">
      <dt className="text-sm text-secondary">{label}</dt>
      <dd className="text-sm font-medium text-primary">{value}</dd>
    </div>
  )
}
