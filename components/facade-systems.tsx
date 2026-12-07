"use client"

import { useLanguage } from "@/components/language-provider"

const systems = [
  { mn: "ХӨНГӨН ЦАГААН КОМПОЗИТ (ACP)", en: "ALUMINIUM COMPOSITE (ACP)", desc: { mn: "Өнгө, гадаргуугийн олон сонголттой. Галын шаардлагад нийцсэн хавтанг зураг төслөөр сонгоно.", en: "A variety of finishes and colours. Panel fire performance must meet the project specification." } },
  { mn: "МЕТАЛЛ КАССЕТ", en: "METAL CASSETTES", desc: { mn: "Нарийвчилсан нугалаа, цэвэр заадал бүхий орчин үеийн фасадын шийдэл.", en: "Precisely folded panels and clean joints for contemporary facades." } },
  { mn: "ПРОФНАСТИЛ", en: "PROFILED METAL SHEETS", desc: { mn: "Үйлдвэр, агуулах болон худалдааны барилгын гадна өнгөлгөөний сонголт.", en: "Cladding options for industrial, warehouse and commercial buildings." } },
  { mn: "ДУЛААЛГАТАЙ ФАСАД", en: "INSULATED FACADES", desc: { mn: "Дулаалга, каркас, салхины хамгаалалтыг барилгын нөхцөлд тохируулан төлөвлөнө.", en: "Insulation, framing and wind protection designed for the building conditions." } },
]

export function FacadeSystems() {
  const { tr } = useLanguage()
  return (
    <section id="facade-systems" className="border-y border-[#dedcd7] bg-white py-24">
      <div className="mx-auto w-[min(1180px,calc(100%-48px))]">
        <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-[#b98935]">FACADE SYSTEMS</p>
        <h2 className="mb-10 font-display text-[clamp(28px,3.4vw,42px)] font-bold">{tr({ mn: "ФАСАДЫН ШИЙДЛҮҮД", en: "FACADE SOLUTIONS" })}</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {systems.map((system, i) => <article key={system.en} className="border border-[#dedcd7] bg-[#f4f3f0] p-6">
            <span className="text-[28px] font-bold text-[#b98935]">0{i + 1}</span>
            <h3 className="my-4 font-display text-[16px] font-bold">{tr(system)}</h3>
            <p className="text-[14px] leading-relaxed text-[#555]">{tr(system.desc)}</p>
          </article>)}
        </div>
      </div>
    </section>
  )
}
