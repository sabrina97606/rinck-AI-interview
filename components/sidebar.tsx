"use client"

import { MessageSquare, RefreshCcw } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  mode: "mock" | "retro"
  setMode: (mode: "mock" | "retro") => void
  onClear: () => void
}

export function Sidebar({ mode, setMode, onClear }: SidebarProps) {
  return (
    <div className="w-64 border-r bg-muted/20 hidden md:flex flex-col">
      <div className="p-4 border-b">
        <h2 className="font-semibold text-lg tracking-tight">AI Interviewer</h2>
      </div>
      
      <div className="flex-1 p-4 flex flex-col gap-2">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
          Modes
        </div>
        
        <Button
          variant={mode === "mock" ? "secondary" : "ghost"}
          className={cn("justify-start gap-2", mode === "mock" && "font-semibold")}
          onClick={() => setMode("mock")}
        >
          <MessageSquare className="h-4 w-4" />
          Mock Interview
        </Button>
        
        <Button
          variant={mode === "retro" ? "secondary" : "ghost"}
          className={cn("justify-start gap-2", mode === "retro" && "font-semibold")}
          onClick={() => setMode("retro")}
        >
          <RefreshCcw className="h-4 w-4" />
          Retro (STAR)
        </Button>
      </div>

      <div className="p-4 border-t">
        <Button variant="outline" className="w-full text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={onClear}>
          Clear Conversation
        </Button>
      </div>
    </div>
  )
}
