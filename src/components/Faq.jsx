import { MessageCircle, Minus, Plus } from 'lucide-react'
import { faqs } from '../data/faqs'
import { whatsappLink } from '../utils/whatsapp'
import { Action, Container, SectionHeading } from './ui'
import Reveal from './Reveal'

export default function Faq() {
  return (
    <section id="faq" className="border-b border-line bg-paper">
      <Container className="py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading
              eyebrow="FAQ"
              title="Questions before you buy."
              description="Short answers to the things students ask most often."
            />
            <div className="mt-6">
              <Action
                as="a"
                href={whatsappLink('Hi Code Vault, I have a question about your projects.')}
                target="_blank"
                rel="noreferrer"
                variant="secondary"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Ask directly
              </Action>
            </div>
          </Reveal>

          <div className="border-t border-line lg:col-span-8">
            {faqs.map((faq, index) => (
              <Reveal
                as="details"
                key={faq.question}
                delay={index * 60}
                className="group border-b border-line"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-4">
                  <span className="text-base font-medium text-ink">{faq.question}</span>
                  <span className="grid size-8 shrink-0 place-items-center rounded border border-line text-accent">
                    <Plus className="size-4 group-open:hidden" aria-hidden="true" />
                    <Minus className="hidden size-4 group-open:block" aria-hidden="true" />
                  </span>
                </summary>
                <p className="pb-4 pr-12 text-sm leading-relaxed text-copy text-pretty">
                  {faq.answer}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
