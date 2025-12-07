"use client"

import { motion, useScroll, useTransform } from "motion/react"
import { MapPin, GraduationCap, Sparkles, Heart, Users } from "lucide-react"
import { useState, useRef } from "react"

const USERS = [
  {
    id: 1,
    name: "Priya Sharma",
    age: 21,
    university: "Tribhuvan University",
    faculty: "Computer Science",
    photo: "/nepali-college-girl-portrait-smiling.jpg",
    interests: ["Photography", "Hiking", "Music"],
    vibes: ["Creative & Artsy", "Adventurous"],
    distance: "2 km",
  },
  {
    id: 2,
    name: "Arun Thapa",
    age: 22,
    university: "Kathmandu University",
    faculty: "Engineering",
    photo: "/nepali-college-guy-portrait-friendly.jpg",
    interests: ["Gaming", "Coding", "Football"],
    vibes: ["Academic & Nerdy", "Funny & Chaotic"],
    distance: "5 km",
  },
  {
    id: 3,
    name: "Sita Poudel",
    age: 20,
    university: "Pokhara University",
    faculty: "Arts",
    photo: "/nepali-young-woman-artist-creative.jpg",
    interests: ["Art", "Dancing", "Fashion"],
    vibes: ["Creative & Artsy", "Romantic & Warm"],
    distance: "3 km",
  },
  {
    id: 4,
    name: "Rajan Gurung",
    age: 23,
    university: "Nepal Engineering College",
    faculty: "Civil Engineering",
    photo: "/handsome-nepali-guy-musician-college-student-portr.jpg",
    interests: ["Music", "Travel", "Food"],
    vibes: ["Chill & Lowkey", "Romantic & Warm"],
    distance: "4 km",
  },
  {
    id: 5,
    name: "Anisha Rai",
    age: 21,
    university: "Tribhuvan University",
    faculty: "Medicine",
    photo: "/beautiful-nepali-girl-college-student-portrait-smi.jpg",
    interests: ["Reading", "Yoga", "Cooking"],
    vibes: ["Academic & Nerdy", "Calm & Zen"],
    distance: "1 km",
  },
  {
    id: 6,
    name: "Bikash Shrestha",
    age: 22,
    university: "Kathmandu University",
    faculty: "Business",
    photo: "/nepali-man-university-student.jpg",
    interests: ["Startups", "Cricket", "Movies"],
    vibes: ["Ambitious", "Social Butterfly"],
    distance: "3 km",
  },
]

