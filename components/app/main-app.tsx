"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Compass, Heart, Sparkles, MessageCircle, User, Gamepad2 } from "lucide-react"
import DiscoverPage from "./discover-page"
import MatchPage from "./match-page"
import VibePage from "./vibe-page"
import ChatPage from "./chat-page"
import ProfilePage from "./profile-page"
import GamesPage from "./games-page"

interface MainAppProps {
  onLogout: () => void
}

type Tab = "discover" | "match" | "vibe" | "chat" | "games" | "profile"

export default function MainApp({ onLogout }: MainAppProps) {
  const [activeTab, setActiveTab] = useState<Tab>("discover")
  const [openChatWith, setOpenChatWith] = useState<{ name: string; photo: string } | null>(null)

  const navigateToChat = (user: { name: string; photo: string }) => {
    setOpenChatWith(user)
    setActiveTab("chat")
  }

  const tabs = [
    { id: "discover" as Tab, label: "Discover", icon: Compass, gradient: "from-[#A1C3D1] to-[#B39BC8]" },
    { id: "match" as Tab, label: "Match", icon: Heart, gradient: "from-[#F172A1] to-[#E64398]" },
    { id: "vibe" as Tab, label: "Vibe", icon: Sparkles, gradient: "from-[#B39BC8] to-[#F172A1]" },
    { id: "games" as Tab, label: "Games", icon: Gamepad2, gradient: "from-[#E64398] to-[#B39BC8]" },
    { id: "chat" as Tab, label: "Chat", icon: MessageCircle, gradient: "from-[#A1C3D1] to-[#F172A1]" },
    { id: "profile" as Tab, label: "Profile", icon: User, gradient: "from-[#B39BC8] to-[#A1C3D1]" },
  ]

  const renderPage = () => {
    switch (activeTab) {
      case "discover":
        return <DiscoverPage />
      case "match":
        return <MatchPage onNavigateToChat={navigateToChat} />
      case "vibe":
        return <VibePage />
      case "games":
        return <GamesPage />
      case "chat":
        return <ChatPage openChatWith={openChatWith} onChatOpened={() => setOpenChatWith(null)} />
      case "profile":
        return <ProfilePage onLogout={onLogout} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0EBF4] via-[#F0EBF4] to-[#A1C3D1]/20 flex flex-col">
      {/* Main content */}
      <div className="flex-1 overflow-hidden pb-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{
              duration: 0.3,
              type: "spring",
              stiffness: 200,
              damping: 25,
            }}
            className="h-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 pb-6 z-50">
        <motion.div
          className="rounded-3xl p-2 flex items-center justify-around max-w-lg mx-auto"
          style={{
            background: "linear-gradient(145deg, rgba(255,255,255,0.98), rgba(240,235,244,0.95))",
            boxShadow: `
              0 -10px 40px rgba(230, 67, 152, 0.15),
              0 10px 40px rgba(179, 155, 200, 0.25),
              inset 0 2px 4px rgba(255,255,255,1),
              inset 0 -2px 4px rgba(179, 155, 200, 0.1),
              0 0 0 1px rgba(255,255,255,0.8)
            `,
            backdropFilter: "blur(20px)",
          }}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.2 }}
        >
          {tabs.map((tab, index) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <motion.button
                key={tab.id}
                whileTap={{ scale: 0.75, rotate: isActive ? 0 : [-5, 5, 0] }}
                whileHover={{ scale: 1.1, y: -4 }}
                onClick={() => setActiveTab(tab.id)}
                className="relative flex flex-col items-center gap-0.5 p-2 px-3 rounded-2xl transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                {/* Active background with bold gradient */}
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      background: `linear-gradient(135deg, ${tab.gradient.includes("F172A1") ? "#F172A1" : "#A1C3D1"}20, ${tab.gradient.includes("E64398") ? "#E64398" : "#B39BC8"}30)`,
                      boxShadow: `0 0 20px rgba(230, 67, 152, 0.3), inset 0 1px 2px rgba(255,255,255,0.8)`,
                    }}
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}

                {/* Icon container with bold gradient */}
                <motion.div
                  animate={
                    isActive
                      ? {
                          y: [0, -4, 0],
                          scale: [1, 1.1, 1],
                        }
                      : {}
                  }
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="relative z-10"
                >
                  <div
                    className={`p-2 rounded-xl transition-all duration-300 ${isActive ? "" : "hover:bg-[#F0EBF4]/50"}`}
                    style={
                      isActive
                        ? {
                            background: `linear-gradient(135deg, ${tab.gradient.includes("F172A1") ? "#F172A1" : "#A1C3D1"}, ${tab.gradient.includes("E64398") ? "#E64398" : "#B39BC8"})`,
                            boxShadow: `0 4px 15px ${tab.gradient.includes("E64398") ? "rgba(230, 67, 152, 0.4)" : "rgba(161, 195, 209, 0.4)"}, inset 0 1px 2px rgba(255,255,255,0.3)`,
                          }
                        : {}
                    }
                  >
                    <Icon
                      className={`w-5 h-5 transition-all duration-300 ${isActive ? "text-white" : "text-[#B39BC8]"}`}
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                  </div>
                </motion.div>

                {/* Label with gradient text */}
                <span
                  className={`text-[10px] relative z-10 font-bold transition-all duration-300 ${
                    isActive ? "bg-gradient-to-r " + tab.gradient + " bg-clip-text text-transparent" : "text-[#B39BC8]"
                  }`}
                >
                  {tab.label}
                </span>

                {/* Active indicator dot */}
                {isActive && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -bottom-0.5 w-1.5 h-1.5 rounded-full"
                    style={{
                      background: `linear-gradient(135deg, ${tab.gradient.includes("F172A1") ? "#F172A1" : "#A1C3D1"}, ${tab.gradient.includes("E64398") ? "#E64398" : "#B39BC8"})`,
                      boxShadow: `0 0 8px ${tab.gradient.includes("E64398") ? "rgba(230, 67, 152, 0.6)" : "rgba(161, 195, 209, 0.6)"}`,
                    }}
                  />
                )}
              </motion.button>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}
