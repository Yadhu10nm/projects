import { useEffect } from 'react';
import { X, MessageCircle } from 'lucide-react';
import NammaHomesPreview from './NammaHomesPreview';
import CineMatchPreview from './CineMatchPreview';
import { buildWhatsAppUrl, WHATSAPP_NUMBER_DISPLAY } from '../data/projects';

export default function PreviewModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const whatsappHref = buildWhatsAppUrl({
    projectName: project.name,
    price: project.discountedPrice,
    originalPrice: project.originalPrice,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} interactive UI preview`}
    >
      <div
        className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0c0e17] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-[#111422] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="font-mono text-xs text-zinc-300">
              {project.slug}.preview — Interactive UI Demo
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Buy ₹{project.discountedPrice.toLocaleString('en-IN')} on WhatsApp
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close UI preview"
              className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="h-[460px] w-full overflow-hidden">
          {project.id === 'house-price-pred' ? (
            <NammaHomesPreview expanded />
          ) : (
            <CineMatchPreview expanded />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0a0c14] px-4 py-2.5 text-xs text-zinc-400">
          <span>
            Strict <strong className="text-amber-300">No Refund Policy</strong> applies to all digital source code purchases.
          </span>
          <span className="font-mono text-zinc-300">
            WhatsApp Contact: +91 {WHATSAPP_NUMBER_DISPLAY}
          </span>
        </div>
      </div>
    </div>
  );
}
