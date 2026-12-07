import { LanguageProvider } from "@/components/language-provider"
import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { FacadeSystems } from "@/components/facade-systems"
import { Services } from "@/components/services"
import { Projects } from "@/components/projects"
import { FacadeCalculator } from "@/components/facade-calculator"
import { Why } from "@/components/why"
import { Process } from "@/components/process"
import { Stats } from "@/components/stats"
import { Faq } from "@/components/faq"
import { Cta } from "@/components/cta"
import { QuoteForm } from "@/components/quote-form"
import { SiteFooter } from "@/components/site-footer"
import { FloatingActions } from "@/components/floating-actions"

export default function Page() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#f4f3f0] text-[#171717]">
        <SiteHeader />
        <main>
          <Hero />
          <About />
          <FacadeSystems />
          <Services />
          <Projects />
          <FacadeCalculator />
          <Why />
          <Process />
          <Stats />
          <Faq />
          <Cta />
          <QuoteForm />
        </main>
        <SiteFooter />
        <FloatingActions />
      </div>
    </LanguageProvider>
  )
}
