"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowLeft, Heart, X, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

interface GamesPageProps {
  onSelectGame?: (game: string) => void
}

const GameIcons = {
  thisOrThat: () => (
    <svg viewBox="0 0 48 48" className="w-8 h-8">
      <circle cx="14" cy="24" r="10" fill="#F172A1" />
      <circle cx="34" cy="24" r="10" fill="#A1C3D1" />
      <path d="M 20 24 L 28 24" stroke="white" strokeWidth="3" strokeLinecap="round" />
      <path d="M 24 20 L 28 24 L 24 28" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="14" y="27" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
        A
      </text>
      <text x="34" y="27" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
        B
      </text>
    </svg>
  ),
  truthOrDare: () => (
    <svg viewBox="0 0 48 48" className="w-8 h-8">
      <path d="M 24 4 L 28 18 L 44 18 L 31 28 L 35 44 L 24 34 L 13 44 L 17 28 L 4 18 L 20 18 Z" fill="#E64398" />
      <circle cx="24" cy="24" r="8" fill="white" />
      <text x="24" y="28" textAnchor="middle" fill="#E64398" fontSize="10" fontWeight="bold">
        ?!
      </text>
    </svg>
  ),
  twentyQuestions: () => (
    <svg viewBox="0 0 48 48" className="w-8 h-8">
      <circle cx="24" cy="24" r="18" fill="#B39BC8" />
      <text x="24" y="30" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">
        20
      </text>
      <circle cx="36" cy="12" r="8" fill="#F172A1" />
      <text x="36" y="16" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
        ?
      </text>
    </svg>
  ),
  wouldYouRather: () => (
    <svg viewBox="0 0 48 48" className="w-8 h-8">
      <path d="M 12 38 L 24 8 L 36 38 Z" fill="#A1C3D1" />
      <rect x="8" y="32" width="32" height="8" rx="4" fill="#E64398" />
      <circle cx="18" cy="26" r="4" fill="white" />
      <circle cx="30" cy="26" r="4" fill="white" />
      <text x="18" y="29" textAnchor="middle" fill="#A1C3D1" fontSize="6" fontWeight="bold">
        1
      </text>
      <text x="30" y="29" textAnchor="middle" fill="#A1C3D1" fontSize="6" fontWeight="bold">
        2
      </text>
    </svg>
  ),
  neverHaveI: () => (
    <svg viewBox="0 0 48 48" className="w-8 h-8">
      <circle cx="24" cy="24" r="18" fill="#F172A1" opacity="0.3" />
      <circle cx="24" cy="24" r="14" fill="#F172A1" opacity="0.5" />
      <circle cx="24" cy="24" r="10" fill="#E64398" />
      <path d="M 19 24 L 22 27 L 29 20" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  hotTake: () => (
    <svg viewBox="0 0 48 48" className="w-8 h-8">
      <path d="M 24 6 Q 18 16 18 24 Q 18 34 24 40 Q 30 34 30 24 Q 30 16 24 6" fill="#E64398" />
      <path d="M 24 14 Q 21 20 21 26 Q 21 32 24 36 Q 27 32 27 26 Q 27 20 24 14" fill="#F172A1" />
      <path d="M 24 22 Q 22 26 22 30 Q 22 33 24 35 Q 26 33 26 30 Q 26 26 24 22" fill="white" />
    </svg>
  ),
}

const GAMES = [
  {
    id: "this-or-that",
    name: "This or That",
    description: "Quick choices to know each other",
    Icon: GameIcons.thisOrThat,
    color: "from-[#F172A1] to-[#E64398]",
    players: "2 players",
  },
  {
    id: "truth-or-dare",
    name: "Truth or Dare",
    description: "Classic game with a twist",
    Icon: GameIcons.truthOrDare,
    color: "from-[#E64398] to-[#B39BC8]",
    players: "2+ players",
  },
  {
    id: "20-questions",
    name: "20 Questions",
    description: "Guess what they're thinking",
    Icon: GameIcons.twentyQuestions,
    color: "from-[#B39BC8] to-[#A1C3D1]",
    players: "2 players",
  },
  {
    id: "would-you-rather",
    name: "Would You Rather",
    description: "Tough choices, fun debates",
    Icon: GameIcons.wouldYouRather,
    color: "from-[#A1C3D1] to-[#F172A1]",
    players: "2+ players",
  },
  {
    id: "never-have-i",
    name: "Never Have I Ever",
    description: "Discover each other's secrets",
    Icon: GameIcons.neverHaveI,
    color: "from-[#F172A1] to-[#B39BC8]",
    players: "2+ players",
  },
  {
    id: "hot-take",
    name: "Hot Takes",
    description: "Share your spicy opinions",
    Icon: GameIcons.hotTake,
    color: "from-[#E64398] to-[#F172A1]",
    players: "2 players",
  },
]

const MATCHED_USERS = [
  { id: 1, name: "Priya", avatar: "/beautiful-nepali-girl-college-student-portrait-smi.jpg", online: true },
  { id: 2, name: "Rohan", avatar: "/handsome-nepali-guy-musician-college-student-portr.jpg", online: true },
  { id: 3, name: "Anisha", avatar: "/cute-nepali-woman-reader-glasses-sweet-smile-portr.jpg", online: false },
  { id: 4, name: "Bikash", avatar: "/nepali-college-student-selfie-portrait.jpg", online: true },
]

function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Game dice floating */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`dice-${i}`}
          className="absolute w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/20 flex items-center justify-center text-primary/40 text-xs font-bold"
          style={{ left: `${10 + i * 20}%`, top: `${15 + (i % 3) * 25}%` }}
          animate={{
            y: [0, -12, 0],
            rotate: [0, 15, -15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 4 + i, repeat: Number.POSITIVE_INFINITY, delay: i * 0.5 }}
        >
          {i + 1}
        </motion.div>
      ))}

      {/* Sparkles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute"
          style={{ left: `${5 + i * 18}%`, top: `${10 + (i % 2) * 70}%` }}
          animate={{
            scale: [0.5, 1, 0.5],
            opacity: [0.2, 0.6, 0.2],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 3 + i * 0.5, repeat: Number.POSITIVE_INFINITY }}
        >
          <Sparkles className="w-5 h-5 text-primary/30" />
        </motion.div>
      ))}

      {/* Cute cupid */}
      <motion.div
        className="absolute bottom-32 right-2 opacity-15"
        animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY }}
      >
        <svg width="60" height="60" viewBox="0 0 100 100">
          <circle cx="50" cy="35" r="18" fill="#E64398" />
          <ellipse cx="50" cy="65" rx="15" ry="20" fill="#E64398" />
          <ellipse cx="28" cy="40" rx="14" ry="10" fill="#F172A1" transform="rotate(-20 28 40)" />
          <ellipse cx="72" cy="40" rx="14" ry="10" fill="#F172A1" transform="rotate(20 72 40)" />
          <circle cx="44" cy="32" r="4" fill="white" />
          <circle cx="56" cy="32" r="4" fill="white" />
          <circle cx="44" cy="33" r="2" fill="#333" />
          <circle cx="56" cy="33" r="2" fill="#333" />
          <path d="M 45 44 Q 50 48 55 44" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="38" cy="38" r="4" fill="#F172A1" opacity="0.6" />
          <circle cx="62" cy="38" r="4" fill="#F172A1" opacity="0.6" />
        </svg>
      </motion.div>

      {/* Hearts */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`heart-${i}`}
          className="absolute text-primary/15"
          style={{ left: `${20 + i * 20}%`, top: `${40 + (i % 2) * 30}%` }}
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 4 + i, repeat: Number.POSITIVE_INFINITY, delay: i * 0.7 }}
        >
          <Heart className="w-6 h-6 fill-current" />
        </motion.div>
      ))}
    </div>
  )
}

