"use client"

import { useChat } from "@ai-sdk/react"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Send, Loader2 } from "lucide-react"
import { MarkdownRenderer } from "@/components/markdown-renderer"

interface ChatAreaProps {
  mode: "mock" | "retro"
  systemPrompt: string
}

export function ChatArea({ mode, systemPrompt }: ChatAreaProps) {
  const [input, setInput] = useState("")
  const { messages, append, isLoading, setMessages } = useChat({
    api: "/api/chat",
    body: { systemPrompt },
  } as any) as any
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    append({ role: "user", content: input })
    setInput("")
  }

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Clear messages when mode changes
  useEffect(() => {
    setMessages([])
  }, [mode, setMessages])

  return (
    <div className="flex-1 flex flex-col h-full bg-background relative overflow-hidden">
      {/* Header (Mobile) */}
      <header className="h-14 border-b flex items-center px-4 shrink-0 md:hidden bg-card z-10 shadow-sm">
        <span className="font-semibold text-card-foreground">
          {mode === "mock" ? "Mock Interview" : "Retro Mode (STAR)"}
        </span>
      </header>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 flex flex-col gap-6 scroll-smooth">
        {messages.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-muted-foreground">
            <div className="text-center max-w-sm space-y-2">
              <div className="text-4xl mb-4">✨</div>
              <p className="font-medium text-foreground">
                {mode === "mock" ? "Ready for your interview?" : "Ready to analyze your answer?"}
              </p>
              <p className="text-sm">
                {mode === "mock" 
                  ? "I'll ask you questions one by one. Take your time to answer."
                  : "Paste a question and your answer, and I'll help you improve it using the STAR method."}
              </p>
            </div>
          </div>
        ) : (
          messages.map((m: { id: string; role: string; content: string }) => (
            <div
              key={m.id}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-5 py-3 ${
                  m.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-none shadow-sm"
                    : "bg-muted text-foreground rounded-bl-none shadow-sm border"
                }`}
              >
                <MarkdownRenderer content={m.content} />
              </div>
            </div>
          ))
        )}
        {isLoading && messages[messages.length - 1]?.role === "user" && (
          <div className="flex justify-start">
            <div className="max-w-[85%] bg-muted rounded-2xl rounded-bl-none px-5 py-4 border shadow-sm flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} className="h-1 shrink-0" />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-background/80 backdrop-blur-md border-t shrink-0">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto flex gap-3 items-end relative">
          <textarea
            value={input}
            onChange={handleInputChange}
            placeholder={mode === "mock" ? "Type your answer..." : "Paste the interview question and your answer..."}
            className="flex-1 min-h-[56px] max-h-48 resize-none rounded-xl border border-input bg-card px-4 py-4 text-[15px] shadow-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                const form = e.currentTarget.form;
                if (form) form.requestSubmit();
              }
            }}
          />
          <Button 
            type="submit" 
            size="icon"
            disabled={isLoading || !input.trim()}
            className="h-[56px] w-[56px] rounded-xl shrink-0 shadow-sm transition-all active:scale-95"
          >
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </div>
    </div>
  )
}
