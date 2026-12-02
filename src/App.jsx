import { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  Box,
  Code2,
  Cpu,
  FileText,
  MessageCircle,
  Phone,
  ShieldAlert,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  PROJECTS,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppUrl,
} from './data/projects';
import ProjectCard from './components/ProjectCard';
import PreviewModal from './components/PreviewModal';

const INCLUDED_ITEMS = [
  {
    icon: Code2,
    title: 'Complete Full-Stack Code',
    desc: 'Clean React 18 + Tailwind frontends, Node.js/Express REST APIs, and MongoDB Mongoose schemas.',
  },
  {
    icon: Cpu,
    title: 'Trained ML Microservices',
    desc: 'Python FastAPI prediction & recommendation engines backed by scikit-learn pipelines and real datasets.',
  },
  {
    icon: Box,
    title: 'Dockerized One-Command Run',
    desc: 'Pre-configured multi-container Docker Compose setups alongside local dev instructions.',
  },
  {
    icon: FileText,
    title: 'Docs & Test Suites Included',
    desc: 'Architecture diagrams, API docs, database schemas, and Jest / Pytest / Vitest suites.',
  },
];

export default function App() {
  const [expandedProject, setExpandedProject] = useState(null);

  const generalWhatsAppUrl = buildWhatsAppUrl({
    customMessage:
      "Hi! I'm interested in buying your projects from the CodeVault storefront (House Price Pred / CineMatch). Please share details.",
  });

  const bothProjectsWhatsAppUrl = buildWhatsAppUrl({
    customMessage:
      "Hi! I'm interested to buy BOTH projects — House Price Pred (₹1,999) and CineMatch (₹1,799). Please share payment & delivery details.",
  });

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#06070b] text-zinc-100">
      {/* Ambient Backdrop Glows */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none fixed -left-40 top-0 h-[480px] w-[480px] rounded-full bg-emerald-500/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed -right-40 top-40 h-[480px] w-[480px] rounded-full bg-rose-500/10 blur-[120px]"
        aria-hidden="true"
      />

      {/* Sticky Glass Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06070b]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-slate-950 shadow-lg shadow-emerald-950/50">
              <Terminal className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                Code<span className="text-emerald-400">Vault</span>
              </span>
              <span className="hidden pl-2 text-xs text-zinc-400 sm:inline">
                AI &amp; Full-Stack Projects
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-300 md:flex">
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#included" className="transition hover:text-white">
              What&apos;s Included
            </a>
            <a href="#policy" className="transition hover:text-white">
              No Refund Policy
            </a>
          </nav>

          <a
            href={generalWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 shadow-md transition hover:bg-emerald-400 sm:px-4 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp: {WHATSAPP_NUMBER_DISPLAY}</span>
          </a>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 sm:pt-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Discount Sale Live — Up to 40% Off Ready-to-Deploy Projects</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Complete{' '}
              <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-rose-300 bg-clip-text text-transparent">
                AI &amp; Full-Stack
              </span>{' '}
              Projects
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Explore live interactive UI previews, inspect the complete React + Node.js + Python ML
              tech stacks, and message directly on WhatsApp to get instant source code delivery.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-zinc-200"
              >
                <span>Explore Projects</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href={bothProjectsWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-3.5 text-sm font-bold text-emerald-300 transition hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Contact +91 {WHATSAPP_NUMBER_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Quick Price Overview Pills */}
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-center">
              <p className="text-xs font-medium text-zinc-400">House Price Pred</p>
              <p className="mt-1 font-display text-lg font-extrabold text-white">
                ₹1,999{' '}
                <span className="text-xs font-normal text-zinc-500 line-through">₹2,500</span>
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-center">
              <p className="text-xs font-medium text-zinc-400">CineMatch AI</p>
              <p className="mt-1 font-display text-lg font-extrabold text-white">
                ₹1,799{' '}
                <span className="text-xs font-normal text-zinc-500 line-through">₹2,199</span>
              </p>
            </div>
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3.5 text-center">
              <p className="text-xs font-semibold text-amber-300">Digital Purchase Policy</p>
              <p className="mt-1 font-display text-sm font-bold text-amber-100">
                Strict No-Refund Policy
              </p>
            </div>
          </div>
        </section>

        {/* Main Project Cards Section */}
        <section id="projects" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Available Projects
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Interact with each live UI mockup below or click &quot;Expand UI&quot; for a larger view.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300">
              <Phone className="h-3.5 w-3.5 text-emerald-400" />
              Direct WhatsApp: +91 {WHATSAPP_NUMBER_DISPLAY}
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onExpandPreview={(proj) => setExpandedProject(proj)}
              />
            ))}
          </div>

          {/* Coming Soon Teaser */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-dashed border-emerald-500/30 bg-emerald-500/[0.04] px-6 py-5 sm:flex-row">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-300">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-white">
                  More Projects Coming Soon
                </p>
                <p className="text-xs text-zinc-400">
                  New production-ready MERN, AI/ML, and Dockerized full-stack builds are currently in development.
                </p>
              </div>
            </div>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
            >
              Request Custom Build
            </a>
          </div>
        </section>

        {/* What's Included Section */}
        <section id="included" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              What&apos;s Included With Every Project
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Both projects are multi-service architectures with clean codebases, docs, and tests.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#0c0e16] p-5 transition hover:border-white/20"
                >
                  <div className="inline-flex rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-2.5 text-emerald-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Policy + Direct Contact CTA Banner */}
        <section id="policy" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#101320] via-[#0c0e16] to-[#0e1715] p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-3">
              <div className="space-y-3 lg:col-span-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-300">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>Important Purchase &amp; No-Refund Terms</span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Ready to get the source code?
                </h2>
                <p className="text-sm leading-relaxed text-zinc-300">
                  Click any WhatsApp button to message directly on{' '}
                  <span className="font-mono font-semibold text-white">
                    +91 {WHATSAPP_NUMBER_DISPLAY}
                  </span>{' '}
                  with the project name pre-filled. Please review the UI previews and tech stacks
                  carefully before purchasing.
                </p>
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-xs text-amber-200">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    <strong>Strict No-Refund Policy:</strong> Because these are downloadable digital
                    codebases, trained ML artifacts, and documentation packages, all sales are final
                    with <strong>no refunds</strong> once files are shared.
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-black/30 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Direct Seller Contact
                </p>
                <p className="font-mono text-2xl font-bold text-white">
                  +91 {WHATSAPP_NUMBER_DISPLAY}
                </p>
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400"
                >
                  <MessageCircle className="h-4.5 w-4.5" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={bothProjectsWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-zinc-200 transition hover:bg-white/10"
                >
                  <span>Inquire About Both (₹3,798 Total)</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#05060a] py-8 text-center text-xs text-zinc-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p>
            CodeVault Project Storefront • House Price Pred (₹1,999) &amp; CineMatch (₹1,799) •{' '}
            <span className="text-emerald-400">More Projects Coming Soon</span> •{' '}
            <span className="text-amber-300/90">No Refund on Digital Projects</span>
          </p>
          <p className="mt-1">
            Contact on WhatsApp:{' '}
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-emerald-400 hover:underline"
            >
              +91 {WHATSAPP_NUMBER_DISPLAY}
            </a>
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Button (Mobile & Desktop) */}
      <a
        href={generalWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Contact on WhatsApp ${WHATSAPP_NUMBER_DISPLAY}`}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-xs font-extrabold text-slate-950 shadow-2xl shadow-emerald-950/60 transition hover:scale-105 hover:bg-emerald-400"
      >
        <MessageCircle className="h-4.5 w-4.5" />
        <span className="hidden sm:inline">WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
      </a>

      {/* Expanded UI Modal */}
      <PreviewModal project={expandedProject} onClose={() => setExpandedProject(null)} />
    </div>
  );
}
