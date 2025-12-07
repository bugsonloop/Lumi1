"use client"

import { useState } from "react"
import { motion, useMotionValue, useTransform, type PanInfo } from "motion/react"
import { Heart, X, Star, Sparkles } from "lucide-react"
import ItsAMatch from "./its-a-match"

const MATCHES = [
  {
    id: 1,
    name: "Maya Gurung",
    age: 21,
    bio: "Coffee lover | Photography enthusiast | Looking for deep conversations",
    photo: "/beautiful-nepali-girl-college-student-portrait-smi.jpg",
    vibes: ["Romantic & Warm", "Creative & Artsy"],
  },
  {
    id: 2,
    name: "Rohan KC",
    age: 23,
    bio: "Engineering student by day, guitarist by night",
    photo: "/handsome-nepali-guy-musician-college-student-portr.jpg",
    vibes: ["Creative & Artsy", "Party & Social"],
  },
  {
    id: 3,
    name: "Anisha Rai",
    age: 20,
    bio: "Bookworm | Cat mom | Seeking genuine connections",
    photo: "/cute-nepali-woman-reader-glasses-sweet-smile-portr.jpg",
    vibes: ["Soft & Calm", "Academic & Nerdy"],
  },
]

interface MatchPageProps {
  onNavigateToChat?: (user: { name: string; photo: string }) => void
}

function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating hearts */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`heart-${i}`}
          className="absolute text-primary/20"
          initial={{
            x: Math.random() * 100 + "%",
            y: "110%",
            rotate: Math.random() * 30 - 15,
          }}
          animate={{
            y: "-10%",
            rotate: Math.random() * 60 - 30,
          }}
          transition={{
            duration: 8 + Math.random() * 6,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 1.2,
            ease: "linear",
          }}
          style={{ left: `${10 + i * 12}%` }}
        >
          <Heart className="w-6 h-6 fill-current" style={{ opacity: 0.3 + Math.random() * 0.3 }} />
        </motion.div>
      ))}

      {/* Cute cupid in corner */}
      <motion.div
        className="absolute top-20 right-4 opacity-20"
        animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
      >
        <svg width="50" height="50" viewBox="0 0 100 100" className="text-primary">
          <circle cx="50" cy="35" r="18" fill="currentColor" opacity="0.8" />
          <ellipse cx="50" cy="65" rx="15" ry="20" fill="currentColor" opacity="0.8" />
          <ellipse cx="30" cy="40" rx="12" ry="8" fill="currentColor" opacity="0.5" transform="rotate(-30 30 40)" />
          <ellipse cx="70" cy="40" rx="12" ry="8" fill="currentColor" opacity="0.5" transform="rotate(30 70 40)" />
          <circle cx="45" cy="32" r="3" fill="white" />
          <circle cx="55" cy="32" r="3" fill="white" />
          <path d="M 45 42 Q 50 46 55 42" stroke="white" strokeWidth="2" fill="none" />
          <circle cx="50" cy="22" r="8" fill="#FFD700" opacity="0.6" />
        </svg>
      </motion.div>

      {/* Connecting lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <motion.path
          d="M 20 100 Q 80 200 150 150 T 300 200"
          stroke="url(#connectGradient)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        />
        <motion.path
          d="M 350 50 Q 280 150 200 100 T 50 180"
          stroke="url(#connectGradient)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse", delay: 1 }}
        />
        <defs>
          <linearGradient id="connectGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E64398" />
            <stop offset="100%" stopColor="#F172A1" />
          </linearGradient>
        </defs>
      </svg>

      {/* Glass orbs */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-white/10 to-primary/10 backdrop-blur-sm border border-white/20"
          style={{ left: `${15 + i * 25}%`, top: `${20 + (i % 2) * 50}%` }}
          animate={{
            y: [0, -15, 0],
            scale: [1, 1.05, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 5 + i, repeat: Number.POSITIVE_INFINITY, delay: i * 0.8 }}
        />
      ))}
    </div>
  )
}

