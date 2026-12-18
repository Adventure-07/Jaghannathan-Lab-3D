import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Dna,
  Mail,
  Minimize2,
  Phone,
  X,
} from 'lucide-react';
import type { BacterialHotspot } from '../data/bacteriaNodes';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface OrganellePanelProps {
  hotspot: BacterialHotspot;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function OrganellePanel({
  hotspot,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
}: OrganellePanelProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <aside
      role="region"
      aria-label={`${hotspot.organelleName} details`}
      className="fixed z-30 right-3 sm:right-6 top-20 bottom-20 w-[calc(100vw-1.5rem)] sm:w-[440px] flex flex-col glass-panel rounded-2xl border border-orange-300/60 shadow-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 pt-4 pb-3 border-b border-orange-200/70 flex items-start justify-between gap-3 bg-white/55">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: hotspot.color }}
            />
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-orange-700 font-semibold truncate">
              {hotspot.organelleName}
            </span>
          </div>
          <div className="text-[11px] font-mono-tech text-teal-700 mt-1">
            {hotspot.categoryLabel} · Locus {currentIndex + 1}/{totalCount}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          title="Zoom out to full bacterium"
          aria-label="Zoom out and close details"
          className="p-2 rounded-lg bg-white/80 border border-orange-200 text-stone-600 hover:text-stone-950 hover:border-orange-400 transition cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto dark-scroll px-5 py-4 space-y-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 leading-tight">
            {hotspot.title}
          </h2>
          <p className="font-mono-tech text-xs text-teal-700 mt-1.5">{hotspot.subtitle}</p>
        </div>

        <div className="rounded-xl bg-orange-50/90 border border-orange-200/80 p-3.5">
          <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-orange-700 font-semibold mb-1">
            <Dna className="w-3.5 h-3.5" />
            Biological Context: {hotspot.biologicalRole}
          </div>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            {hotspot.summary}
          </p>
        </div>

        {(hotspot.liveUrl || hotspot.githubUrl) && !hotspot.isContact && (
          <div className="flex flex-wrap gap-2">
            {hotspot.liveUrl && (
              <a
                href={hotspot.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-orange-600 to-amber-500 text-white hover:opacity-95 transition shadow-md shadow-orange-500/20"
              >
                Launch Live Site
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            {hotspot.githubUrl && (
              <a
                href={hotspot.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-white/90 border border-orange-200 text-stone-800 hover:border-orange-400 transition"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                GitHub
              </a>
            )}
          </div>
        )}

        {hotspot.metrics && hotspot.metrics.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {hotspot.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl bg-white/80 border border-orange-200/70 p-2.5 text-center"
              >
                <div className="text-sm sm:text-base font-bold text-stone-900">{m.value}</div>
                <div className="text-[10px] text-stone-500 mt-0.5 leading-tight">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {hotspot.isContact ? (
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full rounded-xl bg-white/85 border border-orange-200 px-3.5 py-3 flex items-center justify-between gap-2 hover:border-orange-400 transition cursor-pointer text-left"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-orange-600 shrink-0" />
                <span className="text-xs sm:text-sm text-stone-900 truncate">{PROFILE.email}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono-tech text-teal-700 shrink-0">
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </span>
            </button>

            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="w-full rounded-xl bg-white/85 border border-orange-200 px-3.5 py-3 flex items-center justify-between gap-2 hover:border-orange-400 transition"
            >
              <span className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-700" />
                <span className="text-xs sm:text-sm text-stone-900">{PROFILE.phone}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-stone-500" />
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white/85 border border-orange-200 px-3 py-2.5 flex items-center justify-center gap-2 text-xs font-medium text-stone-900 hover:border-orange-400 transition"
              >
                <LinkedInIcon className="w-4 h-4 text-orange-600" />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white/85 border border-orange-200 px-3 py-2.5 flex items-center justify-center gap-2 text-xs font-medium text-stone-900 hover:border-orange-400 transition"
              >
                <GitHubIcon className="w-4 h-4 text-teal-700" />
                GitHub
              </a>
            </div>
          </div>
        ) : (
          <ul className="space-y-2 text-xs sm:text-sm text-stone-700 list-disc pl-4">
            {hotspot.highlights.map((item) => (
              <li key={item} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-1.5 pt-1">
          {hotspot.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md bg-white/85 border border-orange-200/80 text-stone-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Controls */}
      <div className="px-4 py-3 border-t border-orange-200/70 bg-white/60 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-orange-200 text-stone-800 hover:border-orange-400 transition cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Prev
        </button>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono-tech text-orange-700 hover:text-orange-900 transition cursor-pointer"
        >
          <Minimize2 className="w-3.5 h-3.5" />
          Zoom Out
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-orange-600 text-white hover:bg-orange-700 transition cursor-pointer"
        >
          Next
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
}
