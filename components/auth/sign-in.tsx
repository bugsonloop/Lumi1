"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "motion/react"
import { Eye, EyeOff, Sparkles, Heart, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface SignInProps {
  onSignUp: () => void
  onSignIn: () => void
  onBack?: () => void
}

function FlyingHeart({
  delay,
  duration,
  startX,
  size,
}: { delay: number; duration: number; startX: number; size: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${startX}%`, bottom: -30 }}
      initial={{ y: 0, opacity: 0 }}
      animate={{
        y: [0, -900],
        opacity: [0, 0.7, 0.5, 0],
        x: [0, Math.random() * 80 - 40],
        rotate: [0, 20, -20, 10],
      }}
      transition={{
        duration,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeOut",
      }}
    >
      <Heart className="text-primary fill-primary/60" style={{ width: size, height: size }} />
    </motion.div>
  )
}

function GlassElement({
  children,
  className,
  delay,
}: { children: React.ReactNode; className?: string; delay: number }) {
  return (
    <motion.div
      className={`glass-card rounded-2xl flex items-center justify-center ${className}`}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
    >
      {children}
    </motion.div>
  )
}

export default function SignIn({ onSignUp, onSignIn, onBack }: SignInProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [studentId, setStudentId] = useState("")
  const [password, setPassword] = useState("")
  const [hearts, setHearts] = useState<{ id: number; delay: number; duration: number; startX: number; size: number }[]>(
    [],
  )

  useEffect(() => {
    const generatedHearts = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      delay: Math.random() * 6,
      duration: 5 + Math.random() * 5,
      startX: Math.random() * 100,
      size: 14 + Math.random() * 22,
    }))
    setHearts(generatedHearts)
  }, [])

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center p-4">
      <motion.div
        className="absolute top-0 left-0 w-80 h-80 rounded-full bg-primary/20 blur-[100px]"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-secondary/20 blur-[120px]"
        animate={{
          x: [0, -40, 0],
          y: [0, -50, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full bg-accent/15 blur-[80px]"
        animate={{ scale: [1, 1.4, 1] }}
        transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 overflow-hidden">
        {hearts.map((heart) => (
          <FlyingHeart key={heart.id} {...heart} />
        ))}
      </div>

      <GlassElement className="absolute top-16 right-8 w-14 h-14" delay={0.3}>
        <Heart className="w-7 h-7 text-primary fill-primary/50" />
      </GlassElement>
      <GlassElement className="absolute bottom-24 left-6 w-12 h-12" delay={0.5}>
        <Sparkles className="w-6 h-6 text-secondary" />
      </GlassElement>
      <GlassElement className="absolute top-1/4 left-8 w-10 h-10" delay={0.7}>
        <Heart className="w-5 h-5 text-accent fill-accent/50" />
      </GlassElement>

      {/* Back button */}
      {onBack && (
        <motion.button
          onClick={onBack}
          className="absolute top-6 left-6 z-20 p-2 glass-card rounded-full"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </motion.button>
      )}

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass-card rounded-3xl p-8 shadow-2xl">
          {/* Logo */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary mb-4"
              whileHover={{ scale: 1.1, rotate: 10 }}
              whileTap={{ scale: 0.95 }}
            >
              <Heart className="w-8 h-8 text-primary-foreground fill-primary-foreground" />
            </motion.div>
            <h1 className="text-3xl font-bold text-foreground tracking-tight">Welcome Back</h1>
            <p className="text-muted-foreground text-sm mt-1">Sign in to continue your journey</p>
          </motion.div>

          {/* Form */}
          <motion.form
            className="space-y-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            onSubmit={(e) => {
              e.preventDefault()
              onSignIn()
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="studentId" className="text-foreground font-medium">
                Student ID
              </Label>
              <motion.div whileFocus={{ scale: 1.01 }}>
                <Input
                  id="studentId"
                  type="text"
                  placeholder="Enter your student ID"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="h-12 bg-card/50 border-border focus:border-primary focus:ring-primary/20 rounded-xl text-foreground placeholder:text-muted-foreground"
                />
              </motion.div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground font-medium">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 bg-card/50 border-border focus:border-primary focus:ring-primary/20 rounded-xl pr-12 text-foreground placeholder:text-muted-foreground"
                />
                <motion.button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </motion.button>
              </div>
            </div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-primary-foreground font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Sign In
              </Button>
            </motion.div>
          </motion.form>

          {/* Sign up link */}
          <motion.div
            className="mt-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-muted-foreground text-sm">
              Not registered yet?{" "}
              <motion.button
                onClick={onSignUp}
                className="text-primary font-semibold hover:text-secondary transition-colors underline underline-offset-2"
                whileHover={{ scale: 1.05 }}
              >
                Sign Up
              </motion.button>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