function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Floating hearts */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`heart-${i}`}
          className="absolute"
          style={{
            left: `${5 + ((i * 7) % 90)}%`,
            top: `${10 + ((i * 13) % 80)}%`,
          }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 5, -5, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4 + (i % 3),
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.3,
          }}
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md"
            style={{
              background: "linear-gradient(135deg, rgba(241, 114, 161, 0.15), rgba(230, 67, 152, 0.1))",
              boxShadow: "0 4px 15px rgba(241, 114, 161, 0.2), inset 0 1px 2px rgba(255,255,255,0.5)",
            }}
          >
            <Heart className="w-4 h-4 text-[#E64398]/50" fill="currentColor" />
          </div>
        </motion.div>
      ))}

      {/* Cute cupid in corner */}
      <motion.div
        className="absolute top-24 right-6"
        animate={{
          y: [0, -8, 0],
          rotate: [-3, 3, -3],
        }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
      >
        <div className="relative w-14 h-14">
          {/* Wings */}
          <motion.div
            className="absolute -left-4 top-3 w-6 h-8 rounded-full backdrop-blur-sm"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.6), rgba(240,235,244,0.3))",
              boxShadow: "0 2px 8px rgba(179, 155, 200, 0.2)",
            }}
            animate={{ rotate: [-15, 15, -15] }}
            transition={{ duration: 0.4, repeat: Number.POSITIVE_INFINITY }}
          />
          <motion.div
            className="absolute -right-4 top-3 w-6 h-8 rounded-full backdrop-blur-sm"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.6), rgba(240,235,244,0.3))",
              boxShadow: "0 2px 8px rgba(179, 155, 200, 0.2)",
            }}
            animate={{ rotate: [15, -15, 15] }}
            transition={{ duration: 0.4, repeat: Number.POSITIVE_INFINITY }}
          />
          {/* Body */}
          <div
            className="absolute inset-0 rounded-full backdrop-blur-md"
            style={{
              background: "linear-gradient(145deg, rgba(255,255,255,0.8), rgba(241, 114, 161, 0.2))",
              boxShadow: "0 4px 20px rgba(230, 67, 152, 0.15), inset 0 2px 4px rgba(255,255,255,0.8)",
            }}
          />
          {/* Face */}
          <div className="absolute inset-3 flex flex-col items-center justify-center">
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-[#B39BC8] rounded-full" />
              <div className="w-2 h-2 bg-[#B39BC8] rounded-full" />
            </div>
            <div className="w-3 h-1.5 bg-[#F172A1] rounded-full mt-1.5" />
            {/* Rosy cheeks */}
            <div className="absolute top-1/2 -left-0.5 w-2 h-1.5 bg-[#F172A1]/40 rounded-full blur-sm" />
            <div className="absolute top-1/2 -right-0.5 w-2 h-1.5 bg-[#F172A1]/40 rounded-full blur-sm" />
          </div>
          {/* Halo */}
          <motion.div
            className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-3 border-2 border-yellow-400/50 rounded-full"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          />
          {/* Bow */}
          <div
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-6 border-2 border-[#B39BC8]/60 rounded-full"
            style={{ borderTop: "none" }}
          />
        </div>
      </motion.div>

      {/* Connecting lines animation */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <defs>
          <linearGradient id="connectGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F172A1" />
            <stop offset="100%" stopColor="#E64398" />
          </linearGradient>
        </defs>
        <motion.path
          d="M50,150 Q200,50 350,200 T600,150"
          stroke="url(#connectGrad)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="10 5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        />
      </svg>

      {/* Glass orbs */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute w-20 h-20 rounded-full backdrop-blur-sm"
          style={{
            left: `${15 + i * 25}%`,
            top: `${30 + (i % 2) * 40}%`,
            background: "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(179, 155, 200, 0.05))",
            boxShadow: "inset 0 0 30px rgba(255,255,255,0.2), 0 0 40px rgba(179, 155, 200, 0.08)",
          }}
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.03, 1],
          }}
          transition={{
            duration: 6 + i * 2,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.8,
          }}
        />
      ))}

      {/* Connection icon */}
      <motion.div
        className="absolute bottom-32 left-6"
        animate={{
          y: [0, -10, 0],
          rotate: [0, 10, 0],
        }}
        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-md"
          style={{
            background: "linear-gradient(135deg, rgba(161, 195, 209, 0.3), rgba(179, 155, 200, 0.2))",
            boxShadow: "0 4px 15px rgba(161, 195, 209, 0.3)",
          }}
        >
          <Users className="w-5 h-5 text-[#A1C3D1]" />
        </div>
      </motion.div>
    </div>
  )
}

