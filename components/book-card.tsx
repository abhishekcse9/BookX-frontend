import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarClock, Eye, MapPin } from "lucide-react"
import { Book } from "@/types/types"
import { cn } from "@/lib/utils"
import Link from "next/link"

export function BookCard({ book }: { book: Book }) {
  const createdAt = new Date(book.createdAt)
  const imageSrc = `http://localhost:8080/api/books/${book.id}/image`;

  return (
    <Card className="overflow-hidden border-slate-200/70 shadow-sm hover:shadow-md transition-shadow">
      <div className="relative">
        <div className="relative aspect-[4/3] bg-slate-100">
          <Image
            src={imageSrc}
            alt={`${book.bookTitle} cover`}
            fill
            className="object-cover"
            sizes="(min-width: 1280px) 280px, (min-width: 1024px) 25vw, 100vw"
          />
        </div>
      </div>

      <CardHeader className="pb-0">
        <Badge className="w-fit bg-teal-600 hover:bg-teal-700">{book.category}</Badge>
        <Link href={`/books/${book.id}`}>
          <h3 className="mt-2 line-clamp-2 text-balance text-lg font-semibold text-slate-900 hover:text-teal-700 transition-colors cursor-pointer">{book.bookTitle}</h3>
        </Link>
        <div className="mt-1 flex items-center gap-1 text-sm text-slate-600">
          <MapPin className="h-4 w-4 text-teal-700" aria-hidden="true" />
          <span className="truncate">{book.location}</span>
        </div>
      </CardHeader>

      <CardContent className="pt-3">
        <p className={cn("font-medium", book.sellPrice === null ? "text-teal-700" : "text-slate-900")}>Rs. {book.sellPrice} /-</p>
      </CardContent>

      <CardFooter className="text-xs text-slate-600 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <CalendarClock className="h-4 w-4" aria-hidden="true" />
          <span>{createdAt.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</span>
        </div>
      </CardFooter>
    </Card>
  )
}
