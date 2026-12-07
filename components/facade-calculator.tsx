"use client"

import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { calculateFacadeArea } from "@/lib/facade-calculator"

export function FacadeCalculator() {
  const { tr, lang } = useLanguage()
  const [width, setWidth] = useState("")
  const [height, setHeight] = useState("")
  const [openings, setOpenings] = useState("0")
  const area = calculateFacadeArea(width, height, openings)
  const inputClass = "mt-2 w-full border border-[#d3d0ca] bg-white px-4 py-3 text-[#171717]"
  const fields = [
    { id: "facade-width", label: { mn: "Өргөн (м)", en: "Width (m)" }, value: width, set: setWidth, min: "0.01" },
    { id: "facade-height", label: { mn: "Өндөр (м)", en: "Height (m)" }, value: height, set: setHeight, min: "0.01" },
    { id: "facade-openings", label: { mn: "Цонх, хаалганы талбай (м²)", en: "Window and door area (m²)" }, value: openings, set: setOpenings, min: "0" },
  ]
  return <section id="calculator" className="border-y border-[#dedcd7] bg-[#eae7e0] py-24">
    <div className="mx-auto grid w-[min(1180px,calc(100%-48px))] gap-10 md:grid-cols-2">
      <div>
        <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-[#b98935]">FACADE CALCULATOR</p>
        <h2 className="font-display text-[clamp(28px,3.4vw,42px)] font-bold">{tr({ mn: "ФАСАДЫН ТАЛБАЙ ТООЦООЛОХ", en: "CALCULATE FACADE AREA" })}</h2>
        <p className="mt-5 text-[14px] leading-relaxed text-[#555]">{tr({ mn: "Нэг тэгш өнцөгт ханын өргөн × өндөр − цонх, хаалганы талбай. Энэ нь урьдчилсан хэмжээ бөгөөд үнийн санал биш. Эцсийн үнэ, материалыг хэмжилт болон зураг төслөөр тогтооно.", en: "For one rectangular wall: width × height − window and door area. This is a preliminary measurement, not a price quote. Final pricing and materials require a site survey and design." })}</p>
      </div>
      <div className="grid gap-4">
        {fields.map(field => <label key={field.id} htmlFor={field.id} className="text-[14px] font-semibold">{tr(field.label)}<input id={field.id} type="number" step="any" min={field.min} value={field.value} onChange={e => field.set(e.target.value)} className={inputClass} /></label>)}
        <output aria-live="polite" className="border-l-4 border-[#b98935] bg-white p-5 text-[20px] font-bold">
          {area === null ? tr({ mn: "Хүчинтэй хэмжээс оруулна уу. Хасах талбай нь нийт талбайгаас бага байна.", en: "Enter valid dimensions. Openings must be smaller than the gross wall area." }) : `${tr({ mn: "Цэвэр талбай", en: "Net area" })}: ${area.toLocaleString(lang === "mn" ? "mn-MN" : "en-US", { maximumFractionDigits: 2 })} м²`}
        </output>
        <a href={area === null ? "#quote" : `?area=${encodeURIComponent(area.toFixed(2))}#quote`} className="bg-[#181818] px-6 py-4 text-center text-[12px] font-bold text-white">{tr({ mn: "ҮНИЙН САНАЛ АВАХ ↗", en: "REQUEST A QUOTE ↗" })}</a>
      </div>
    </div>
  </section>
}
