"use client"

import Image from "next/image"

interface WelcomePageProps {
  onImageClick: () => void
}

export function WelcomePage({ onImageClick }: WelcomePageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/15 rounded-full blur-3xl" />

      <div
        onClick={onImageClick}
        className="cursor-pointer transition-transform duration-300 hover:scale-105 relative z-10"
      >
        <Image
          src="/images/zwrxdtcfyvhgj.png"
          alt="Hi Shuhadha"
          width={500}
          height={650}
          priority
          className="w-auto h-auto max-w-2xl"
        />
      </div>
    </div>
  )
}
