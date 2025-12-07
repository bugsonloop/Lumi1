"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Sparkles, Filter, X, Heart } from "lucide-react"

const VIBES = [
  { id: "soft", label: "Soft & Calm", icon: "🌸", color: "bg-gradient-to-br from-[#F0EBF4] to-[#F172A1]/30" },
  {
    id: "creative",
    label: "Creative & Artsy",
    icon: "🎨",
    color: "bg-gradient-to-br from-[#A1C3D1]/40 to-[#B39BC8]/40",
  },
  { id: "academic", label: "Academic & Nerdy", icon: "📚", color: "bg-gradient-to-br from-[#A1C3D1]/50 to-[#F0EBF4]" },
  { id: "adventurous", label: "Adventurous", icon: "🏔️", color: "bg-gradient-to-br from-[#A1C3D1]/60 to-[#F0EBF4]" },
  { id: "funny", label: "Funny & Chaotic", icon: "😂", color: "bg-gradient-to-br from-[#F172A1]/40 to-[#E64398]/30" },
  {
    id: "romantic",
    label: "Romantic & Warm",
    icon: "💕",
    color: "bg-gradient-to-br from-[#E64398]/30 to-[#F172A1]/40",
  },
  { id: "party", label: "Party & Social", icon: "🎉", color: "bg-gradient-to-br from-[#F172A1]/40 to-[#B39BC8]/30" },
  {
    id: "focused",
    label: "Focused & Ambitious",
    icon: "🎯",
    color: "bg-gradient-to-br from-[#B39BC8]/30 to-[#A1C3D1]/40",
  },
]

const USERS_BY_VIBE: Record<string, { name: string; photo: string; university: string }[]> = {
  soft: [
    { name: "Sabina", photo: "/beautiful-nepali-girl-college-student-portrait-smi.jpg", university: "TU" },
    { name: "Pema", photo: "/cute-nepali-woman-reader-glasses-sweet-smile-portr.jpg", university: "KU" },
  ],
  creative: [
    { name: "Bikash", photo: "/handsome-nepali-guy-musician-college-student-portr.jpg", university: "PU" },
    { name: "Shreya", photo: "/beautiful-nepali-girl-college-student-portrait-smi.jpg", university: "TU" },
  ],
  academic: [
    { name: "Ramesh", photo: "/nepali-college-student-selfie-portrait.jpg", university: "KU" },
    { name: "Nisha", photo: "/cute-nepali-woman-reader-glasses-sweet-smile-portr.jpg", university: "TU" },
  ],
  romantic: [
    { name: "Deepak", photo: "/handsome-nepali-guy-musician-college-student-portr.jpg", university: "PU" },
    { name: "Preeti", photo: "/beautiful-nepali-girl-college-student-portrait-smi.jpg", university: "KU" },
  ],
}

