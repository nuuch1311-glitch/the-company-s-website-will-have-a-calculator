"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { dict, faqs } from "@/lib/content"

export function Faq() {
  const { tr } = useLanguage()
  const sec = dict.faqSection
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section className="border-t border-[#e2e0db] bg-white py-24">
      <div className="mx-auto w-[min(960px,calc(100%-48px))]">
        <div className="mb-10 text-center">
          <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-[#b98935]">{sec.eyebrow}</p>
          <h2 className="font-display text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.05] text-[#171717]">
            {tr(sec.titleA)} <em className="not-italic text-[#b98935]">{tr(sec.titleEm)}</em>
          </h2>
        </div>

        <div className="divide-y divide-[#dedcd7] border border-[#dedcd7] bg-[#f4f3f0]">
          {faqs.map((item, i) => {
            const isOpen = openIdx === i
            return (
              <div key={item.q.mn}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/70"
                >
                  <span className="font-display text-[15px] font-bold text-[#171717] sm:text-[16px]">
                    {tr(item.q)}
                  </span>
                  <span className="grid h-7 w-7 shrink-0 place-items-center bg-[#181818] text-[#d9aa4c]">
                    {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-[#e5e3de] bg-white px-6 py-5 text-[14px] leading-relaxed text-[#555]">
                    {tr(item.a)}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
