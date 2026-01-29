"use client"

import type React from "react"

import { useEffect, useState, useRef } from "react"
import { Heart, Sparkles } from "lucide-react"

export function CakeCuttingPage() {
  const [showContent, setShowContent] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [cakeSliced, setCakeSliced] = useState(false)
  const [sliceOffset, setSliceOffset] = useState(0)
  const cakeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setTimeout(() => setShowContent(true), 500)
  }, [])

  useEffect(() => {
    if (cakeSliced) {
      let offset = 0
      const interval = setInterval(() => {
        offset += 2
        setSliceOffset(offset)
        if (offset >= 80) clearInterval(interval)
      }, 20)
      return () => clearInterval(interval)
    }
  }, [cakeSliced])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setMousePos({ x: e.clientX, y: e.clientY })
  }

  const handleCakeCut = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cakeSliced || cakeRef.current === null) return

    const cakeRect = cakeRef.current.getBoundingClientRect()
    const isOverCake =
      e.clientX >= cakeRect.left &&
      e.clientX <= cakeRect.right &&
      e.clientY >= cakeRect.top &&
      e.clientY <= cakeRect.bottom

    if (isOverCake) {
      setCakeSliced(true)
      
      // Play cutting sound effect
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      const now = audioContext.currentTime
      
      // Create a swoosh/cutting sound
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      
      oscillator.frequency.setValueAtTime(200, now)
      oscillator.frequency.exponentialRampToValueAtTime(50, now + 0.15)
      
      gainNode.gain.setValueAtTime(0.3, now)
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.15)
      
      oscillator.start(now)
      oscillator.stop(now + 0.15)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-background cursor-none" onMouseMove={handleMouseMove}>
      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => {
          const icons = [Heart, Sparkles]
          const Icon = icons[i % 2]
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
              size={10 + Math.random() * 20}
            />
          )
        })}
      </div>

      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/15 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse" />

      {/* Custom knife cursor */}
      <div
        className="fixed pointer-events-none z-50 select-none"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          transform: "translate(-50%, -50%) rotate(-45deg)",
        }}
      >
        <div className="text-3xl">🔪</div>
      </div>

      {/* Main content */}
      <div
        className={`relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12 transition-all duration-1000 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        {/* Text above cake */}
        <div className="mb-8 max-w-3xl">
          <p className="font-serif text-3xl md:text-4xl text-primary text-center text-balance leading-relaxed">
            wangi tandha wetta matay idhayalum wetti tholai
          </p>
        </div>

        {/* Cake container */}
        <div ref={cakeRef} className="relative w-64 h-80 mb-8 cursor-crosshair" onClick={handleCakeCut}>
          <div className="relative w-full h-full">
            {/* Left slice - moves left */}
            <div
              className="absolute inset-0 transition-all duration-700 ease-out"
              style={{
                transform: `translateX(${-sliceOffset}px)`,
                clipPath: "polygon(0 0, 50% 0, 50% 100%, 0 100%)",
              }}
            >
              <svg viewBox="0 0 200 300" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                {/* Bottom layer */}
                <ellipse cx="100" cy="240" rx="90" ry="25" fill="#8B5A3C" opacity="0.9" />
                <rect x="10" y="160" width="180" height="80" fill="#A0522D" />
                <ellipse cx="100" cy="160" rx="90" ry="25" fill="#CD853F" />

                {/* Middle layer */}
                <ellipse cx="100" cy="140" rx="75" ry="22" fill="#8B5A3C" opacity="0.9" />
                <rect x="25" y="80" width="150" height="60" fill="#A0522D" />
                <ellipse cx="100" cy="80" rx="75" ry="22" fill="#CD853F" />

                {/* Top layer */}
                <ellipse cx="100" cy="60" rx="60" ry="20" fill="#8B5A3C" opacity="0.9" />
                <rect x="40" y="20" width="120" height="40" fill="#A0522D" />
                <ellipse cx="100" cy="20" rx="60" ry="20" fill="#CD853F" />

                {/* Frosting details */}
                <circle cx="70" cy="120" r="8" fill="#FFB6C1" opacity="0.7" />
                <circle cx="130" cy="140" r="8" fill="#FFB6C1" opacity="0.7" />
                <circle cx="100" cy="100" r="6" fill="#FFC0CB" opacity="0.8" />

                {/* Candles */}
                <rect x="85" y="-10" width="6" height="35" fill="#FF6347" />
                <rect x="110" y="0" width="6" height="25" fill="#FF6347" />
                <polygon points="88,0 91,-8 94,0" fill="#FFD700" />
                <polygon points="113,5 116,-3 119,5" fill="#FFD700" />
              </svg>
            </div>

            {/* Right slice - moves right */}
            <div
              className="absolute inset-0 transition-all duration-700 ease-out"
              style={{
                transform: `translateX(${sliceOffset}px)`,
                clipPath: "polygon(50% 0, 100% 0, 100% 100%, 50% 100%)",
              }}
            >
              <svg viewBox="0 0 200 300" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                {/* Bottom layer */}
                <ellipse cx="100" cy="240" rx="90" ry="25" fill="#8B5A3C" opacity="0.9" />
                <rect x="10" y="160" width="180" height="80" fill="#A0522D" />
                <ellipse cx="100" cy="160" rx="90" ry="25" fill="#CD853F" />

                {/* Middle layer */}
                <ellipse cx="100" cy="140" rx="75" ry="22" fill="#8B5A3C" opacity="0.9" />
                <rect x="25" y="80" width="150" height="60" fill="#A0522D" />
                <ellipse cx="100" cy="80" rx="75" ry="22" fill="#CD853F" />

                {/* Top layer */}
                <ellipse cx="100" cy="60" rx="60" ry="20" fill="#8B5A3C" opacity="0.9" />
                <rect x="40" y="20" width="120" height="40" fill="#A0522D" />
                <ellipse cx="100" cy="20" rx="60" ry="20" fill="#CD853F" />

                {/* Frosting details */}
                <circle cx="70" cy="120" r="8" fill="#FFB6C1" opacity="0.7" />
                <circle cx="130" cy="140" r="8" fill="#FFB6C1" opacity="0.7" />
                <circle cx="100" cy="100" r="6" fill="#FFC0CB" opacity="0.8" />

                {/* Candles */}
                <rect x="85" y="-10" width="6" height="35" fill="#FF6347" />
                <rect x="110" y="0" width="6" height="25" fill="#FF6347" />
                <polygon points="88,0 91,-8 94,0" fill="#FFD700" />
                <polygon points="113,5 116,-3 119,5" fill="#FFD700" />
              </svg>
            </div>
          </div>

          {cakeSliced && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-6xl animate-bounce">🎉</div>
              <div
                className="absolute text-5xl animate-bounce"
                style={{ animationDelay: "0.2s", left: "20%", top: "20%" }}
              >
                ✨
              </div>
              <div
                className="absolute text-5xl animate-bounce"
                style={{ animationDelay: "0.4s", right: "20%", bottom: "20%" }}
              >
                💕
              </div>
            </div>
          )}
        </div>

        {/* Instruction text */}
        <div className="glass-strong rounded-2xl p-6 max-w-2xl text-center">
          <p className="text-lg md:text-xl text-foreground mb-2">Make a wish and cut the cake!</p>
          <p className="text-primary font-serif text-lg">
            {cakeSliced ? "Cake sliced! Enjoy your special moment! 🎂" : "Click on the cake to cut it with your knife"}
          </p>
        </div>
      </div>
    </div>
  )
}