function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Sparkle bursts */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute"
          style={{ left: `${10 + i * 15}%`, top: `${15 + (i % 3) * 25}%` }}
          animate={{
            scale: [0.5, 1.2, 0.5],
            opacity: [0.15, 0.4, 0.15],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 4 + i * 0.5, repeat: Number.POSITIVE_INFINITY, delay: i * 0.3 }}
        >
          <Sparkles className="w-5 h-5 text-primary/40" />
        </motion.div>
      ))}

      {/* Floating hearts */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`heart-${i}`}
          className="absolute text-primary/20"
          style={{ left: `${5 + i * 22}%`, top: `${25 + (i % 2) * 35}%` }}
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.2, 1],
            rotate: [0, 15, -15, 0],
          }}
          transition={{ duration: 5 + i, repeat: Number.POSITIVE_INFINITY, delay: i * 0.7 }}
        >
          <Heart className="w-6 h-6 fill-current" />
        </motion.div>
      ))}

      {/* Glass orbs */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute w-20 h-20 rounded-full bg-gradient-to-br from-white/10 to-primary/10 backdrop-blur-sm border border-white/20"
          style={{ left: `${10 + i * 25}%`, top: `${35 + (i % 2) * 30}%` }}
          animate={{
            y: [0, -12, 0],
            scale: [1, 1.08, 1],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{ duration: 6 + i, repeat: Number.POSITIVE_INFINITY, delay: i * 0.8 }}
        />
      ))}

      {/* Cute cupid */}
      <motion.div
        className="absolute top-24 right-3 opacity-15"
        animate={{ y: [0, -10, 0], rotate: [-3, 3, -3] }}
        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY }}
      >
        <svg width="50" height="50" viewBox="0 0 100 100">
          <circle cx="50" cy="35" r="18" fill="#E64398" />
          <ellipse cx="50" cy="65" rx="15" ry="20" fill="#E64398" />
          <ellipse cx="28" cy="38" rx="12" ry="8" fill="#F172A1" transform="rotate(-25 28 38)" />
          <ellipse cx="72" cy="38" rx="12" ry="8" fill="#F172A1" transform="rotate(25 72 38)" />
          <circle cx="44" cy="32" r="3" fill="white" />
          <circle cx="56" cy="32" r="3" fill="white" />
          <path d="M 45 42 Q 50 46 55 42" stroke="white" strokeWidth="2" fill="none" />
          <circle cx="50" cy="20" r="7" fill="#FFD700" opacity="0.5" />
        </svg>
      </motion.div>

      {/* Connecting lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <motion.path
          d="M 30 150 Q 100 100 180 160 T 320 140"
          stroke="url(#vibeGradient)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        />
        <defs>
          <linearGradient id="vibeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E64398" />
            <stop offset="50%" stopColor="#B39BC8" />
            <stop offset="100%" stopColor="#A1C3D1" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

export default function VibePage() {
  const [selectedVibe, setSelectedVibe] = useState<string | null>(null)

  return (
    <div className="h-full overflow-y-auto relative">
      <FloatingElements />

      {/* Header */}
      <div className="p-4 pb-0 relative z-10">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
            >
              <Sparkles className="w-7 h-7 text-primary" />
            </motion.div>
            <h1 className="text-2xl font-bold text-foreground">Vibe</h1>
          </div>
          <motion.button
            className="p-2 rounded-full hover:bg-secondary/30 transition-colors"
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <Filter className="w-5 h-5 text-muted-foreground" />
          </motion.button>
        </div>
        <p className="text-muted-foreground text-sm">Find people who match your vibe</p>
      </div>

      {/* Vibe grid */}
      <div className="p-4 relative z-10">
        <div className="grid grid-cols-2 gap-3">
          {VIBES.map((vibe, index) => (
            <motion.button
              key={vibe.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.06, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 30px rgba(230,67,152,0.2)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedVibe(vibe.id)}
              className={`${vibe.color} p-4 rounded-2xl border-2 ${
                selectedVibe === vibe.id ? "border-primary shadow-lg shadow-primary/20" : "border-transparent"
              } text-left transition-all backdrop-blur-sm`}
            >
              <motion.span
                className="text-3xl mb-2 block"
                animate={selectedVibe === vibe.id ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] } : {}}
                transition={{ duration: 0.5 }}
              >
                {vibe.icon}
              </motion.span>
              <p className="text-sm font-medium text-foreground">{vibe.label}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Selected vibe users */}
      <AnimatePresence>
        {selectedVibe && USERS_BY_VIBE[selectedVibe] && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="p-4 pt-0 relative z-10"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">
                {VIBES.find((v) => v.id === selectedVibe)?.icon} {VIBES.find((v) => v.id === selectedVibe)?.label}
              </h2>
              <motion.button
                onClick={() => setSelectedVibe(null)}
                className="p-1 rounded-full hover:bg-secondary/30"
                whileHover={{ scale: 1.2, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </motion.button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {USERS_BY_VIBE[selectedVibe].map((user, index) => (
                <motion.div
                  key={user.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, type: "spring" }}
                  whileHover={{ scale: 1.03, y: -3 }}
                  className="glass-card rounded-2xl overflow-hidden shadow-md border border-border/50"
                >
                  <div className="vintage-frame m-2">
                    <img
                      src={user.photo || "/placeholder.svg"}
                      alt={user.name}
                      className="w-full aspect-square object-cover rounded"
                    />
                  </div>
                  <div className="p-3 pt-0">
                    <p className="font-semibold text-foreground">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.university}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
