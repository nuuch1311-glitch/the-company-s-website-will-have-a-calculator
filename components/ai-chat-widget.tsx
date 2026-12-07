"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { MessageCircle, Send, X } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

type Message = { role: "user" | "assistant"; content: string }

export function AiChatWidget() {
  const { tr, lang } = useLanguage()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const endRef = useRef<HTMLDivElement>(null)
  useEffect(() => { if (open) inputRef.current?.focus() }, [open])
  useEffect(() => { if (open) endRef.current?.scrollIntoView({ block: "nearest" }) }, [messages, busy, open])

  async function send(e: FormEvent) {
    e.preventDefault()
    if (!input.trim() || busy) return
    const next: Message[] = [...messages, { role: "user", content: input.trim() }]
    setMessages(next); setInput(""); setBusy(true); setError(false)
    try {
      const response = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-10), lang }),
      })
      const data = await response.json()
      if (!response.ok || typeof data.reply !== "string") throw new Error("Chat unavailable")
      setMessages([...next, { role: "assistant", content: data.reply }])
    } catch { setError(true) }
    finally { setBusy(false) }
  }

  return <>
    {open && <section id="ai-chat" role="dialog" aria-modal="false" aria-labelledby="ai-chat-title" onKeyDown={e => { if (e.key === "Escape") { setOpen(false); document.getElementById("ai-chat-toggle")?.focus() } }} className="absolute bottom-16 right-0 flex max-h-[min(560px,75dvh)] w-[min(360px,calc(100vw-32px))] flex-col border border-[#d3d0ca] bg-[#f4f3f0] text-[#171717] shadow-2xl">
      <div className="flex items-center justify-between bg-[#181818] px-4 py-3 text-white">
        <h2 id="ai-chat-title" className="font-bold">{tr({ mn: "AI зөвлөх", en: "AI assistant" })}</h2>
        <button type="button" onClick={() => setOpen(false)} aria-label={tr({ mn: "Чат хаах", en: "Close chat" })}><X size={20} /></button>
      </div>
      <p className="border-b border-[#dedcd7] px-4 py-3 text-[12px]">{tr({ mn: "AI хариулт урьдчилсан зөвлөгөө бөгөөд үнийн санал биш. Хувийн болон нууц мэдээлэл бүү оруулаарай. Асуултыг Google Gemini рүү илгээж болно.", en: "AI replies are preliminary guidance, not quotes. Do not share personal or confidential data. Questions may be sent to Google Gemini." })}</p>
      <div role="log" aria-live="polite" className="min-h-24 overflow-y-auto px-4 py-3 text-[14px]">
        {messages.length === 0 && <p>{tr({ mn: "Сайн байна уу! Фасадын талаар юугаар туслах вэ?", en: "Hello! How can I help with your facade project?" })}</p>}
        {messages.map((message, i) => <p key={i} className={`mb-3 whitespace-pre-wrap break-words p-3 ${message.role === "user" ? "ml-5 bg-[#e4d5b7]" : "mr-5 bg-white"}`}>{message.content}</p>)}
        {busy && <p>{tr({ mn: "Хариулж байна…", en: "Thinking…" })}</p>}
        {error && <p role="alert" className="text-red-800">{tr({ mn: "Чат түр боломжгүй байна. Дахин асуух эсвэл 9609 2515 дугаарт залгана уу.", en: "Chat is unavailable. Please try again or call +976 9609 2515." })}</p>}
        <div ref={endRef} />
      </div>
      <form onSubmit={send} className="flex gap-2 border-t border-[#dedcd7] p-3">
        <input ref={inputRef} aria-label={tr({ mn: "Асуулт", en: "Your question" })} maxLength={2000} value={input} onChange={e => setInput(e.target.value)} placeholder={tr({ mn: "Асуултаа бичнэ үү…", en: "Ask a question…" })} className="min-w-0 flex-1 border border-[#d3d0ca] bg-white px-3 py-2 text-[14px]" />
        <button disabled={busy || !input.trim()} aria-label={tr({ mn: "Илгээх", en: "Send" })} className="bg-[#b98935] p-3 text-white disabled:opacity-40"><Send size={18} /></button>
      </form>
    </section>}
    <button id="ai-chat-toggle" type="button" aria-expanded={open} aria-controls="ai-chat" onClick={() => setOpen(!open)} className="flex items-center gap-2 bg-[#181818] px-4 py-3 text-[12px] font-bold text-[#d9aa4c] shadow-xl">
      <MessageCircle size={20} />{tr({ mn: "AI зөвлөх", en: "AI assistant" })}
    </button>
  </>
}
