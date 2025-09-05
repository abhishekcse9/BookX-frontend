"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

type Props = {
  phone: string
  text?: string
  className?: string
}

export function WhatsAppButton({ phone, text = "Hi! I'm interested in your book.", className }: Props) {
  const href = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block">
      <Button className={`w-full bg-emerald-500 text-white hover:bg-emerald-600 ${className || ""}`}>
        <MessageCircle className="mr-2 h-4 w-4" />
        WhatsApp
      </Button>
    </a>
  )
}
