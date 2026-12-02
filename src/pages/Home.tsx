import { useSeo } from '../lib/seo'
import { useSectionSpy } from '../hooks/useSectionSpy'
import { FaqSection } from '../components/sections/FaqSection'
import { ContactSection } from '../components/sections/ContactSection'
import { CeoSection, ClientsSection, Hero, ProcessSection, ServicesSection, TechStackSection, WorkSection } from '../components/sections/HomeSections'

export default function Home() {
  useSeo({ path: '/' })
  useSectionSpy()
  return (
    <>
      <Hero />
      <ServicesSection />
      <WorkSection />
      <TechStackSection />
      <ProcessSection />
      <ClientsSection />
      <CeoSection />
      <FaqSection />
      <ContactSection />
    </>
  )
}
