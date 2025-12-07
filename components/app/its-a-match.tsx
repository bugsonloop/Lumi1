"use client"

import { motion, AnimatePresence } from "motion/react"
import { Heart, MessageCircle, X, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

interface ItsAMatchProps {
  isOpen: boolean
  onClose: () => void
  onSendMessage: () => void
  currentUser: {
    name: string
    photo: string
  }
  matchedUser: {
    name: string
    photo: string
  }
}

// Animated Cupid component with bow shooting animation
function Cupid() {
  const [hasShot, setHasShot] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setHasShot(true), 800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.div
      className="absolute top-8 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
      initial={{ y: -100, opacity: 0, scale: 0.5 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
    >
      <div className="relative">
        {/* Cupid body */}
        <motion.div
          className="relative w-24 h-24"
          animate={hasShot ? { rotate: [0, -15, 0] } : {}}
          transition={{ duration: 0.3 }}
        >
          {/* Wings */}
          <motion.div
            className="absolute -left-6 top-6"
            animate={{ rotate: [0, -10, 0, 10, 0] }}
            transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY }}
          >
            <svg width="32" height="40" viewBox="0 0 32 40" fill="none">
              <path
                d="M30 20C30 8 20 2 8 8C4 10 2 16 4 22C6 28 14 32 22 30C28 28 30 24 30 20Z"
                fill="rgba(255,255,255,0.9)"
                stroke="#F172A1"
                strokeWidth="2"
              />
              <path d="M20 16C18 12 12 10 8 14" stroke="#F172A1" strokeWidth="1.5" />
              <path d="M22 22C20 18 14 16 10 20" stroke="#F172A1" strokeWidth="1.5" />
            </svg>
          </motion.div>
          <motion.div
            className="absolute -right-6 top-6 scale-x-[-1]"
            animate={{ rotate: [0, 10, 0, -10, 0] }}
            transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY, delay: 0.1 }}
          >
            <svg width="32" height="40" viewBox="0 0 32 40" fill="none">
              <path
                d="M30 20C30 8 20 2 8 8C4 10 2 16 4 22C6 28 14 32 22 30C28 28 30 24 30 20Z"
                fill="rgba(255,255,255,0.9)"
                stroke="#F172A1"
                strokeWidth="2"
              />
              <path d="M20 16C18 12 12 10 8 14" stroke="#F172A1" strokeWidth="1.5" />
              <path d="M22 22C20 18 14 16 10 20" stroke="#F172A1" strokeWidth="1.5" />
            </svg>
          </motion.div>

          {/* Body/Dress */}
          <div className="absolute left-1/2 -translate-x-1/2 top-10 w-14 h-12 bg-gradient-to-b from-pink-200 to-pink-300 rounded-b-full border-2 border-pink-400" />

          {/* Head */}
          <div className="absolute left-1/2 -translate-x-1/2 top-2 w-12 h-12 bg-gradient-to-b from-amber-100 to-amber-200 rounded-full border-2 border-amber-300">
            {/* Face */}
            <div className="absolute top-4 left-2 w-2 h-2 bg-gray-700 rounded-full" />
            <div className="absolute top-4 right-2 w-2 h-2 bg-gray-700 rounded-full" />
            {/* Blush */}
            <div className="absolute top-5 left-0.5 w-2 h-1.5 bg-pink-300 rounded-full opacity-60" />
            <div className="absolute top-5 right-0.5 w-2 h-1.5 bg-pink-300 rounded-full opacity-60" />
            {/* Smile */}
            <motion.div
              className="absolute bottom-2.5 left-1/2 -translate-x-1/2 w-3 h-1.5 border-b-2 border-pink-400 rounded-b-full"
              animate={hasShot ? { scale: [1, 1.2, 1] } : {}}
            />
            {/* Hair/Curls */}
            <div className="absolute -top-1 left-1 w-3 h-3 bg-amber-400 rounded-full" />
            <div className="absolute -top-1 right-1 w-3 h-3 bg-amber-400 rounded-full" />
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-3 bg-amber-400 rounded-full" />
          </div>

          {/* Halo */}
          <motion.div
            className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3 border-2 border-yellow-400 rounded-full"
            animate={{ y: [0, -2, 0], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            style={{ boxShadow: "0 0 10px rgba(250, 204, 21, 0.6)" }}
          />

          {/* Arms holding bow */}
          <motion.div
            className="absolute top-12 -left-2 origin-right"
            animate={hasShot ? { rotate: [0, -30, 0] } : {}}
            transition={{ duration: 0.3 }}
          >
            <div className="w-8 h-2 bg-gradient-to-r from-amber-200 to-amber-100 rounded-full" />
          </motion.div>
          <motion.div
            className="absolute top-14 -right-2 origin-left"
            animate={hasShot ? { rotate: [0, 20, 0] } : {}}
            transition={{ duration: 0.3 }}
          >
            <div className="w-8 h-2 bg-gradient-to-l from-amber-200 to-amber-100 rounded-full" />
          </motion.div>

          {/* Bow */}
          <motion.div
            className="absolute -right-10 top-8"
            animate={hasShot ? { x: [0, 5, 0], rotate: [0, 5, 0] } : {}}
            transition={{ duration: 0.2 }}
          >
            <svg width="40" height="50" viewBox="0 0 40 50" fill="none">
              {/* Bow curve */}
              <path
                d="M35 5C35 5 40 25 35 45C35 45 20 35 20 25C20 15 35 5 35 5Z"
                fill="none"
                stroke="#B39BC8"
                strokeWidth="3"
              />
              {/* Bow string */}
              <motion.path
                d="M35 5L35 45"
                stroke="#E64398"
                strokeWidth="1.5"
                animate={hasShot ? { d: ["M35 5L20 25L35 45", "M35 5L35 45"] } : {}}
                transition={{ duration: 0.2 }}
              />
            </svg>
          </motion.div>

          {/* Arrow (shoots out) */}
          <AnimatePresence>
            {hasShot && (
              <motion.div
                className="absolute top-12 left-1/2"
                initial={{ x: 0, y: 0, rotate: 45, opacity: 1 }}
                animate={{ x: 150, y: 80, rotate: 45, opacity: [1, 1, 0] }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <svg width="60" height="8" viewBox="0 0 60 8" fill="none">
                  {/* Arrow shaft */}
                  <rect x="10" y="3" width="45" height="2" fill="#B39BC8" />
                  {/* Arrow head (heart shape) */}
                  <path d="M60 4L52 0L54 4L52 8L60 4Z" fill="#E64398" />
                  <path
                    d="M4 4C4 2 2 0 0 0C2 0 4 2 4 4C4 6 2 8 0 8C2 8 4 6 4 4Z"
                    fill="#E64398"
                    transform="translate(52, 0)"
                  />
                  {/* Feathers */}
                  <path d="M12 3L6 0L8 3L6 6L12 3" fill="#F172A1" />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  )
}

// Pouring hearts animation that triggers after cupid shoots
function PouringHearts() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(40)].map((_, i) => {
        const size = 12 + Math.random() * 20
        const startX = Math.random() * 100
        const duration = 2 + Math.random() * 2
        const delay = 0.8 + Math.random() * 1.5

        return (
          <motion.div
            key={i}
            className="absolute pointer-events-none"
            style={{ left: `${startX}%`, top: -30 }}
            initial={{ y: 0, opacity: 0, scale: 0 }}
            animate={{
              y: [0, 700],
              opacity: [0, 1, 1, 0.8, 0],
              scale: [0, 1, 1, 0.8],
              x: [0, Math.sin(i) * 50, Math.cos(i) * 30, Math.sin(i) * 40],
              rotate: [0, 360],
            }}
            transition={{
              duration,
              delay,
              ease: "easeIn",
            }}
          >
            <Heart style={{ width: size, height: size }} className="text-primary fill-primary drop-shadow-lg" />
          </motion.div>
        )
      })}
    </div>
  )
}

