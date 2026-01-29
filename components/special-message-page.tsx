'use client'

import { useEffect, useState } from 'react'
import { Heart, Sparkles, Star, Mail } from 'lucide-react'
import Image from 'next/image'

export function SpecialMessagePage({ onCutCake }: { onCutCake: () => void }) {
  const [showContent, setShowContent] = useState(false)
  const [envelopeOpened, setEnvelopeOpened] = useState(false)

  useEffect(() => {
    setTimeout(() => setShowContent(true), 500)
  }, [])

  return (
    <div className="relative overflow-hidden bg-background">
      {/* Floating elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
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
      <div className="fixed top-1/3 left-1/4 w-96 h-96 bg-primary/15 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="fixed bottom-1/3 right-1/4 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse pointer-events-none" />

      {/* Content wrapper - scrollable */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        {/* Envelope before opening */}
        {!envelopeOpened && (
          <div
            className={`transition-all duration-1000 transform ${
              showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <button
              onClick={() => setEnvelopeOpened(true)}
              className="relative z-50 flex flex-col items-center gap-4 cursor-pointer group"
            >
              {/* Envelope image */}
              <div className="relative group-hover:scale-105 transition-transform duration-300">
                <Image
                  src="/images/envelope.png"
                  alt="Love letter envelope"
                  width={600}
                  height={450}
                  className="w-96 h-auto"
                  priority
                />
              </div>

              {/* Text prompt */}
              <p className="text-foreground font-semibold text-center group-hover:text-primary transition-colors">
                Click to open
              </p>

              {/* Decorative hearts around envelope */}
              <div className="flex items-center justify-center gap-2 mt-4">
                {[...Array(3)].map((_, i) => (
                  <Heart
                    key={i}
                    className="text-primary/40 fill-primary/20 animate-pulse"
                    style={{ animationDelay: `${i * 0.2}s` }}
                    size={12}
                  />
                ))}
              </div>
            </button>
          </div>
        )}

        {/* Wish message image after opening */}
        {envelopeOpened && (
          <div
            className={`transition-all duration-1000 transform ${
              envelopeOpened ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <div className="relative w-full max-w-2xl rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="/images/wish-message.png"
                alt="Birthday wish message"
                width={800}
                height={1200}
                className="w-full h-auto"
                priority
              />
            </div>

            {/* Decorative hearts at bottom of image */}
            <div className="flex items-center justify-center gap-3 mt-8 pt-6">
              {[...Array(5)].map((_, i) => (
                <Heart
                  key={i}
                  className="text-primary/60 fill-primary/40 animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                  size={14 + (i === 2 ? 6 : 0)}
                />
              ))}
            </div>
          </div>
        )}


      </div>
    </div>
  )
}
