import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} BookX</p>
          <nav className="flex gap-6 text-sm">
            <Link href="#" className="text-muted-foreground hover:text-foreground">
              About
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">
              Contact
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">
              Privacy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
