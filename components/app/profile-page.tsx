"use client"

import { motion } from "motion/react"
import { Settings, Edit3, LogOut, Camera, Heart, MessageCircle, Eye, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ProfilePageProps {
  onLogout: () => void
}

const USER = {
  name: "Sanjay Shrestha",
  age: 22,
  university: "Tribhuvan University",
  faculty: "Computer Engineering",
  semester: "6th",
  bio: "Tech enthusiast with a passion for building meaningful connections. Love hiking on weekends and exploring new cafes. Always up for deep conversations!",
  photo: "/nepali-college-student-selfie-portrait.jpg",
  interests: ["Coding", "Hiking", "Music", "Photography", "Travel"],
  vibes: ["Academic & Nerdy", "Adventurous & Outdoorsy", "Focused & Ambitious"],
  stats: {
    views: 234,
    likes: 56,
    matches: 12,
  },
}

function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating hearts */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`heart-${i}`}
          className="absolute text-primary/15"
          style={{ left: `${10 + i * 16}%`, top: `${20 + (i % 3) * 25}%` }}
          animate={{
            y: [0, -15, 0],
            scale: [1, 1.15, 1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{ duration: 5 + i, repeat: Number.POSITIVE_INFINITY, delay: i * 0.5 }}
        >
          <Heart className="w-5 h-5 fill-current" />
        </motion.div>
      ))}

      {/* Sparkles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute"
          style={{ left: `${15 + i * 18}%`, top: `${15 + (i % 2) * 50}%` }}
          animate={{
            scale: [0.5, 1, 0.5],
            opacity: [0.1, 0.3, 0.1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 4 + i, repeat: Number.POSITIVE_INFINITY }}
        >
          <Sparkles className="w-4 h-4 text-primary/30" />
        </motion.div>
      ))}

      {/* Glass orbs */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-white/10 to-primary/10 backdrop-blur-sm border border-white/20"
          style={{ left: `${20 + i * 30}%`, top: `${30 + (i % 2) * 40}%` }}
          animate={{
            y: [0, -10, 0],
            scale: [1, 1.05, 1],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{ duration: 5 + i, repeat: Number.POSITIVE_INFINITY, delay: i * 0.6 }}
        />
      ))}

      {/* Cupid */}
      <motion.div
        className="absolute top-32 right-4 opacity-12"
        animate={{ y: [0, -8, 0], rotate: [-5, 5, -5] }}
        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY }}
      >
        <svg width="45" height="45" viewBox="0 0 100 100">
          <circle cx="50" cy="35" r="18" fill="#E64398" />
          <ellipse cx="50" cy="65" rx="15" ry="20" fill="#E64398" />
          <ellipse cx="28" cy="38" rx="12" ry="8" fill="#F172A1" transform="rotate(-25 28 38)" />
          <ellipse cx="72" cy="38" rx="12" ry="8" fill="#F172A1" transform="rotate(25 72 38)" />
          <circle cx="44" cy="32" r="3" fill="white" />
          <circle cx="56" cy="32" r="3" fill="white" />
          <path d="M 45 42 Q 50 46 55 42" stroke="white" strokeWidth="2" fill="none" />
        </svg>
      </motion.div>

      {/* Connecting dots */}
      <svg className="absolute inset-0 w-full h-full opacity-8">
        <motion.circle
          cx="15%"
          cy="45%"
          r="3"
          fill="#E64398"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
        />
        <motion.circle
          cx="85%"
          cy="55%"
          r="3"
          fill="#F172A1"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
        />
        <motion.path
          d="M 15% 45% Q 50% 35% 85% 55%"
          stroke="url(#profileGradient)"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="4,4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        />
        <defs>
          <linearGradient id="profileGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E64398" />
            <stop offset="100%" stopColor="#F172A1" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

export default function ProfilePage({ onLogout }: ProfilePageProps) {
  return (
    <div className="h-full overflow-y-auto relative">
      <FloatingElements />

      {/* Header */}
      <div className="p-4 flex items-center justify-between relative z-10">
        <h1 className="text-2xl font-bold text-foreground">Profile</h1>
        <motion.button
          className="p-2 rounded-full hover:bg-secondary/30 transition-colors"
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
        >
          <Settings className="w-6 h-6 text-muted-foreground" />
        </motion.button>
      </div>

      {/* Profile card */}
      <div className="px-4 relative z-10">
        <motion.div
          className="glass-card rounded-3xl overflow-hidden shadow-lg border border-border/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          {/* Photo with vintage frame */}
          <div className="relative">
            <div className="vintage-frame m-4">
              <div className="relative aspect-square rounded-lg overflow-hidden">
                <img src={USER.photo || "/placeholder.svg"} alt={USER.name} className="w-full h-full object-cover" />
                <motion.button
                  className="absolute bottom-3 right-3 w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg"
                  whileHover={{ scale: 1.15, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Camera className="w-5 h-5 text-primary-foreground" />
                </motion.button>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="p-4 pt-0 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-foreground">
                  {USER.name}, {USER.age}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {USER.faculty} • {USER.university}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 rounded-full bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <Edit3 className="w-5 h-5 text-primary" />
              </motion.button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: Eye, value: USER.stats.views, label: "Views" },
                { icon: Heart, value: USER.stats.likes, label: "Likes" },
                { icon: MessageCircle, value: USER.stats.matches, label: "Matches" },
              ].map(({ icon: Icon, value, label }, index) => (
                <motion.div
                  key={label}
                  className="glass-card rounded-xl p-3 text-center border border-border/30"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  <Icon className="w-5 h-5 text-primary mx-auto mb-1" />
                  <p className="text-lg font-bold text-foreground">{value}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </motion.div>
              ))}
            </div>

            {/* Bio */}
            <motion.div className="glass-card rounded-xl p-4 border border-border/30" whileHover={{ scale: 1.01 }}>
              <p className="text-sm text-foreground leading-relaxed">{USER.bio}</p>
            </motion.div>

            {/* Interests */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-2">Interests</h3>
              <div className="flex flex-wrap gap-2">
                {USER.interests.map((interest, index) => (
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="px-3 py-1.5 bg-gradient-to-r from-background to-secondary/30 rounded-full text-xs font-medium text-foreground border border-border/50"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Vibes */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-primary" />
                My Vibes
              </h3>
              <div className="flex flex-wrap gap-2">
                {USER.vibes.map((vibe, index) => (
                  <motion.span
                    key={vibe}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.05 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="px-3 py-1.5 bg-primary/20 border border-primary/30 rounded-full text-xs font-medium text-primary"
                  >
                    {vibe}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Logout button */}
      <div className="p-4 mt-4 relative z-10">
        <Button
          variant="outline"
          onClick={onLogout}
          className="w-full h-12 border-primary/30 text-foreground hover:bg-primary hover:text-primary-foreground rounded-xl bg-transparent"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Log Out
        </Button>
      </div>
    </div>
  )
}
