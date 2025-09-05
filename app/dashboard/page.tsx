'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { MapPin } from "lucide-react"
import UploadBook from "@/components/uploadBookComp"

type PageProps = { params: { id: string } }


export default function UploadBookPage({ params }: PageProps) {


  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 pb-16">
        {/* Hero */}
        <section className="relative mb-6 mt-6 rounded-lg border bg-gradient-to-b from-slate-900 to-slate-800 p-6 text-white">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <h1 className="text-balance text-2xl font-semibold leading-tight md:text-4xl">Post your Book</h1>
              <div className="flex items-center gap-3">
                <Badge variant="destructive">Make sure to fill correctly!</Badge>
              </div>
              <Separator className="my-3 bg-white/20" />
              <p className="text-sm text-zinc-200">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
          </div>
        </section>

        {/* Content Grid */}
        <div className="grid gap-6">
          {/* Left: Image + Specs */}
          <div className="space-y-6 col-span-8">
            <Card>
              <CardContent className="p-4">
                    <UploadBook />
              </CardContent>
            </Card>

          </div>

        </div>
      </main>
      <SiteFooter />
    </>
  )
}



