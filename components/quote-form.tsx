"use client"

import { useEffect, useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { dict } from "@/lib/content"

export function QuoteForm() {
  const { tr, lang } = useLanguage()
  const q = dict.quote
  const [submitted, setSubmitted] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  useEffect(() => {
    const area = new URLSearchParams(window.location.search).get("area")
    const input = document.querySelector<HTMLInputElement>('input[name="area"]')
    if (area && input && Number.isFinite(Number(area)) && Number(area) > 0) input.value = area
  }, [])

  const inputClass =
    "w-full border border-[#d3d0ca] bg-white px-4 py-3 text-[14px] text-[#171717] outline-none transition-colors placeholder:text-[#9a968e] focus:border-[#b98935]"

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (busy) return
    const form = e.currentTarget
    setBusy(true); setSubmitted(false); setError("")
    try {
      const response = await fetch("/api/quote", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const data = await response.json()
      if (!response.ok || data.ok !== true) throw new Error(data.error || "Request failed")
      setSubmitted(true); form.reset()
    } catch {
      setError(lang === "mn" ? "Хүсэлт илгээгдсэнгүй. Дахин оролдох эсвэл 9609 2515 дугаарт залгана уу." : "Request was not sent. Please try again or call +976 9609 2515.")
    } finally { setBusy(false) }
  }

  return (
    <section id="quote" className="mx-auto w-[min(1180px,calc(100%-48px))] py-24">
      <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-[#b98935]">{q.eyebrow}</p>
          <h2 className="font-display text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.05] text-[#171717]">
            {tr(q.titleA)} <em className="not-italic text-[#b98935]">{tr(q.titleEm)}</em>
          </h2>
          <p className="mt-5 max-w-[360px] text-[15px] leading-relaxed text-[#555]">{tr(q.lead)}</p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <input required name="name" placeholder={tr(q.name)} aria-label={tr(q.name)} className={inputClass} />
          <input required name="phone" type="tel" placeholder={tr(q.phone)} aria-label={tr(q.phone)} className={inputClass} />
          <input name="email" type="email" placeholder={tr(q.email)} aria-label={tr(q.email)} className={inputClass} />
          <select aria-label={tr(q.typeLabel)} name="type" className={inputClass} defaultValue="">
            <option value="" disabled>
              {tr(q.typeLabel)}
            </option>
            {q.types.map((type) => (
              <option key={type.mn}>{tr(type)}</option>
            ))}
          </select>
          <input name="location" placeholder={tr(q.location)} aria-label={tr(q.location)} className={inputClass} />
          <input name="area" placeholder={tr(q.area)} aria-label={tr(q.area)} className={inputClass} />
          <textarea
            name="message"
            rows={4}
            placeholder={tr(q.message)} aria-label={tr(q.message)}
            className={`${inputClass} sm:col-span-2`}
          />
          <p className="text-[12px] text-[#777] sm:col-span-2">{lang === "mn" ? "Файл илгээх боломж одоогоор идэвхгүй. Зураг, хавсралтыг утсаар холбогдон тохиролцоно уу." : "File upload is not enabled. Please call to arrange sharing drawings or attachments."}</p>
          <label className="hidden" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <button
            type="submit"
            disabled={busy}
            className="bg-[#b98935] px-8 py-4 text-[12px] font-bold tracking-[0.1em] text-white transition-colors hover:bg-[#a5772c] sm:col-span-2"
          >
            {busy ? (lang === "mn" ? "Илгээж байна…" : "Sending…") : tr(q.submit)}
          </button>
          {error && <p role="alert" className="text-[14px] text-red-800 sm:col-span-2">{error}</p>}
          {submitted && (
            <p className="text-[14px] font-semibold text-[#2c7a2c] sm:col-span-2" role="status">
              {tr(q.success)}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