export default function DiscoverPage() {
  const [likedUsers, setLikedUsers] = useState<number[]>([])
  const scrollRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container: scrollRef })

  // Parallax effect for header
  const headerY = useTransform(scrollYProgress, [0, 0.3], [0, -20])
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.9])

  const handleLike = (userId: number) => {
    setLikedUsers((prev) => (prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]))
  }

  return (
    <div className="h-full flex flex-col relative overflow-hidden">
      <FloatingElements />

      {/* Fixed Header with skeuomorphic styling */}
      <motion.div
        className="shrink-0 p-4 pb-2 relative z-10"
        style={{ y: headerY, opacity: headerOpacity }}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        <motion.div
          className="p-4 rounded-2xl neumorphic"
          whileHover={{ scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <h1 className="text-2xl font-bold bg-gradient-to-r from-[#E64398] via-[#F172A1] to-[#B39BC8] bg-clip-text text-transparent">
            Discover
          </h1>
          <p className="text-[#A1C3D1] text-sm font-medium">Find your people nearby</p>
        </motion.div>
      </motion.div>

      {/* Scrollable content area - fixed height to not overlap bottom nav */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 pb-4 relative z-10 scrollbar-hide"
        style={{ maxHeight: "calc(100vh - 200px)" }}
      >
        <div className="grid grid-cols-2 gap-3">
          {USERS.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: index * 0.08,
                type: "spring",
                stiffness: 120,
                damping: 15,
              }}
              whileHover={{
                scale: 1.03,
                y: -5,
                transition: { type: "spring", stiffness: 400 },
              }}
              whileTap={{ scale: 0.98 }}
              className="relative"
            >
              {/* Skeuomorphic card */}
              <div
                className="rounded-2xl overflow-hidden backdrop-blur-md"
                style={{
                  background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(240,235,244,0.9))",
                  boxShadow:
                    "8px 8px 20px rgba(179, 155, 200, 0.2), -4px -4px 12px rgba(255, 255, 255, 0.9), inset 1px 1px 2px rgba(255,255,255,0.9)",
                }}
              >
                <div className="relative m-2">
                  <div
                    className="relative aspect-[3/4] rounded-xl overflow-hidden"
                    style={{
                      boxShadow: "inset 0 2px 8px rgba(0,0,0,0.08), 0 4px 15px rgba(179, 155, 200, 0.25)",
                    }}
                  >
                    {/* Film strip holes */}
                    <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-r from-black/15 to-transparent z-10 flex flex-col justify-around py-2">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="w-1 h-1 bg-white/40 rounded-full mx-auto" />
                      ))}
                    </div>
                    <div className="absolute right-0 top-0 bottom-0 w-2 bg-gradient-to-l from-black/15 to-transparent z-10 flex flex-col justify-around py-2">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="w-1 h-1 bg-white/40 rounded-full mx-auto" />
                      ))}
                    </div>

                    <img
                      src={user.photo || "/placeholder.svg"}
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#E64398]/90 via-[#E64398]/40 to-transparent p-2 pt-8">
                      <h3 className="text-sm font-bold text-white drop-shadow-lg">
                        {user.name}, {user.age}
                      </h3>
                      <div className="flex items-center gap-1 text-white/90 text-[10px]">
                        <MapPin className="w-2.5 h-2.5" />
                        <span>{user.distance}</span>
                      </div>
                    </div>

                    {/* Like button with bounce animation */}
                    <motion.button
                      className="absolute top-2 right-3 z-20"
                      whileTap={{ scale: 0.6 }}
                      whileHover={{ scale: 1.2 }}
                      onClick={() => handleLike(user.id)}
                    >
                      <motion.div
                        animate={likedUsers.includes(user.id) ? { scale: [1, 1.5, 1], rotate: [0, -15, 15, 0] } : {}}
                        transition={{ duration: 0.4 }}
                        className="w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center"
                        style={{
                          background: likedUsers.includes(user.id)
                            ? "linear-gradient(135deg, #E64398, #F172A1)"
                            : "rgba(255,255,255,0.9)",
                          boxShadow: "0 4px 12px rgba(230, 67, 152, 0.3)",
                        }}
                      >
                        <Heart
                          className={`w-4 h-4 transition-colors ${
                            likedUsers.includes(user.id) ? "text-white fill-white" : "text-[#B39BC8]"
                          }`}
                        />
                      </motion.div>
                    </motion.button>
                  </div>
                </div>

                {/* Compact info section */}
                <div className="px-2 pb-2 space-y-1.5">
                  <div
                    className="flex items-center gap-1 text-[#A1C3D1] p-1.5 rounded-lg text-[10px]"
                    style={{
                      background: "linear-gradient(145deg, rgba(161, 195, 209, 0.15), rgba(240, 235, 244, 0.3))",
                    }}
                  >
                    <GraduationCap className="w-3 h-3 shrink-0" />
                    <span className="truncate">{user.faculty}</span>
                  </div>

                  {/* Top 2 interests */}
                  <div className="flex flex-wrap gap-1">
                    {user.interests.slice(0, 2).map((interest, i) => (
                      <motion.span
                        key={interest}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 + i * 0.05 }}
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        className="px-2 py-1 rounded-full text-[9px] font-semibold text-white cursor-pointer"
                        style={{
                          background: "linear-gradient(135deg, #F172A1, #E64398)",
                          boxShadow: "0 2px 8px rgba(230, 67, 152, 0.3)",
                        }}
                      >
                        {interest}
                      </motion.span>
                    ))}
                  </div>

                  {/* Vibe tag */}
                  <div className="flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#B39BC8]" />
                    <motion.span
                      whileHover={{ scale: 1.05 }}
                      className="px-2 py-0.5 rounded-full text-[9px] font-medium text-[#B39BC8] backdrop-blur-sm truncate"
                      style={{
                        background: "linear-gradient(145deg, rgba(179, 155, 200, 0.2), rgba(240, 235, 244, 0.4))",
                        boxShadow: "inset 0 1px 2px rgba(255,255,255,0.5)",
                      }}
                    >
                      {user.vibes[0]}
                    </motion.span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
