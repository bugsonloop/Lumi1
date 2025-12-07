"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "motion/react"
import { Search, ArrowLeft, Send, MessageCircle, Heart, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"

interface ChatPageProps {
  openChatWith?: { name: string; photo: string } | null
  onChatOpened?: () => void
}

interface Message {
  id: number
  sender: "me" | "them"
  text: string
  time: string
}

interface Conversation {
  id: number
  name: string
  photo: string
  lastMessage: string
  time: string
  unread: number
}

const CONVERSATIONS: Conversation[] = [
  {
    id: 1,
    name: "Maya Gurung",
    photo: "/beautiful-nepali-girl-college-student-portrait-smi.jpg",
    lastMessage: "That sounds fun! When are you free?",
    time: "2m ago",
    unread: 2,
  },
  {
    id: 2,
    name: "Rohan KC",
    photo: "/handsome-nepali-guy-musician-college-student-portr.jpg",
    lastMessage: "Let me know what you think about that cafe",
    time: "1h ago",
    unread: 0,
  },
  {
    id: 3,
    name: "Anisha Rai",
    photo: "/cute-nepali-woman-reader-glasses-sweet-smile-portr.jpg",
    lastMessage: "Haha that's so relatable",
    time: "3h ago",
    unread: 0,
  },
]

const INITIAL_MESSAGES: Message[] = [
  { id: 1, sender: "them", text: "Hey! I saw we matched", time: "10:30 AM" },
  { id: 2, sender: "me", text: "Hi! Yeah, I loved your profile!", time: "10:32 AM" },
  { id: 3, sender: "them", text: "Thanks! So you're into photography too?", time: "10:33 AM" },
  { id: 4, sender: "me", text: "Yes! I actually started a photography club at my college", time: "10:35 AM" },
  { id: 5, sender: "them", text: "That sounds fun! When are you free?", time: "10:36 AM" },
]

const AUTO_RESPONSES = [
  "That's so cool! Tell me more about yourself",
  "Haha I totally agree with you!",
  "Aww that's sweet of you to say",
  "I'd love to meet up sometime!",
  "What are your plans for the weekend?",
  "You seem really interesting!",
  "That made me smile",
  "I was just thinking the same thing!",
  "You have great taste!",
  "Let's definitely do that soon!",
]

function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Message bubbles floating */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`bubble-${i}`}
          className="absolute w-8 h-6 rounded-full bg-primary/10"
          style={{ left: `${15 + i * 25}%`, top: `${20 + (i % 2) * 40}%` }}
          animate={{
            y: [0, -15, 0],
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 4 + i, repeat: Number.POSITIVE_INFINITY, delay: i * 0.6 }}
        />
      ))}

      {/* Hearts */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`heart-${i}`}
          className="absolute text-primary/15"
          style={{ left: `${10 + i * 20}%`, top: `${30 + (i % 3) * 20}%` }}
          animate={{
            y: [0, -10, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 5 + i, repeat: Number.POSITIVE_INFINITY, delay: i * 0.5 }}
        >
          <Heart className="w-5 h-5 fill-current" />
        </motion.div>
      ))}

      {/* Connecting dots with lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <motion.circle
          cx="20%"
          cy="30%"
          r="4"
          fill="#E64398"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
        />
        <motion.circle
          cx="80%"
          cy="40%"
          r="4"
          fill="#F172A1"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
        />
        <motion.path
          d="M 20% 30% Q 50% 20% 80% 40%"
          stroke="url(#chatGradient)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="5,5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        />
        <defs>
          <linearGradient id="chatGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E64398" />
            <stop offset="100%" stopColor="#F172A1" />
          </linearGradient>
        </defs>
      </svg>

      {/* Sparkles */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute"
          style={{ left: `${25 + i * 25}%`, top: `${15 + i * 20}%` }}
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

      {/* Cute cupid in corner */}
      <motion.div
        className="absolute bottom-40 left-2 opacity-10"
        animate={{ y: [0, -8, 0], rotate: [-5, 5, -5] }}
        transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY }}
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
    </div>
  )
}

