"use client"

import type React from "react"

import { useState } from "react"
import { Heart, Sparkles } from "lucide-react"

interface LoginPageProps {
  onSuccess: () => void
}

export function LoginPage({ onSuccess }: LoginPageProps) {
  const [answer, setAnswer] = useState("")
  const [error, setError] = useState(false)
  const [showHint, setShowHint] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (answer.toLowerCase().trim() === "pora") {
      onSuccess()
    } else {
      setError(true)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAnswer(e.target.value)
    if (error) setError(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-primary/30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
            size={12 + Math.random() * 20}
          />
        ))}
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/15 rounded-full blur-3xl" />

      {/* Main card */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="glass-strong rounded-3xl p-8 md:p-10 animate-pulse-glow">
          {/* Decorative sparkles */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <Heart className="w-16 h-16 text-primary fill-primary/30" />
              <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-accent animate-pulse" />
            </div>
          </div>

          {/* Title */}
          <h1 className="font-serif text-3xl md:text-4xl text-center text-foreground mb-2 text-balance">
            Who are you to me?
          </h1>

          {/* Updated subtitle text */}
          <p className="text-center text-muted-foreground mb-8 text-sm">Only you know the asnwer 🌚</p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <input
                type="text"
                value={answer}
                onChange={handleInputChange}
                placeholder="Enter the secret word..."
                className={`w-full px-6 py-4 rounded-2xl glass text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300 text-center text-lg ${
                  error ? "ring-2 ring-red-400 animate-shake" : ""
                }`}
              />
            </div>

            {/* Hint section */}
            <div className="text-center">
              <button
                type="button"
                onClick={() => setShowHint(!showHint)}
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Need a hint? ✨
              </button>
              {showHint && (
                <div className="mt-3 glass rounded-xl py-3 px-4">
                  <span className="text-4xl">🌚</span>
                </div>
              )}
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium text-lg hover:opacity-90 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/25"
            >
              Enter
            </button>
          </form>

          {error && <p className="text-center text-red-400 mt-4 text-sm animate-pulse">Pandi yosi olunga</p>}
        </div>
      </div>

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
      `}</style>
    </div>
  )
}
