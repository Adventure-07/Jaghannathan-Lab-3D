import { ArrowUpRight, Cpu, Dna, Layers, X } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import type { SpecimenProject } from '../data/portfolioData';

interface SpecimenModalProps {
  project: SpecimenProject | null;
  onClose: () => void;
}

export function SpecimenModal({ project, onClose }: SpecimenModalProps) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} specimen details`}
      data-interactive-ui="true"
    >
      <div
        className="glass-panel dark-scroll rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative border border-sky-400/30 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close specimen inspector"
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-900/70 border border-slate-700/60 text-slate-300 hover:text-white hover:border-sky-400/50 transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-wrap items-center gap-2.5 mb-3">
          <span
            className="w-3 h-3 rounded-full shadow-lg"
            style={{
              backgroundColor: project.accentColor,
              boxShadow: `0 0 12px ${project.accentColor}`,
            }}
          />
          <span className="font-mono-tech text-xs uppercase tracking-wider text-sky-300">
            Rung 0{project.rungIndex + 1} // {project.badge}
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {project.title}
        </h3>
        <p className="font-mono-tech text-xs text-teal-300 mt-1.5">
          Specimen Payload: {project.organismOrDataset}
        </p>

        <p className="text-slate-200 text-sm sm:text-base leading-relaxed mt-4">
          {project.summary}
        </p>

        {/* Biological Data Inside the Helix */}
        <div className="mt-5 rounded-xl bg-sky-950/40 border border-sky-400/20 p-4">
          <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-sky-300 mb-1.5">
            <Dna className="w-4 h-4" />
            Biological &amp; Technical Payload Inside Helix
          </div>
          <p className="text-slate-200 text-sm leading-relaxed">
            {project.biologicalDataInside}
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3 mt-5">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl bg-slate-900/65 border border-slate-700/50 p-3 text-center"
            >
              <div className="text-base sm:text-lg font-bold text-white">{m.value}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Highlights */}
        <div className="mt-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-slate-400">
            <Layers className="w-3.5 h-3.5 text-teal-300" />
            Engineering &amp; Scientific Execution
          </div>
          <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
            {project.highlights.map((item) => (
              <li key={item} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Stack */}
        <div className="mt-5 pt-4 border-t border-slate-700/50 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5 items-center">
            <Cpu className="w-3.5 h-3.5 text-sky-400 mr-1" />
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md bg-slate-900/80 border border-slate-700/60 text-sky-200"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-slate-900/80 border border-slate-600/60 text-slate-200 hover:border-sky-400 transition"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 hover:opacity-90 transition"
              >
                Launch Live App
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