export default function ChatPage({ openChatWith, onChatOpened }: ChatPageProps) {
  const [selectedChat, setSelectedChat] = useState<Conversation | null>(null)
  const [newMessage, setNewMessage] = useState("")
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (openChatWith) {
      const existingChat = CONVERSATIONS.find((c) => c.name === openChatWith.name)
      if (existingChat) {
        setSelectedChat(existingChat)
        setMessages([
          { id: 1, sender: "me", text: "Hey! We matched! So excited to connect with you!", time: "Just now" },
        ])
      } else {
        setSelectedChat({
          id: Date.now(),
          name: openChatWith.name,
          photo: openChatWith.photo,
          lastMessage: "",
          time: "Just now",
          unread: 0,
        })
        setMessages([
          { id: 1, sender: "me", text: "Hey! We matched! So excited to connect with you!", time: "Just now" },
        ])
      }
      onChatOpened?.()

      setTimeout(() => {
        setIsTyping(true)
        setTimeout(() => {
          setIsTyping(false)
          setMessages((prev) => [
            ...prev,
            {
              id: Date.now(),
              sender: "them",
              text: "Hey! I'm so happy we matched too! You seem really cool!",
              time: "Just now",
            },
          ])
        }, 2000)
      }, 1000)
    }
  }, [openChatWith, onChatOpened])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const myMessage: Message = {
      id: Date.now(),
      sender: "me",
      text: newMessage,
      time: "Just now",
    }

    setMessages((prev) => [...prev, myMessage])
    setNewMessage("")

    // Show typing indicator and then respond
    setTimeout(() => {
      setIsTyping(true)

      const responseDelay = 1500 + Math.random() * 2000
      setTimeout(() => {
        setIsTyping(false)
        const randomResponse = AUTO_RESPONSES[Math.floor(Math.random() * AUTO_RESPONSES.length)]
        const theirMessage: Message = {
          id: Date.now() + 1,
          sender: "them",
          text: randomResponse,
          time: "Just now",
        }
        setMessages((prev) => [...prev, theirMessage])
      }, responseDelay)
    }, 500)
  }

  if (selectedChat) {
    return (
      <div className="h-full flex flex-col relative overflow-hidden">
        <FloatingElements />

        {/* Chat header - Added profile picture */}
        <div className="p-4 glass-card border-b border-border/50 flex items-center gap-3 relative z-10">
          <motion.button
            onClick={() => {
              setSelectedChat(null)
              setMessages(INITIAL_MESSAGES)
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-full hover:bg-secondary/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </motion.button>
          <div className="relative">
            <img
              src={selectedChat.photo || "/placeholder.svg"}
              alt={selectedChat.name}
              className="w-11 h-11 rounded-full object-cover border-2 border-primary/50"
            />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
          </div>
          <div>
            <p className="font-semibold text-foreground">{selectedChat.name}</p>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              {isTyping ? (
                <span className="text-primary animate-pulse">typing...</span>
              ) : (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  Active now
                </>
              )}
            </p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 relative z-10">
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.05, type: "spring", stiffness: 200 }}
              className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}
            >
              {message.sender === "them" && (
                <img
                  src={selectedChat.photo || "/placeholder.svg"}
                  alt=""
                  className="w-8 h-8 rounded-full object-cover mr-2 flex-shrink-0"
                />
              )}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`max-w-[75%] px-4 py-2.5 rounded-2xl shadow-md ${
                  message.sender === "me"
                    ? "bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-br-sm"
                    : "glass-card text-foreground rounded-bl-sm border border-border/50"
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p
                  className={`text-xs mt-1 ${message.sender === "me" ? "text-primary-foreground/70" : "text-muted-foreground"}`}
                >
                  {message.time}
                </p>
              </motion.div>
            </motion.div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start">
              <img
                src={selectedChat.photo || "/placeholder.svg"}
                alt=""
                className="w-8 h-8 rounded-full object-cover mr-2 flex-shrink-0"
              />
              <div className="glass-card rounded-2xl rounded-bl-sm px-4 py-3 border border-border/50">
                <div className="flex gap-1.5">
                  <motion.div
                    className="w-2 h-2 bg-primary/60 rounded-full"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 0.6, repeat: Number.POSITIVE_INFINITY, delay: 0 }}
                  />
                  <motion.div
                    className="w-2 h-2 bg-primary/60 rounded-full"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 0.6, repeat: Number.POSITIVE_INFINITY, delay: 0.15 }}
                  />
                  <motion.div
                    className="w-2 h-2 bg-primary/60 rounded-full"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 0.6, repeat: Number.POSITIVE_INFINITY, delay: 0.3 }}
                  />
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 glass-card border-t border-border/50 relative z-10">
          <div className="flex items-center gap-2">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Type a message..."
              className="flex-1 h-12 bg-background/80 border-border rounded-full px-4 text-foreground"
            />
            <motion.button
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleSendMessage}
              className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center shadow-lg"
            >
              <Send className="w-5 h-5 text-primary-foreground" />
            </motion.button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto relative">
      <FloatingElements />

      {/* Header */}
      <div className="p-4 relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
          >
            <MessageCircle className="w-7 h-7 text-primary" />
          </motion.div>
          <h1 className="text-2xl font-bold text-foreground">Chat</h1>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search conversations..."
            className="h-12 glass-card border-border rounded-full pl-11 text-foreground placeholder:text-muted-foreground/50"
          />
        </div>
      </div>

      {/* Conversation list */}
      <div className="px-4 space-y-2 relative z-10">
        {CONVERSATIONS.map((chat, index) => (
          <motion.button
            key={chat.id}
            initial={{ opacity: 0, x: -20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: index * 0.08, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.02, x: 5, boxShadow: "0 8px 25px rgba(230,67,152,0.15)" }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedChat(chat)}
            className="w-full p-3 glass-card rounded-2xl flex items-center gap-3 hover:bg-secondary/20 transition-all border border-border/50"
          >
            <div className="relative flex-shrink-0">
              <img
                src={chat.photo || "/placeholder.svg"}
                alt={chat.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-primary/30"
              />
              {chat.unread > 0 && (
                <motion.span
                  className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full text-xs text-primary-foreground flex items-center justify-center font-bold shadow-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {chat.unread}
                </motion.span>
              )}
            </div>
            <div className="flex-1 text-left min-w-0">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-foreground">{chat.name}</p>
                <p className="text-xs text-muted-foreground">{chat.time}</p>
              </div>
              <p className="text-sm text-muted-foreground truncate">{chat.lastMessage}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
