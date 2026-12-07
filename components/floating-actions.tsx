"use client"

import { useEffect, useState } from "react"
import { ArrowUp, Phone } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { PHONE_TEL } from "@/lib/content"
import { AiChatWidget } from "@/components/ai-chat-widget"

export function FloatingActions() {
  const { lang } = useLanguage()
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2.5 sm:right-5">
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={lang === "mn" ? "Дээш гүйлгэх" : "Scroll to top"}
          className="grid h-10 w-10 place-items-center border border-white/15 bg-[#181818]/90 text-[#d9aa4c] shadow-lg backdrop-blur-sm transition-all hover:bg-[#b98935] hover:text-white"
        >
          <ArrowUp size={17} />
        </button>
      )}

      <div className="flex items-center gap-2">
        <a
          href={`tel:${PHONE_TEL}`}
          aria-label={lang === "mn" ? "Шууд залгах" : "Call now"}
          className="flex items-center gap-1.5 bg-[#b98935] px-3.5 py-3 text-[12px] font-bold tracking-[0.06em] text-white shadow-xl transition-transform hover:scale-105 hover:bg-[#a5772c] md:hidden"
        >
          <Phone size={15} />
          <span>9609 2515</span>
        </a>

        <AiChatWidget />
      </div>
    </div>
  )
}