// Mini floating hearts around the photos
function FloatingMiniHearts() {
  return (
    <>
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{
            left: `${30 + Math.random() * 40}%`,
            top: `${40 + Math.random() * 30}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1, 0.8, 1, 0],
            opacity: [0, 1, 0.8, 1, 0],
            y: [0, -30, -20, -40, -60],
            x: [0, Math.random() * 30 - 15],
          }}
          transition={{
            duration: 3,
            delay: 1.5 + i * 0.2,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 2,
          }}
        >
          <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
        </motion.div>
      ))}
    </>
  )
}

// Exploding heart particle
function HeartParticle({ delay, angle }: { delay: number; angle: number }) {
  const distance = 150 + Math.random() * 100
  const x = Math.cos(angle) * distance
  const y = Math.sin(angle) * distance

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 pointer-events-none"
      initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
      animate={{
        x: [0, x],
        y: [0, y],
        scale: [0, 1.5, 0.8],
        opacity: [0, 1, 0],
        rotate: [0, 360],
      }}
      transition={{ duration: 1.5, delay, ease: "easeOut" }}
    >
      <Heart className="w-6 h-6 text-primary fill-primary" />
    </motion.div>
  )
}

// Confetti piece
function Confetti({ delay, x, color }: { delay: number; x: number; color: string }) {
  return (
    <motion.div
      className="absolute top-0 pointer-events-none"
      style={{ left: `${x}%` }}
      initial={{ y: -20, opacity: 0, rotate: 0 }}
      animate={{
        y: [0, 600],
        opacity: [0, 1, 1, 0],
        rotate: [0, 360, 720],
        x: [0, Math.random() * 100 - 50],
      }}
      transition={{ duration: 3, delay, ease: "easeIn" }}
    >
      <div className={`w-3 h-3 rounded-sm ${color}`} />
    </motion.div>
  )
}

export default function ItsAMatch({ isOpen, onClose, onSendMessage, currentUser, matchedUser }: ItsAMatchProps) {
  const [showParticles, setShowParticles] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setShowParticles(true)
      const timer = setTimeout(() => setShowParticles(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  const confettiColors = ["bg-primary", "bg-secondary", "bg-accent", "bg-pink-400", "bg-purple-400"]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop with blur */}
          <motion.div
            className="absolute inset-0 bg-foreground/60 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Cupid at the top */}
          <Cupid />

          {/* Pouring hearts from top */}
          <PouringHearts />

          {/* Floating mini hearts around photos */}
          <FloatingMiniHearts />

          {/* Confetti */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {showParticles &&
              [...Array(30)].map((_, i) => (
                <Confetti
                  key={i}
                  delay={i * 0.05}
                  x={Math.random() * 100}
                  color={confettiColors[i % confettiColors.length]}
                />
              ))}
          </div>

          {/* Heart explosion particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
            {showParticles &&
              [...Array(12)].map((_, i) => <HeartParticle key={i} delay={i * 0.05} angle={(i / 12) * Math.PI * 2} />)}
          </div>

          {/* Main content */}
          <motion.div
            className="relative z-10 w-full max-w-sm"
            initial={{ scale: 0.5, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 50, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            {/* Close button */}
            <motion.button
              className="absolute -top-12 right-0 p-2 glass-card rounded-full z-20"
              onClick={onClose}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-5 h-5 text-primary-foreground" />
            </motion.button>

            {/* Title */}
            <motion.div
              className="text-center mb-8"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 mb-2"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
              >
                <Sparkles className="w-8 h-8 text-primary" />
                <h1 className="text-4xl font-bold text-primary-foreground">It's a Match!</h1>
                <Sparkles className="w-8 h-8 text-primary" />
              </motion.div>
              <p className="text-primary-foreground/80">You and {matchedUser.name} liked each other</p>
            </motion.div>

            {/* Profile photos */}
            <div className="flex items-center justify-center gap-4 mb-8">
              {/* Current user photo */}
              <motion.div
                className="relative"
                initial={{ x: -100, opacity: 0, rotate: -30 }}
                animate={{ x: 0, opacity: 1, rotate: -6 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
              >
                <div className="w-32 h-32 rounded-full border-4 border-primary-foreground overflow-hidden shadow-2xl">
                  <img
                    src={currentUser.photo || "/placeholder.svg"}
                    alt={currentUser.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <motion.div
                  className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.8, type: "spring" }}
                >
                  <Heart className="w-5 h-5 text-primary-foreground fill-primary-foreground" />
                </motion.div>
              </motion.div>

              {/* Heart connector */}
              <motion.div
                className="relative"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
              >
                <motion.div
                  animate={{
                    scale: [1, 1.3, 1],
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                >
                  <Heart className="w-12 h-12 text-primary fill-primary drop-shadow-lg" />
                </motion.div>
              </motion.div>

              {/* Matched user photo */}
              <motion.div
                className="relative"
                initial={{ x: 100, opacity: 0, rotate: 30 }}
                animate={{ x: 0, opacity: 1, rotate: 6 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
              >
                <div className="w-32 h-32 rounded-full border-4 border-primary-foreground overflow-hidden shadow-2xl">
                  <img
                    src={matchedUser.photo || "/placeholder.svg"}
                    alt={matchedUser.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <motion.div
                  className="absolute -bottom-2 -left-2 w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.9, type: "spring" }}
                >
                  <Heart className="w-5 h-5 text-primary-foreground fill-primary-foreground" />
                </motion.div>
              </motion.div>
            </div>

            {/* Action buttons */}
            <motion.div
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button
                  onClick={onSendMessage}
                  className="w-full h-14 bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-primary-foreground font-semibold rounded-2xl shadow-xl text-lg"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Send a Message
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={onClose}
                  variant="outline"
                  className="w-full h-12 glass-card border-primary-foreground/30 text-primary-foreground font-medium rounded-2xl hover:bg-primary-foreground/10 bg-transparent"
                >
                  Keep Swiping
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
