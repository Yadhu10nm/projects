import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Layers,
  Maximize2,
  MessageCircle,
  PackageCheck,
  Sparkles,
  Tag,
} from 'lucide-react';
import NammaHomesPreview from './NammaHomesPreview';
import CineMatchPreview from './CineMatchPreview';
import { buildWhatsAppUrl, WHATSAPP_NUMBER_DISPLAY } from '../data/projects';

export default function ProjectCard({ project, onExpandPreview }) {
  const [copied, setCopied] = useState(false);
  const [activeInfoTab, setActiveInfoTab] = useState('overview');

  const isEmerald = project.accent === 'emerald';
  const savings = project.originalPrice - project.discountedPrice;

  const prefilledMessage = `Hi! I'm interested to buy the "${project.name}" project (Discounted Price: ₹${project.discountedPrice.toLocaleString(
    'en-IN'
  )}, Original: ₹${project.originalPrice.toLocaleString(
    'en-IN'
  )}). Please share the payment & source code delivery details.`;

  const whatsappUrl = buildWhatsAppUrl({
    projectName: project.name,
    price: project.discountedPrice,
    originalPrice: project.originalPrice,
    customMessage: prefilledMessage,
  });

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(prefilledMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be blocked in insecure contexts; ignore silently
    }
  };

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-[#0c0e16]/90 shadow-2xl transition-all duration-300 ${
        isEmerald
          ? 'border-emerald-500/25 hover:border-emerald-400/50 hover:shadow-emerald-950/30'
          : 'border-rose-500/25 hover:border-rose-400/50 hover:shadow-rose-950/30'
      }`}
    >
      {/* Top Ambient Accent Line */}
      <div
        className={`h-1 w-full bg-gradient-to-r ${
          isEmerald
            ? 'from-teal-400 via-emerald-400 to-amber-400'
            : 'from-rose-500 via-pink-500 to-amber-400'
        }`}
      />

      {/* Interactive UI Showcase Window */}
      <div className="border-b border-white/10 bg-[#08090f] p-3.5 sm:p-4">
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0e101a] shadow-inner">
          {/* Browser Chrome */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#131624] px-3 py-2">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="hidden font-mono text-[11px] text-zinc-400 sm:inline">
                live-ui://{project.slug}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onExpandPreview(project)}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-zinc-200 transition hover:bg-white/10 hover:text-white"
            >
              <Maximize2 className="h-3 w-3" />
              <span>Expand UI</span>
            </button>
          </div>

          {/* Interactive App UI Viewport */}
          <div className="h-[325px] w-full overflow-hidden">
            {project.id === 'house-price-pred' ? <NammaHomesPreview /> : <CineMatchPreview />}
          </div>
        </div>
      </div>

      {/* Card Body: Name, Description, Metrics, Stack, Price, No Refund & WhatsApp CTA */}
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        {/* Badge + Discount Pill */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
              isEmerald
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {project.badge}
          </span>

          <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-xs font-bold text-amber-300">
            <Tag className="h-3 w-3" />
            {project.discountPercent}% OFF • Save ₹{savings.toLocaleString('en-IN')}
          </span>
        </div>

        {/* Project Name & Tagline */}
        <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {project.name}
        </h2>
        <p className="mt-1 text-sm font-medium text-zinc-300">{project.tagline}</p>

        {/* Key Metrics Strip */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
            >
              <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                {metric.label}
              </p>
              <p className="mt-0.5 font-display text-sm font-bold text-white">{metric.value}</p>
            </div>
          ))}
        </div>

        {/* Description / Highlights / Deliverables Switcher */}
        <div className="mt-5">
          <div className="inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1 text-xs font-semibold">
            {[
              { id: 'overview', label: 'About Project' },
              { id: 'highlights', label: 'Key Features' },
              { id: 'deliverables', label: 'What You Get' },
            ].map((tabItem) => (
              <button
                key={tabItem.id}
                type="button"
                onClick={() => setActiveInfoTab(tabItem.id)}
                className={`rounded-lg px-3 py-1.5 transition ${
                  activeInfoTab === tabItem.id
                    ? 'bg-white/15 text-white shadow-xs'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {tabItem.label}
              </button>
            ))}
          </div>

          <div className="mt-3 min-h-[112px]">
            {activeInfoTab === 'overview' && (
              <p className="text-sm leading-relaxed text-zinc-300">{project.description}</p>
            )}

            {activeInfoTab === 'highlights' && (
              <ul className="space-y-1.5 text-sm text-zinc-300">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        isEmerald ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeInfoTab === 'deliverables' && (
              <ul className="space-y-1.5 text-sm text-zinc-300">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <PackageCheck
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        isEmerald ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Tech Stack Section */}
        <div className="mt-5 border-t border-white/10 pt-4">
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            <Layers className="h-3.5 w-3.5" />
            <span>Full Tech Stack</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech.name}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-200"
              >
                <span className="text-[10px] font-semibold text-zinc-500">{tech.category}</span>
                <span>{tech.name}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Pricing + No Refund Notice + WhatsApp Contact CTA */}
        <div className="mt-auto pt-6">
          <div className="rounded-2xl border border-white/10 bg-[#080a10] p-4 sm:p-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Limited-Time Discount Price
                </p>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                    ₹{project.discountedPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-base font-semibold text-zinc-500 line-through">
                    ₹{project.originalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-bold text-emerald-300">
                    -{project.discountPercent}%
                  </span>
                </div>
              </div>

              <div className="text-right text-xs text-zinc-400">
                <p className="font-medium text-zinc-300">One-time purchase</p>
                <p>Full source code + docs</p>
              </div>
            </div>

            {/* Mandatory No Refund Policy Badge inside each card */}
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <p className="leading-relaxed">
                <strong className="font-bold text-amber-300">No Refund:</strong>{' '}
                {project.noRefundNotice.replace('No Refund Policy: ', '')}
              </p>
            </div>

            {/* WhatsApp Buy / Contact Button */}
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-950/50 transition hover:bg-emerald-400 active:scale-[0.99]"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                <span>Buy / Contact on WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                title="Copy pre-filled WhatsApp message"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-xs font-semibold text-zinc-200 transition hover:bg-white/10"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Msg</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
