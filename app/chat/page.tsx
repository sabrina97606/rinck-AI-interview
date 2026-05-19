"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { ChatArea } from "@/components/chat-area"
import { ThemeToggle } from "@/components/theme-toggle"
import { getMockModePrompt, getRetroModePrompt } from "@/lib/prompts"

export default function ChatPage() {
  const router = useRouter()
  const [mode, setMode] = useState<"mock" | "retro">("mock")
  const [isClient, setIsClient] = useState(false)
  const [role, setRole] = useState("")
  const [resume, setResume] = useState("")

  useEffect(() => {
    setIsClient(true)
    const savedRole = localStorage.getItem("ai_interviewer_role")
    const savedResume = localStorage.getItem("ai_interviewer_resume") || ""
    if (!savedRole) {
      router.replace("/")
    } else {
      setRole(savedRole)
      setResume(savedResume)
    }
  }, [router])

  const handleClear = () => {
    if (confirm("Are you sure you want to clear the conversation?")) {
      console.log("Clear conversation logic will go here in Milestone 3")
    }
  }

  if (!isClient || !role) return null

  const systemPrompt = mode === "mock" 
    ? getMockModePrompt(role, resume) 
    : getRetroModePrompt(role, resume)

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <Sidebar mode={mode} setMode={setMode} onClear={handleClear} />
      <div className="flex-1 flex flex-col relative">
        <div className="absolute top-4 right-4 z-50">
          <ThemeToggle />
        </div>
        <ChatArea mode={mode} systemPrompt={systemPrompt} />
      </div>
    </div>
  )
}
