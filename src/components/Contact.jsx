import { useState } from 'react'
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import { site } from '../config/site'
import { packages } from '../data/packages'
import { projects } from '../data/projects'
import { Action, Container, SectionHeading } from './ui'
import Reveal from './Reveal'

const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  'Hi Code Vault, I would like to enquire about a project.',
)}`

function ContactRow({ icon: Icon, label, value, href, external = false }) {
  const inner = (
    <>
      <span className="grid size-10 shrink-0 place-items-center rounded border border-line bg-muted text-accent">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-label font-medium uppercase text-subtle">{label}</span>
        <span className="mt-1 block break-words text-sm font-medium text-ink group-hover:text-accent">
          {value}
        </span>
      </span>
    </>
  )

  if (href) {
    return (
      <li>
        <a
          href={href}
          className="group flex items-start gap-3"
          {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        >
          {inner}
        </a>
      </li>
    )
  }

  return <li className="flex items-start gap-3">{inner}</li>
}

function Field({ label, htmlFor, error, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
        {label}
      </label>
      <div className="mt-1">{children}</div>
      {error ? (
        <p id={`${htmlFor}-error`} className="mt-1 text-xs text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}

function EnquiryForm({ defaults }) {
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    const data = new FormData(event.currentTarget)
    const values = Object.fromEntries(data.entries())
    const nextErrors = {}

    if (!String(values.name || '').trim()) {
      nextErrors.name = 'Enter your name.'
    }

    if (!String(values.email || '').trim()) {
      nextErrors.email = 'Enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(values.email))) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!String(values.message || '').trim()) {
      nextErrors.message = 'Tell me what you need.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSent(false)
      return
    }

    const lines = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone / WhatsApp: ${values.phone || 'Not provided'}`,
      `College / company: ${values.college || 'Not provided'}`,
      `Project: ${values.project || 'Not sure yet'}`,
      `Package: ${values.package || 'Not sure yet'}`,
      `Budget: ${values.budget || 'Not sure yet'}`,
      '',
      'Message:',
      values.message,
    ]

    const subject = `Project enquiry: ${values.project || 'Code Vault'}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(lines.join('\n'))}`
    setSent(true)
  }

  const inputClass = (hasError) =>
    `h-header w-full rounded border bg-paper px-3 text-sm text-ink placeholder:text-subtle ${
      hasError ? 'border-danger' : 'border-line'
    }`

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded border border-line bg-paper p-4 sm:p-6"
    >
      <h3 className="text-body font-bold text-ink">Project enquiry</h3>
      <p className="mt-2 text-sm leading-relaxed text-copy">
        Fill this in and your email app will open with the details ready to send.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={inputClass(errors.name)}
          />
        </Field>

        <Field label="Email" htmlFor="email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={inputClass(errors.email)}
          />
        </Field>

        <Field label="Phone / WhatsApp" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91"
            className={inputClass(false)}
          />
        </Field>

        <Field label="College / company" htmlFor="college">
          <input
            id="college"
            name="college"
            type="text"
            autoComplete="organization"
            placeholder="Optional"
            className={inputClass(false)}
          />
        </Field>

        <Field label="Project" htmlFor="project">
          <select
            id="project"
            name="project"
            defaultValue={defaults.project || ''}
            className={inputClass(false)}
          >
            <option value="">Not sure yet</option>
            {projects.map((project) => (
              <option key={project.id} value={project.name}>
                {project.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Package" htmlFor="package">
          <select
            id="package"
            name="package"
            defaultValue={defaults.package || ''}
            className={inputClass(false)}
          >
            <option value="">Not sure yet</option>
            {packages.map((pkg) => (
              <option key={pkg.id} value={pkg.name}>
                {pkg.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Budget" htmlFor="budget" className="sm:col-span-2">
          <select id="budget" name="budget" defaultValue="" className={inputClass(false)}>
            <option value="">Not sure yet</option>
            <option value="Under ₹2,000">Under ₹2,000</option>
            <option value="₹2,000–₹3,500">₹2,000–₹3,500</option>
            <option value="₹3,500–₹5,000">₹3,500–₹5,000</option>
            <option value="₹5,000+">₹5,000+</option>
          </select>
        </Field>

        <Field
          label="Message"
          htmlFor="message"
          error={errors.message}
          className="sm:col-span-2"
        >
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Which project are you interested in, and what do you need?"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className={`w-full rounded border bg-paper px-3 py-2 text-sm text-ink placeholder:text-subtle ${
              errors.message ? 'border-danger' : 'border-line'
            }`}
          />
        </Field>
      </div>

      <Action type="submit" className="mt-6 w-full">
        Send enquiry
        <Send className="size-4" aria-hidden="true" />
      </Action>

      {sent ? (
        <p
          role="status"
          className="mt-4 flex items-start gap-2 rounded border border-line bg-muted p-3 text-sm text-copy"
        >
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
          Your email app should open with the enquiry. If it did not, email {site.email} directly.
        </p>
      ) : null}
    </form>
  )
}

export default function Contact({ enquiry }) {
  return (
    <section id="contact" className="border-t border-line bg-muted">
      <Container className="py-12 lg:py-16">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Tell me which project you need."
            description="Share the project, package, and any custom requirements. I will reply with scope, price, and next steps."
          />
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="rounded border border-line bg-paper p-4 sm:p-6">
              <h3 className="text-body font-bold text-ink">Direct contact</h3>

              <ul className="mt-4 flex flex-col gap-4">
                <ContactRow
                  icon={Mail}
                  label="Email"
                  value={site.email}
                  href={`mailto:${site.email}`}
                />
                <ContactRow
                  icon={MessageCircle}
                  label="WhatsApp"
                  value={site.whatsappDisplay}
                  href={whatsappHref}
                  external
                />
                <ContactRow icon={MapPin} label="Location" value={site.location} />
                <ContactRow icon={Clock} label="Response time" value={site.responseTime} />
              </ul>

              <div className="mt-6 rounded border border-line bg-muted p-4">
                <p className="text-sm leading-relaxed text-copy">
                  No online checkout yet. We confirm scope, package, and payment directly before
                  delivery.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-7">
            <EnquiryForm key={enquiry.version} defaults={enquiry} />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
