"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { MapPin } from "lucide-react"
import { Book } from "@/types/types"
import axios from "axios"
import { Spinner } from '@/components/ui/shadcn-io/spinner';


export default function BookDetailClient({ bookId }: { bookId: number }) {
  const [book, setBook] = useState<Book | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    axios
      .get(`http://localhost:8080/api/books/${bookId}`)
      .then((res) => {
        setBook(res.data)
        setError(null)
      })
      .catch((err) => {
        setError("Failed to load book")
      })
      .finally(() => setLoading(false))
  }, [bookId])


  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <Spinner className="text-blue-500" size={64} />
      <p className="mt-4 text-bold">Loading...</p>
    </div>
  )
  if (error) return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-red-500">{error}</p>
    </div>
  )
  if (!book) return (
    <div className="flex items-center justify-center min-h-screen">
      <p>No book found!</p>
    </div>
  )


  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 pb-16">
        {/* Hero */}
        <section className="relative mb-6 mt-6 rounded-lg border bg-gradient-to-b from-slate-900 to-slate-800 p-6 text-white">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="text-sm text-teal-200">{book.category}</p>
              <h1 className="text-balance text-2xl font-semibold leading-tight md:text-4xl">{book.bookTitle}</h1>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-sm text-zinc-200">
                  <MapPin className="h-4 w-4 text-teal-300" />
                  {book.location}
                </span>
              </div>
              <Separator className="my-3 bg-white/20" />
              <p className="text-sm text-zinc-200">{new Date(book.createdAt).toLocaleString()}</p>
            </div>
            <div className="rounded-lg border border-white/15 bg-black/20 px-4 py-3 text-right">
              <p className="text-pretty text-lg font-semibold text-teal-300">
                Rs. {book.sellPrice} /-
              </p>
            </div>
          </div>
        </section>

        {/* Content Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <Card>
              <CardContent className="p-4">
                <div className="relative mx-auto aspect-[4/3] w-full max-w-3xl">
                  <Image
                    src={`http://localhost:8080/api/books/${book.id}/image`}
                    alt={`Cover photo of ${book.bookTitle}`}
                    fill
                    className="rounded-md object-cover"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Details</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 sm:grid-cols-2">
                <Spec label="Type" value={book.category} />
                <Spec label="Condition" value={book.condition} />
                <Spec label="Publication/Author" value={book.publication} />
                <Spec label="MRP" value={book.originalPrice} />
                <Spec label="Edition(Year)" value={book.edition} />
              </CardContent>
            </Card>
          </div>

          {/* Right: Seller */}
          <aside className="space-y-6 lg:col-span-4">
            <Card>
              <CardContent className="flex items-center gap-4 p-6">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-teal-600 text-white">
                    {book.user.firstName.slice(0, 1).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium">{book.user.firstName}</p>
                  <p className="text text-muted-foreground mb-1">Interested? Then contact seller</p>
                  <Link href={`/profile/${book.user.firstName}`} className="text-sm text-teal-700 hover:underline">
                    View Details
                  </Link>
                </div>
              </CardContent>
              <Separator />
              <CardContent className="p-6 pt-4">
                <WhatsAppButton phone={book.user.phonenumber} text={`Interested in "${book.bookTitle}"`} />
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-medium">{value}</p>
    </div>
  )
}