export default function MatchPage({ onNavigateToChat }: MatchPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [exitX, setExitX] = useState(0)
  const [showMatch, setShowMatch] = useState(false)
  const [matchedPerson, setMatchedPerson] = useState<(typeof MATCHES)[0] | null>(null)

  const x = useMotionValue(0)
  const rotate = useTransform(x, [-200, 200], [-15, 15])
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0.5, 1, 1, 1, 0.5])

  const likeOpacity = useTransform(x, [0, 100], [0, 1])
  const nopeOpacity = useTransform(x, [-100, 0], [1, 0])

  const checkForMatch = () => {
    return Math.random() < 0.4
  }

  const handleLike = () => {
    const currentMatch = MATCHES[currentIndex]
    setExitX(300)

    if (checkForMatch()) {
      setMatchedPerson(currentMatch)
      setTimeout(() => {
        setShowMatch(true)
      }, 300)
    }

    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % MATCHES.length)
      setExitX(0)
    }, 200)
  }

  const handlePass = () => {
    setExitX(-300)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % MATCHES.length)
      setExitX(0)
    }, 200)
  }

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > 100) {
      handleLike()
    } else if (info.offset.x < -100) {
      handlePass()
    }
  }

  const currentMatch = MATCHES[currentIndex]

  return (
    <div className="h-full flex flex-col relative overflow-hidden">
      <FloatingElements />

      {/* Header */}
      <motion.div
        className="text-center py-3 relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">Match</h1>
          <Sparkles className="w-5 h-5 text-primary" />
        </div>
        <p className="text-muted-foreground text-sm">Swipe right if you vibe</p>
      </motion.div>

      <div className="flex-1 relative flex items-center justify-center px-4 pb-2">
        {/* Background cards for stack effect */}
        <div className="absolute w-full max-w-[340px] aspect-[3/4] rounded-3xl bg-card/30 transform rotate-6 scale-[0.92]" />
        <div className="absolute w-full max-w-[340px] aspect-[3/4] rounded-3xl bg-card/50 transform -rotate-3 scale-[0.96]" />

        <motion.div
          className="relative w-full max-w-[340px] aspect-[3/4] cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          style={{ x, rotate, opacity }}
          onDragEnd={handleDragEnd}
          animate={{ x: exitX }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <div className="w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-card relative bg-card">
            <img
              src={currentMatch.photo || "/placeholder.svg"}
              alt={currentMatch.name}
              className="w-full h-full object-cover"
              style={{ objectPosition: "center 25%" }}
            />

            {/* Like indicator */}
            <motion.div
              style={{ opacity: likeOpacity }}
              className="absolute top-6 left-4 px-4 py-2 bg-green-500/90 rounded-xl border-4 border-green-400 rotate-[-20deg] shadow-lg backdrop-blur-sm"
            >
              <span className="text-white font-bold text-lg flex items-center gap-2">
                <Heart className="w-5 h-5 fill-white" /> LIKE
              </span>
            </motion.div>

            {/* Nope indicator */}
            <motion.div
              style={{ opacity: nopeOpacity }}
              className="absolute top-6 right-4 px-4 py-2 bg-red-500/90 rounded-xl border-4 border-red-400 rotate-[20deg] shadow-lg backdrop-blur-sm"
            >
              <span className="text-white font-bold text-lg flex items-center gap-2">
                <X className="w-5 h-5" /> NOPE
              </span>
            </motion.div>

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-4 pt-20">
              <h2 className="text-xl font-bold text-white">
                {currentMatch.name}, {currentMatch.age}
              </h2>
              <p className="text-white/80 text-sm mt-1 line-clamp-2">{currentMatch.bio}</p>
              <div className="flex gap-2 mt-2 flex-wrap">
                {currentMatch.vibes.map((vibe) => (
                  <span
                    key={vibe}
                    className="px-2 py-0.5 bg-primary/40 backdrop-blur-sm rounded-full text-xs text-white border border-primary/50"
                  >
                    {vibe}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-center gap-5 py-3 relative z-10">
        <motion.button
          whileHover={{ scale: 1.15, y: -4 }}
          whileTap={{ scale: 0.85, rotate: -10 }}
          onClick={handlePass}
          className="w-12 h-12 rounded-full glass-card border-2 border-red-400 flex items-center justify-center shadow-xl"
        >
          <X className="w-6 h-6 text-red-500" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.2, y: -6, rotate: 5 }}
          whileTap={{ scale: 0.85 }}
          className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-2xl"
        >
          <Star className="w-7 h-7 text-primary-foreground" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.15, y: -4 }}
          whileTap={{ scale: 0.85, rotate: 10 }}
          onClick={handleLike}
          className="w-12 h-12 rounded-full glass-card border-2 border-green-400 flex items-center justify-center shadow-xl"
        >
          <Heart className="w-6 h-6 text-green-500 fill-green-500" />
        </motion.button>
      </div>

      {/* It's a Match Modal */}
      <ItsAMatch
        isOpen={showMatch}
        onClose={() => setShowMatch(false)}
        onSendMessage={() => {
          setShowMatch(false)
          if (matchedPerson) {
            onNavigateToChat?.({ name: matchedPerson.name, photo: matchedPerson.photo })
          }
        }}
        currentUser={{
          name: "You",
          photo: "/nepali-college-student-selfie-portrait.jpg",
        }}
        matchedUser={{
          name: matchedPerson?.name || "",
          photo: matchedPerson?.photo || "",
        }}
      />
    </div>
  )
}
