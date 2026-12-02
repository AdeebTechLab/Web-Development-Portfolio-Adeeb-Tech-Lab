import { ChevronDown } from 'lucide-react'
import { SectionHeading } from './HomeSections'

const FAQS = [
  {
    question: 'What happens after I send an enquiry?',
    answer: 'Your message opens in WhatsApp or your email app so you can review and send it. We can then discuss your goals, timeline and the right next step for your project.',
  },
  {
    question: 'What should I prepare before starting a website?',
    answer: 'A short description of your business, the people you want to reach, and examples of sites you like are a helpful start. If you already have text, images, a logo or brand colours, those are useful too.',
  },
  {
    question: 'Can I update my website myself after launch?',
    answer: 'Yes. We can add a simple admin panel so you can change your text, images, products or projects yourself, without touching any code. If you would rather not, we can make the updates for you with a maintenance plan.',
  },
  {
    question: 'How do we get started?',
    answer: 'Use the contact form or floating WhatsApp button to tell us what you need. We’ll follow up to understand the scope and discuss a suitable plan.',
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="section-y scroll-mt-20">
      <div className="container-x">
        <SectionHeading title="Frequently asked questions" text="A few helpful details before we get started." />
        <div className="mt-8 divide-y divide-line border-y border-line">
          {FAQS.map(({ question, answer }) => (
            <details key={question} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-semibold text-ink marker:hidden focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown className="size-5 shrink-0 text-ink-faint transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="max-w-3xl pb-5 pr-8 text-[0.95rem] leading-7 text-ink-muted">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
