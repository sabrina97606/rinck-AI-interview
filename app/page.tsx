"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { ThemeToggle } from "@/components/theme-toggle"

export default function OnboardingPage() {
  const router = useRouter()
  const [role, setRole] = useState("")
  const [resume, setResume] = useState("")
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    const savedRole = localStorage.getItem("ai_interviewer_role")
    const savedResume = localStorage.getItem("ai_interviewer_resume")
    if (savedRole) setRole(savedRole)
    if (savedResume) setResume(savedResume)
  }, [])

  const handleStart = () => {
    if (!role.trim()) return
    localStorage.setItem("ai_interviewer_role", role)
    localStorage.setItem("ai_interviewer_resume", resume)
    router.push("/chat")
  }

  if (!isClient) return null // Prevent hydration mismatch

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-muted/30">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <Card className="w-full max-w-lg shadow-lg border-primary/10">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-3xl font-bold tracking-tight">AI 面试陪练与复盘神器</CardTitle>
          <CardDescription className="text-base">
            随时随地的定制化模拟面试，以及基于 STAR 法则的深度复盘。
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="role" className="text-base font-semibold">目标岗位 <span className="text-destructive">*</span></Label>
            <Input
              id="role"
              placeholder="例如：高级前端开发工程师 / AI 产品经理"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="h-12 text-base"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="resume" className="text-base font-semibold">核心简历亮点 (选填)</Label>
            <Textarea
              id="resume"
              placeholder="一两句话描述你的核心优势，让 AI 的提问更有针对性。例如：精通 React 与 Next.js，有带领 5 人团队重构大型 SaaS 平台的经验。"
              value={resume}
              onChange={(e) => setResume(e.target.value)}
              className="min-h-[120px] text-base resize-none"
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button 
            onClick={handleStart} 
            disabled={!role.trim()} 
            className="w-full h-12 text-lg font-medium"
          >
            开始体验
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