export default function GamesPage({ onSelectGame }: GamesPageProps) {
  const [selectedGame, setSelectedGame] = useState<string | null>(null)
  const [showInvite, setShowInvite] = useState(false)
  const [playingWith, setPlayingWith] = useState<(typeof MATCHED_USERS)[0] | null>(null)

  const handleSelectGame = (gameId: string) => {
    setSelectedGame(gameId)
    setShowInvite(true)
  }

  const handleInviteUser = (user: (typeof MATCHED_USERS)[0]) => {
    setPlayingWith(user)
    setShowInvite(false)
  }

  const handleBackToGames = () => {
    setSelectedGame(null)
    setPlayingWith(null)
    setShowInvite(false)
  }

  if (selectedGame === "this-or-that" && playingWith) {
    return <ThisOrThatGame partner={playingWith} onBack={handleBackToGames} />
  }

  return (
    <div className="h-full flex flex-col relative overflow-hidden">
      <FloatingElements />

      {/* Header */}
      <div className="p-4 border-b border-border/50 relative z-10">
        <div className="flex items-center gap-3">
          <motion.div
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E64398] via-[#F172A1] to-[#B39BC8] flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.05, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg viewBox="0 0 48 48" className="w-8 h-8">
              <rect x="8" y="8" width="14" height="14" rx="3" fill="white" />
              <rect x="26" y="8" width="14" height="14" rx="3" fill="white" opacity="0.8" />
              <rect x="8" y="26" width="14" height="14" rx="3" fill="white" opacity="0.8" />
              <rect x="26" y="26" width="14" height="14" rx="3" fill="white" />
              <circle cx="15" cy="15" r="3" fill="#E64398" />
              <circle cx="33" cy="15" r="3" fill="#E64398" />
              <circle cx="15" cy="33" r="3" fill="#E64398" />
              <circle cx="33" cy="33" r="3" fill="#E64398" />
            </svg>
          </motion.div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Games</h1>
            <p className="text-sm text-muted-foreground">Play with your matches</p>
          </div>
        </div>
      </div>

      {/* Games list */}
      <div className="flex-1 overflow-y-auto p-4 relative z-10">
        <div className="grid gap-3">
          {GAMES.map((game, index) => {
            const Icon = game.Icon
            return (
              <motion.button
                key={game.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.08, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.02, y: -3, boxShadow: "0 10px 30px rgba(230,67,152,0.2)" }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSelectGame(game.id)}
                className="w-full p-4 rounded-2xl glass-card border border-white/30 hover:border-primary/50 transition-all text-left group"
              >
                <div className="flex items-center gap-4">
                  <motion.div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${game.color} flex items-center justify-center shadow-lg`}
                    whileHover={{ scale: 1.15, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Icon />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-lg">{game.name}</h3>
                    <p className="text-sm text-muted-foreground">{game.description}</p>
                    <span className="text-xs text-primary mt-1 inline-block font-medium">{game.players}</span>
                  </div>
                  <motion.div
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  >
                    <Sparkles className="w-5 h-5 text-primary" />
                  </motion.div>
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Quick play section */}
        <div className="mt-6">
          <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Online Now
          </h2>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {MATCHED_USERS.filter((u) => u.online).map((user, i) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex-shrink-0 flex flex-col items-center gap-2"
              >
                <div className="relative">
                  <img
                    src={user.avatar || "/placeholder.svg"}
                    alt={user.name}
                    className="w-16 h-16 rounded-full object-cover border-3 border-primary/50 shadow-lg"
                  />
                  <motion.div
                    className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-background"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  />
                </div>
                <span className="text-xs text-muted-foreground font-medium">{user.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Invite modal */}
      <AnimatePresence>
        {showInvite && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-50 flex items-end justify-center"
            onClick={() => setShowInvite(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-background rounded-t-3xl p-6"
            >
              <div className="w-12 h-1 bg-border rounded-full mx-auto mb-6" />
              <h3 className="text-xl font-bold text-foreground mb-2">Invite to Play</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Choose a match to play {GAMES.find((g) => g.id === selectedGame)?.name} with
              </p>

              <div className="space-y-3 max-h-64 overflow-y-auto">
                {MATCHED_USERS.map((user) => (
                  <motion.button
                    key={user.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleInviteUser(user)}
                    className="w-full flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all"
                  >
                    <div className="relative">
                      <img
                        src={user.avatar || "/placeholder.svg"}
                        alt={user.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      {user.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card" />
                      )}
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.online ? "Online" : "Offline"}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-primary" />
                    </div>
                  </motion.button>
                ))}
              </div>

              <Button
                variant="outline"
                onClick={() => setShowInvite(false)}
                className="w-full mt-4 h-12 rounded-xl border-border text-muted-foreground"
              >
                Cancel
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// This or That Game Component
interface ThisOrThatGameProps {
  partner: { id: number; name: string; avatar: string }
  onBack: () => void
}

const THIS_OR_THAT_QUESTIONS = [
  { optionA: "Morning Person", optionB: "Night Owl" },
  { optionA: "Netflix", optionB: "Chill" },
  { optionA: "Coffee", optionB: "Tea" },
  { optionA: "Mountains", optionB: "Beach" },
  { optionA: "Call", optionB: "Text" },
  { optionA: "Cook at Home", optionB: "Eat Out" },
  { optionA: "Dogs", optionB: "Cats" },
  { optionA: "Summer", optionB: "Winter" },
  { optionA: "Books", optionB: "Movies" },
  { optionA: "Introvert", optionB: "Extrovert" },
  { optionA: "Sweet", optionB: "Spicy" },
  { optionA: "City Life", optionB: "Village Life" },
  { optionA: "Momo", optionB: "Chowmein" },
  { optionA: "Bollywood", optionB: "Hollywood" },
  { optionA: "Early Bird", optionB: "Last Minute" },
]

function ThisOrThatGame({ partner, onBack }: ThisOrThatGameProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [myChoices, setMyChoices] = useState<string[]>([])
  const [partnerChoices, setPartnerChoices] = useState<string[]>([])
  const [showResult, setShowResult] = useState(false)
  const [selectedOption, setSelectedOption] = useState<"A" | "B" | null>(null)

  const currentQuestion = THIS_OR_THAT_QUESTIONS[currentIndex]
  const isGameComplete = currentIndex >= THIS_OR_THAT_QUESTIONS.length

  const simulatePartnerChoice = () => {
    const choice = Math.random() > 0.5 ? "A" : "B"
    return choice === "A" ? currentQuestion.optionA : currentQuestion.optionB
  }

  const handleChoice = (option: "A" | "B") => {
    setSelectedOption(option)
    const myChoice = option === "A" ? currentQuestion.optionA : currentQuestion.optionB
    const partnerChoice = simulatePartnerChoice()

    setMyChoices([...myChoices, myChoice])
    setPartnerChoices([...partnerChoices, partnerChoice])
    setShowResult(true)

    setTimeout(() => {
      setShowResult(false)
      setSelectedOption(null)
      setCurrentIndex(currentIndex + 1)
    }, 2000)
  }

  const matchCount = myChoices.filter((choice, i) => choice === partnerChoices[i]).length
  const compatibilityScore = myChoices.length > 0 ? Math.round((matchCount / myChoices.length) * 100) : 0

  if (isGameComplete) {
    return (
      <div className="h-full flex flex-col">
        <div className="p-4 border-b border-border/50">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Games</span>
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", damping: 15 }}
            className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6"
          >
            <Heart className="w-16 h-16 text-primary-foreground fill-current" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-bold text-foreground mb-2"
          >
            {compatibilityScore}% Match!
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-muted-foreground text-center mb-8"
          >
            You and {partner.name} matched on {matchCount} out of {myChoices.length} choices
          </motion.p>

          <Button
            onClick={onBack}
            className="h-12 px-8 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-xl"
          >
            Play Another Game
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-background to-secondary/20">
      <div className="p-4 flex items-center justify-between">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-secondary/30 transition-colors">
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <div className="flex items-center gap-2">
          <img
            src={partner.avatar || "/placeholder.svg"}
            alt={partner.name}
            className="w-8 h-8 rounded-full object-cover border-2 border-primary"
          />
          <span className="text-sm font-medium text-foreground">Playing with {partner.name}</span>
        </div>
        <div className="text-sm text-muted-foreground">
          {currentIndex + 1}/{THIS_OR_THAT_QUESTIONS.length}
        </div>
      </div>

      <div className="px-6">
        <div className="h-2 bg-border rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
            animate={{ width: `${(currentIndex / THIS_OR_THAT_QUESTIONS.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key={`question-${currentIndex}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-sm"
            >
              <h2 className="text-xl font-bold text-foreground text-center mb-8">Pick one!</h2>

              <div className="space-y-4">
                <motion.button
                  whileHover={{ scale: 1.03, y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleChoice("A")}
                  className="w-full p-6 rounded-2xl glass-card border-2 border-border hover:border-primary transition-all shadow-lg"
                >
                  <span className="text-2xl font-bold text-foreground">{currentQuestion.optionA}</span>
                </motion.button>

                <div className="flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary font-bold">OR</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03, y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleChoice("B")}
                  className="w-full p-6 rounded-2xl glass-card border-2 border-border hover:border-primary transition-all shadow-lg"
                >
                  <span className="text-2xl font-bold text-foreground">{currentQuestion.optionB}</span>
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`result-${currentIndex}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-center"
            >
              <div className="flex items-center justify-center gap-8 mb-6">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-primary/30 flex items-center justify-center mb-2">
                    <span className="text-lg font-bold text-foreground">You</span>
                  </div>
                  <p className="text-lg font-bold text-foreground">{myChoices[myChoices.length - 1]}</p>
                </div>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className={`w-16 h-16 rounded-full flex items-center justify-center ${
                    myChoices[myChoices.length - 1] === partnerChoices[partnerChoices.length - 1]
                      ? "bg-green-500"
                      : "bg-muted-foreground/50"
                  }`}
                >
                  {myChoices[myChoices.length - 1] === partnerChoices[partnerChoices.length - 1] ? (
                    <Heart className="w-8 h-8 text-primary-foreground fill-current" />
                  ) : (
                    <X className="w-8 h-8 text-primary-foreground" />
                  )}
                </motion.div>

                <div className="flex flex-col items-center">
                  <img
                    src={partner.avatar || "/placeholder.svg"}
                    alt={partner.name}
                    className="w-16 h-16 rounded-full object-cover mb-2"
                  />
                  <p className="text-lg font-bold text-foreground">{partnerChoices[partnerChoices.length - 1]}</p>
                </div>
              </div>

              <p className="text-muted-foreground">
                {myChoices[myChoices.length - 1] === partnerChoices[partnerChoices.length - 1]
                  ? "You both picked the same!"
                  : "Different choices!"}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-6 pt-0">
        <div className="glass-card rounded-2xl p-4 flex items-center justify-between">
          <span className="text-muted-foreground">Current Match Rate</span>
          <span className="text-xl font-bold text-primary">{compatibilityScore}%</span>
        </div>
      </div>
    </div>
  )
}
