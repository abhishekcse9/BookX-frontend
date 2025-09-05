import BookDetailClient from "@/components/BookDetailClient"

type PageProps = {
  params: Promise<{ id: string }>
}

export default async function BookDetailPage({ params }: PageProps) {
  const { id } = await params
  const bookId = parseInt(id)

  return <BookDetailClient bookId={bookId} />
}
