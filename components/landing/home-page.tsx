"use client"

import { useState, useEffect } from "react"
import { motion } from "motion/react"
import { Heart, Sparkles, Users, MessageCircle, Zap, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HomePageProps {
  onGetStarted: () => void
  onSignIn: () => void
}

// Floating heart component
function FloatingHeart({
  delay,
  duration,
  startX,
  size,
}: { delay: number; duration: number; startX: number; size: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${startX}%`, bottom: -50 }}
      initial={{ y: 0, opacity: 0, scale: 0 }}
      animate={{
        y: [0, -800, -1200],
        opacity: [0, 0.8, 0.6, 0],
        scale: [0.5, 1, 0.8],
        x: [0, Math.random() * 100 - 50, Math.random() * 150 - 75],
        rotate: [0, 15, -15, 10, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeOut",
      }}
    >
      <Heart
        className="text-primary fill-primary"
        style={{ width: size, height: size, filter: "drop-shadow(0 0 8px rgba(230, 67, 152, 0.5))" }}
      />
    </motion.div>
  )
}

// Floating person silhouette in glass card
function FloatingPerson({
  delay,
  x,
  y,
  name,
  emoji,
}: { delay: number; x: number; y: number; name: string; emoji: string }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: [0, 1, 1, 0],
        scale: [0.8, 1, 1, 0.9],
        y: [0, -20, -10, 0],
      }}
      transition={{
        duration: 8,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    >
      <div className="glass-card px-4 py-3 rounded-2xl flex items-center gap-3 shadow-xl">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-lg">
          {emoji}
        </div>
        <div>
          <p className="text-foreground text-sm font-medium">{name}</p>
          <p className="text-muted-foreground text-xs">Online now</p>
        </div>
        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
      </div>
    </motion.div>
  )
}

// Connection line animation
function ConnectionLine({ delay }: { delay: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: "20%", top: "30%" }}
      initial={{ opacity: 0, pathLength: 0 }}
      animate={{ opacity: [0, 0.5, 0], pathLength: [0, 1, 1] }}
      transition={{ duration: 4, delay, repeat: Number.POSITIVE_INFINITY }}
    >
      <svg width="200" height="100" viewBox="0 0 200 100" className="overflow-visible">
        <motion.path
          d="M0,50 Q50,0 100,50 T200,50"
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1] }}
          transition={{ duration: 3, delay, repeat: Number.POSITIVE_INFINITY }}
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E64398" />
            <stop offset="100%" stopColor="#F172A1" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  )
}

// Sparkle element
function Sparkle({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ opacity: 0, scale: 0, rotate: 0 }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0, 1.5, 0],
        rotate: [0, 180],
      }}
      transition={{ duration: 2, delay, repeat: Number.POSITIVE_INFINITY }}
    >
      <Sparkles className="w-4 h-4 text-accent" />
    </motion.div>
  )
}

export default function HomePage({ onGetStarted, onSignIn }: HomePageProps) {
  const [hearts, setHearts] = useState<{ id: number; delay: number; duration: number; startX: number; size: number }[]>(
    [],
  )

  useEffect(() => {
    const generatedHearts = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 6,
      startX: Math.random() * 100,
      size: 16 + Math.random() * 28,
    }))
    setHearts(generatedHearts)
  }, [])

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px]"
          animate={{
            x: [0, 100, 50, 0],
            y: [0, 50, 100, 0],
            scale: [1, 1.2, 1, 1],
          }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-secondary/20 blur-[100px]"
          animate={{
            x: [0, -80, -40, 0],
            y: [0, -60, -120, 0],
            scale: [1, 1.3, 1.1, 1],
          }}
          transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent/15 blur-[80px]"
          animate={{
            scale: [1, 1.4, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      </div>

      {/* Flying hearts */}
      <div className="absolute inset-0 overflow-hidden">
        {hearts.map((heart) => (
          <FloatingHeart key={heart.id} {...heart} />
        ))}
      </div>

      {/* Floating people cards */}
      <FloatingPerson delay={0} x={5} y={15} name="Priya S." emoji="👩" />
      <FloatingPerson delay={2} x={75} y={20} name="Rohan K." emoji="👨" />
      <FloatingPerson delay={4} x={10} y={55} name="Maya G." emoji="💁‍♀️" />
      <FloatingPerson delay={6} x={70} y={65} name="Arun T." emoji="🧑" />

      {/* Connection lines */}
      <ConnectionLine delay={0} />
      <ConnectionLine delay={2} />

      {/* Sparkles */}
      {[...Array(12)].map((_, i) => (
        <Sparkle key={i} x={Math.random() * 100} y={Math.random() * 100} delay={i * 0.5} />
      ))}

      {/* Glass morphism decorative elements */}
      <motion.div
        className="absolute top-20 right-10 w-20 h-20 glass-card rounded-full flex items-center justify-center"
        animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        <Heart className="w-10 h-10 text-primary fill-primary/50" />
      </motion.div>

      <motion.div
        className="absolute bottom-32 left-8 w-16 h-16 glass-card rounded-2xl flex items-center justify-center"
        animate={{ y: [0, 10, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 }}
      >
        <Users className="w-8 h-8 text-secondary" />
      </motion.div>

      <motion.div
        className="absolute top-1/3 left-16 w-14 h-14 glass-card rounded-xl flex items-center justify-center"
        animate={{ y: [0, -12, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
      >
        <MessageCircle className="w-7 h-7 text-accent" />
      </motion.div>

      <motion.div
        className="absolute bottom-48 right-16 w-12 h-12 glass-card rounded-lg flex items-center justify-center"
        animate={{ y: [0, 8, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.5 }}
      >
        <Zap className="w-6 h-6 text-primary" />
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-12">
        {/* Logo and title */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary mb-6 shadow-2xl"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            whileHover={{ scale: 1.1, rotate: 10 }}
          >
            <Heart className="w-10 h-10 text-primary-foreground fill-primary-foreground" />
          </motion.div>

          <motion.h1
            className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            LUMI
          </motion.h1>

          <motion.p
            className="text-muted-foreground text-lg max-w-sm mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Where college memories become lifelong connections
          </motion.p>
        </motion.div>

        {/* Feature pills */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12 max-w-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          {["Find Your Vibe", "Make Friends", "Play Games", "Fall in Love"].map((feature, i) => (
            <motion.span
              key={feature}
              className="glass-card px-4 py-2 rounded-full text-sm font-medium text-foreground"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              whileHover={{ scale: 1.05, y: -2 }}
            >
              {feature}
            </motion.span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col gap-4 w-full max-w-xs"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Button
              onClick={onGetStarted}
              className="w-full h-14 bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-primary-foreground font-semibold rounded-2xl shadow-xl text-lg group"
            >
              Get Started
              <motion.span
                className="ml-2 inline-block"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.span>
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={onSignIn}
              variant="outline"
              className="w-full h-12 glass-card border-primary/30 text-foreground font-medium rounded-2xl hover:bg-primary/10 bg-transparent"
            >
              I already have an account
            </Button>
          </motion.div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="mt-16 grid grid-cols-3 gap-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          {[
            { value: "10K+", label: "Students" },
            { value: "5K+", label: "Matches" },
            { value: "50+", label: "Colleges" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 + i * 0.1 }}
              whileHover={{ scale: 1.1 }}
            >
              <p className="text-2xl font-bold text-primary">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
