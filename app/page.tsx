"use client"

import { useState } from "react"
import { WelcomePage } from "@/components/welcome-page"
import { LoginPage } from "@/components/login-page"
import { BirthdayPage } from "@/components/birthday-page"
import { SpecialMessagePage } from "@/components/special-message-page"
import { CakeCuttingPage } from "@/components/cake-cutting-page"

export default function Home() {
  const [showLogin, setShowLogin] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showSpecialMessage, setShowSpecialMessage] = useState(false)
  const [showCakePage, setShowCakePage] = useState(false)

  if (!showLogin) {
    return <WelcomePage onImageClick={() => setShowLogin(true)} />
  }

  if (!isAuthenticated) {
    return <LoginPage onSuccess={() => setIsAuthenticated(true)} />
  }

  if (showSpecialMessage) {
    return (
      <div className="relative">
        <SpecialMessagePage onCutCake={() => setShowCakePage(true)} />
        <button
          onClick={() => setShowSpecialMessage(false)}
          className="fixed bottom-8 left-8 z-50 glass-strong hover:glass-stronger px-6 py-3 rounded-full font-semibold text-foreground transition-all duration-300 hover:scale-105"
        >
          Go Back
        </button>
      </div>
    )
  }

  if (showCakePage) {
    return (
      <div className="relative">
        <CakeCuttingPage />
        <button
          onClick={() => setShowCakePage(false)}
          className="fixed bottom-8 left-8 z-50 glass-strong hover:glass-stronger px-6 py-3 rounded-full font-semibold text-foreground transition-all duration-300 hover:scale-105"
        >
          Go Back
        </button>
        <button
          onClick={() => setShowSpecialMessage(true)}
          className="fixed bottom-8 right-8 z-50 glass-strong hover:glass-stronger px-6 py-3 rounded-full font-semibold text-foreground transition-all duration-300 hover:scale-105"
        >
          Read Wish
        </button>
      </div>
    )
  }

  return (
    <div className="relative">
      <BirthdayPage onNextClick={() => setShowCakePage(true)} />
      <button
        onClick={() => setShowSpecialMessage(true)}
        className="fixed bottom-8 right-8 z-50 glass-strong hover:glass-stronger px-6 py-3 rounded-full font-semibold text-foreground transition-all duration-300 hover:scale-105"
      >
        Read Wish
      </button>
    </div>
  )
}
