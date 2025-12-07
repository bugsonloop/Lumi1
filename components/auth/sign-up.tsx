"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, ArrowRight, Check, Upload, Camera, Sparkles, Heart, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface SignUpProps {
  onBack: () => void
  onComplete: () => void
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
        y: [0, -1000],
        opacity: [0, 0.6, 0.4, 0],
        x: [0, Math.random() * 60 - 30],
        rotate: [0, 15, -15, 5],
      }}
      transition={{
        duration,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeOut",
      }}
    >
      <Heart className="text-primary fill-primary/50" style={{ width: size, height: size }} />
    </motion.div>
  )
}

function FloatingSparkle({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0, 1.2, 0],
        rotate: [0, 180],
      }}
      transition={{ duration: 3, delay, repeat: Number.POSITIVE_INFINITY }}
    >
      <Sparkles className="w-4 h-4 text-accent" />
    </motion.div>
  )
}

export default function SignUp({ onBack, onComplete }: SignUpProps) {
  const [step, setStep] = useState(1)
  const [purpose, setPurpose] = useState<"date" | "friend" | null>(null)
  const [preference, setPreference] = useState<string | null>(null)
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [selectedVibes, setSelectedVibes] = useState<string[]>([])
  const [photos, setPhotos] = useState<string[]>([])
  const [hearts, setHearts] = useState<{ id: number; delay: number; duration: number; startX: number; size: number }[]>(
    [],
  )
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number; delay: number }[]>([])

  const totalSteps = purpose === "date" ? 8 : 7

  useEffect(() => {
    const generatedHearts = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      delay: Math.random() * 8,
      duration: 5 + Math.random() * 5,
      startX: Math.random() * 100,
      size: 12 + Math.random() * 20,
    }))
    setHearts(generatedHearts)

    const generatedSparkles = Array.from({ length: 10 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: i * 0.4,
    }))
    setSparkles(generatedSparkles)
  }, [])

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) => (prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]))
  }

  const toggleVibe = (vibe: string) => {
    if (selectedVibes.includes(vibe)) {
      setSelectedVibes((prev) => prev.filter((v) => v !== vibe))
    } else if (selectedVibes.length < 3) {
      setSelectedVibes((prev) => [...prev, vibe])
    }
  }

  const addPhoto = () => {
    if (photos.length < 6) {
      setPhotos((prev) => [
        ...prev,
        `/placeholder.svg?height=200&width=200&query=college student portrait ${prev.length + 1}`,
      ])
    }
  }

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1)
    else onComplete()
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
    else onBack()
  }

  const INTERESTS = [
    "Cooking",
    "Baking",
    "Music",
    "Dogs",
    "Cats",
    "Art",
    "Gaming",
    "Travel",
    "Movies",
    "Reading",
    "Fitness",
    "Photography",
    "Coding",
    "Anime",
    "Dancing",
    "Football",
    "Hiking",
    "Fashion",
    "Meditation",
  ]

  const VIBES = [
    { id: "soft", label: "Soft & Calm", icon: "🌸", color: "from-secondary/50 to-background" },
    { id: "creative", label: "Creative & Artsy", icon: "🎨", color: "from-accent/40 to-secondary/40" },
    { id: "academic", label: "Academic & Nerdy", icon: "📚", color: "from-accent/50 to-background" },
    { id: "adventurous", label: "Adventurous & Outdoorsy", icon: "🏔️", color: "from-accent/60 to-background" },
    { id: "funny", label: "Funny & Chaotic", icon: "😂", color: "from-secondary/60 to-primary/40" },
    { id: "romantic", label: "Romantic & Warm", icon: "💕", color: "from-primary/50 to-secondary/50" },
    { id: "party", label: "Party & Social", icon: "🎉", color: "from-secondary/50 to-primary/30" },
    { id: "focused", label: "Focused & Ambitious", icon: "🎯", color: "from-primary/30 to-accent/40" },
    { id: "spiritual", label: "Spiritual & Mindful", icon: "🧘", color: "from-background to-accent/30" },
    { id: "pet", label: "Pet Lover", icon: "🐾", color: "from-secondary/40 to-background" },
    { id: "fandom", label: "Anime / Fandom", icon: "⭐", color: "from-accent/50 to-secondary/30" },
  ]

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground">Student Details</h2>
              <p className="text-muted-foreground text-sm mt-1">Tell us about yourself</p>
            </div>

            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-foreground">First Name</Label>
                  <Input className="h-11 bg-card/50 rounded-xl border-border text-foreground" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Last Name</Label>
                  <Input className="h-11 bg-card/50 rounded-xl border-border text-foreground" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-foreground">Date of Birth</Label>
                <Input type="date" className="h-11 bg-card/50 rounded-xl border-border text-foreground" />
              </div>
              <div className="space-y-2">
                <Label className="text-foreground">University</Label>
                <Input
                  className="h-11 bg-card/50 rounded-xl border-border text-foreground"
                  placeholder="Tribhuvan University"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-foreground">Faculty</Label>
                  <Input
                    className="h-11 bg-card/50 rounded-xl border-border text-foreground"
                    placeholder="Engineering"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Semester</Label>
                  <Input className="h-11 bg-card/50 rounded-xl border-border text-foreground" placeholder="5th" />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-foreground">Upload Student ID</Label>
                <motion.div
                  className="glass-card p-4 rounded-2xl"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="bg-card/50 border-2 border-dashed border-primary/40 rounded-xl p-6 text-center cursor-pointer hover:border-primary transition-colors">
                    <Upload className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Click to upload your student ID card</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )

      case 2:
        return (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground">What brings you here?</h2>
              <p className="text-muted-foreground text-sm mt-1">Choose your journey</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <motion.button
                whileHover={{ scale: 1.05, y: -6 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPurpose("date")}
                className={`relative p-6 rounded-2xl border-2 transition-all duration-300 ${
                  purpose === "date"
                    ? "border-primary bg-gradient-to-br from-primary/20 to-secondary/30 shadow-lg"
                    : "border-border bg-card/50 hover:border-primary/50"
                }`}
              >
                <motion.div animate={purpose === "date" ? { scale: [1, 1.2, 1] } : {}} transition={{ duration: 0.5 }}>
                  <Heart
                    className={`w-12 h-12 mx-auto mb-3 ${purpose === "date" ? "text-primary fill-primary/50" : "text-muted-foreground"}`}
                  />
                </motion.div>
                <p className={`font-semibold ${purpose === "date" ? "text-foreground" : "text-muted-foreground"}`}>
                  Date
                </p>
                <p className="text-xs text-muted-foreground mt-1">Find romantic connections</p>
                {purpose === "date" && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-3 right-3 w-6 h-6 bg-primary rounded-full flex items-center justify-center"
                  >
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </motion.div>
                )}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -6 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPurpose("friend")}
                className={`relative p-6 rounded-2xl border-2 transition-all duration-300 ${
                  purpose === "friend"
                    ? "border-accent bg-gradient-to-br from-accent/20 to-background shadow-lg"
                    : "border-border bg-card/50 hover:border-accent/50"
                }`}
              >
                <motion.div animate={purpose === "friend" ? { scale: [1, 1.2, 1] } : {}} transition={{ duration: 0.5 }}>
                  <Users
                    className={`w-12 h-12 mx-auto mb-3 ${purpose === "friend" ? "text-accent" : "text-muted-foreground"}`}
                  />
                </motion.div>
                <p className={`font-semibold ${purpose === "friend" ? "text-foreground" : "text-muted-foreground"}`}>
                  Friend
                </p>
                <p className="text-xs text-muted-foreground mt-1">Build friendships</p>
                {purpose === "friend" && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-3 right-3 w-6 h-6 bg-accent rounded-full flex items-center justify-center"
                  >
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </motion.div>
                )}
              </motion.button>
            </div>
          </motion.div>
        )

      case 3:
        if (purpose === "date") {
          return (
            <motion.div
              key="step3-preference"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h2 className="text-2xl font-bold text-foreground">Who are you interested in?</h2>
                <p className="text-muted-foreground text-sm mt-1">Select your preference</p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {["Men", "Women", "Non-binary"].map((pref) => (
                  <motion.button
                    key={pref}
                    whileHover={{ scale: 1.08, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setPreference(pref)}
                    className={`p-4 rounded-2xl border-2 transition-all ${
                      preference === pref
                        ? "border-primary bg-primary/20 shadow-md"
                        : "border-border bg-card/50 hover:border-primary/50"
                    }`}
                  >
                    <p className={`font-medium ${preference === pref ? "text-foreground" : "text-muted-foreground"}`}>
                      {pref}
                    </p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )
        }
        return renderInterests()

      case 4:
        if (purpose === "date") return renderInterests()
        return renderVibes()

      case 5:
        if (purpose === "date") return renderVibes()
        return renderAbout()

      case 6:
        if (purpose === "date") return renderAbout()
        return renderPhotos()

      case 7:
        if (purpose === "date") return renderPhotos()
        return renderGuidelines()

      case 8:
        return renderGuidelines()

      default:
        return null
    }
  }

  const renderInterests = () => (
    <motion.div
      key="interests"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="space-y-6"
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground">Pick your interests</h2>
        <p className="text-muted-foreground text-sm mt-1">Select all that apply</p>
      </div>

      <div className="flex flex-wrap gap-2 justify-center">
        {INTERESTS.map((interest, i) => (
          <motion.button
            key={interest}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.03 }}
            whileHover={{ scale: 1.08, y: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => toggleInterest(interest)}
            className={`px-4 py-2 rounded-full border-2 text-sm font-medium transition-all ${
              selectedInterests.includes(interest)
                ? "bg-gradient-to-r from-secondary to-primary/60 border-primary text-foreground shadow-md"
                : "bg-card/50 border-border text-muted-foreground hover:border-secondary"
            }`}
          >
            {interest}
          </motion.button>
        ))}
      </div>
    </motion.div>
  )

  const renderVibes = () => (
    <motion.div
      key="vibes"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="space-y-6"
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground">What's your vibe?</h2>
        <p className="text-muted-foreground text-sm mt-1">Choose 1-3 energies that match you</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {VIBES.map((vibe, i) => (
          <motion.button
            key={vibe.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => toggleVibe(vibe.id)}
            disabled={selectedVibes.length >= 3 && !selectedVibes.includes(vibe.id)}
            className={`relative p-4 rounded-xl border-2 transition-all text-left ${
              selectedVibes.includes(vibe.id)
                ? `border-primary bg-gradient-to-br ${vibe.color} shadow-lg`
                : "border-border bg-card/50 hover:border-primary/50 disabled:opacity-50"
            }`}
          >
            <motion.span
              className="text-2xl mb-2 block"
              animate={selectedVibes.includes(vibe.id) ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 0.4 }}
            >
              {vibe.icon}
            </motion.span>
            <p
              className={`text-sm font-medium ${selectedVibes.includes(vibe.id) ? "text-foreground" : "text-muted-foreground"}`}
            >
              {vibe.label}
            </p>
            {selectedVibes.includes(vibe.id) && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center"
              >
                <Check className="w-3 h-3 text-primary-foreground" />
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
    </motion.div>
  )

  const renderAbout = () => (
    <motion.div
      key="about"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="space-y-6"
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground">About You</h2>
        <p className="text-muted-foreground text-sm mt-1">Write a short bio</p>
      </div>

      <Textarea
        placeholder="Tell others about yourself, your passions, what makes you unique..."
        className="min-h-40 bg-card/50 border-border rounded-xl text-foreground placeholder:text-muted-foreground resize-none"
      />
    </motion.div>
  )

  const renderPhotos = () => (
    <motion.div
      key="photos"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="space-y-6"
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground">Upload Photos</h2>
        <p className="text-muted-foreground text-sm mt-1">Add up to 6 photos</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.08, rotate: 2 }}
            whileTap={{ scale: 0.95 }}
            className="glass-card aspect-square cursor-pointer p-1 rounded-2xl"
            onClick={photos.length === i ? addPhoto : undefined}
          >
            {photos[i] ? (
              <img
                src={photos[i] || "/placeholder.svg"}
                alt={`Photo ${i + 1}`}
                className="w-full h-full object-cover rounded-xl"
              />
            ) : (
              <div className="w-full h-full bg-card/50 rounded-xl flex items-center justify-center">
                <Camera className="w-8 h-8 text-primary/60" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  )

  const renderGuidelines = () => (
    <motion.div
      key="guidelines"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="space-y-6"
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground">Community Guidelines</h2>
        <p className="text-muted-foreground text-sm mt-1">Keep our campus safe</p>
      </div>

      <div className="space-y-4">
        {[
          "Be respectful to all members",
          "No harassment or bullying",
          "Keep conversations appropriate",
          "Report any suspicious behavior",
          "Protect your personal information",
        ].map((rule, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ x: 5 }}
            className="flex items-center gap-3 p-3 glass-card rounded-xl"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Check className="w-4 h-4 text-primary-foreground" />
            </div>
            <p className="text-foreground font-medium">{rule}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 right-0 w-80 h-80 rounded-full bg-primary/20 blur-[100px]"
          animate={{ x: [0, -50, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-secondary/20 blur-[120px]"
          animate={{ x: [0, 40, 0], y: [0, -40, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {hearts.map((heart) => (
          <FlyingHeart key={heart.id} {...heart} />
        ))}
      </div>

      {sparkles.map((sparkle) => (
        <FloatingSparkle key={sparkle.id} {...sparkle} />
      ))}

      {/* Header */}
      <div className="p-4 flex items-center justify-between relative z-10">
        <motion.button
          onClick={prevStep}
          className="p-2 glass-card rounded-full"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </motion.button>
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-foreground">
            Step {step} of {totalSteps}
          </span>
        </div>
        <div className="w-10" />
      </div>

      {/* Progress bar */}
      <div className="px-4 mb-6 relative z-10">
        <div className="h-2 bg-card/50 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(step / totalSteps) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pb-24 overflow-y-auto relative z-10">
        <AnimatePresence mode="wait">{renderStep()}</AnimatePresence>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-4 glass-card border-t border-border z-20">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button
            onClick={nextStep}
            disabled={step === 2 && !purpose}
            className="w-full h-12 bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-primary-foreground font-semibold rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {step === totalSteps ? "Complete" : "Continue"}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
