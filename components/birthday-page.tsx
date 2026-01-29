"use client"

import { useEffect, useState } from "react"
import { Heart, Sparkles, Star, Gift, Cake, PartyPopper, ChevronDown } from "lucide-react"
import Image from "next/image"

export function BirthdayPage({ onNextClick }: { onNextClick: () => void }) {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    setTimeout(() => setShowContent(true), 500)
  }, [])

  return (
    <div className="min-h-screen relative overflow-hidden bg-background">
      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => {
          const icons = [Heart, Star, Sparkles]
          const Icon = icons[i % 3]
          return (
            <Icon
              key={i}
              className="absolute text-primary/30 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${4 + Math.random() * 3}s`,
              }}
              size={10 + Math.random() * 25}
            />
          )
        })}
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/15 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse" />

      {/* Main content */}
      <div
        className={`relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12 transition-all duration-1000 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        {/* Party icons */}
        <div className="flex items-center gap-4 mb-6">
          <PartyPopper className="w-8 h-8 text-accent animate-bounce" />
          <Cake className="w-10 h-10 text-primary" />
          <PartyPopper className="w-8 h-8 text-accent animate-bounce" style={{ animationDelay: "0.5s" }} />
        </div>

        {/* Main card */}
        <div className="glass-strong rounded-3xl p-8 md:p-12 max-w-3xl w-full">
          <div className="space-y-8 text-base leading-relaxed">
            {/* First message */}
            <div>
              <p className="text-white mb-6">
                Daily wettikorey so konnam erakam words indaki only todayyyyyyyyy
              </p>

              <p className="text-white mb-6">
                Its almost been 2 years since I met you. you are still a small baby for me wheneverrr you get madd I see you like this
              </p>
            </div>

            {/* Image */}
            <div className="flex justify-center my-8">
              <div className="relative w-full max-w-sm h-64 rounded-2xl overflow-hidden glass-strong">
                <Image
                  src="/images/sad-cat.png"
                  alt="When you get mad"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Bottom decoration */}
            <div className="flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary/50" />
              <Gift className="w-5 h-5 text-accent" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary/50" />
            </div>
          </div>

          {/* Next button */}
          <button
            onClick={onNextClick}
            className="w-full mt-8 glass-strong hover:glass-stronger px-6 py-3 rounded-full font-semibold text-foreground transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <span>Read More</span>
            <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Bottom decoration */}
        <div className="mt-8 flex items-center gap-2">
          {[...Array(5)].map((_, i) => (
            <Heart
              key={i}
              className="text-primary fill-primary/50 animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
              size={16 + (i === 2 ? 8 : 0)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
