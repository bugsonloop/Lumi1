"use client"

import { useState } from "react"
import HomePage from "@/components/landing/home-page"
import SignIn from "@/components/auth/sign-in"
import SignUp from "@/components/auth/sign-up"
import MainApp from "@/components/app/main-app"

export default function Home() {
  const [view, setView] = useState<"home" | "signin" | "signup" | "app">("home")

  if (view === "app") {
    return <MainApp onLogout={() => setView("home")} />
  }

  if (view === "signup") {
    return <SignUp onBack={() => setView("signin")} onComplete={() => setView("app")} />
  }

  if (view === "signin") {
    return <SignIn onSignUp={() => setView("signup")} onSignIn={() => setView("app")} onBack={() => setView("home")} />
  }

  return <HomePage onGetStarted={() => setView("signup")} onSignIn={() => setView("signin")} />
}
