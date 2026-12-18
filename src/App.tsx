import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  Dna,
  LayoutGrid,
  Minimize2,
  MousePointerClick,
  Rotate3d,
} from 'lucide-react';
import { BacteriaLabCanvas } from './components/BacteriaLabCanvas';
import { GitHubIcon, LinkedInIcon } from './components/BrandIcons';
import { OrganellePanel } from './components/OrganellePanel';
import { BACTERIA_HOTSPOTS, type BacterialHotspot } from './data/bacteriaNodes';
import { PROFILE } from './data/portfolioData';

export function App() {
  const [selectedHotspot, setSelectedHotspot] = useState<BacterialHotspot | null>(null);
  const [viewLayout, setViewLayout] = useState<'3d' | 'grid'>('3d');
  const [resetSignal, setResetSignal] = useState(0);

  const selectedIndex = selectedHotspot
    ? BACTERIA_HOTSPOTS.findIndex((h) => h.id === selectedHotspot.id)
    : -1;

  const handleZoomOut = () => {
    setSelectedHotspot(null);
    setResetSignal((n) => n + 1);
  };

  const handlePrev = () => {
    const idx = selectedIndex <= 0 ? BACTERIA_HOTSPOTS.length - 1 : selectedIndex - 1;
    setSelectedHotspot(BACTERIA_HOTSPOTS[idx]);
  };

  const handleNext = () => {
    const idx = selectedIndex >= BACTERIA_HOTSPOTS.length - 1 ? 0 : selectedIndex + 1;
    setSelectedHotspot(BACTERIA_HOTSPOTS[idx]);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedHotspot) {
        handleZoomOut();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedHotspot]);

  return (
    <div className="relative min-h-screen text-stone-900 selection:bg-orange-300/40 selection:text-stone-950 overflow-x-hidden">
      {/* Fullscreen Interactive 3D Glass Bacterium + Internal DNA */}
      <BacteriaLabCanvas
        selectedHotspot={viewLayout === '3d' ? selectedHotspot : null}
        onSelectHotspot={(spot) => {
          setViewLayout('3d');
          setSelectedHotspot(spot);
        }}
        resetSignal={resetSignal}
        showPins={viewLayout === '3d'}
      />

      {/* Top Warm Frosted-Glass Navigation HUD */}
      <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3 pointer-events-none">
        <nav className="max-w-7xl mx-auto glass-nav rounded-2xl px-4 py-2.5 flex items-center justify-between gap-3 pointer-events-auto">
          <button
            type="button"
            onClick={() => {
              setViewLayout('3d');
              handleZoomOut();
            }}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white shadow-md shadow-orange-500/20 group-hover:scale-105 transition">
              <Dna className="w-5 h-5" />
            </span>
            <div>
              <div className="font-display font-bold text-sm sm:text-base text-stone-900 leading-tight">
                {PROFILE.name}
              </div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-orange-700 font-semibold">
                {PROFILE.role}
              </div>
            </div>
          </button>

          {viewLayout === '3d' && (
            <div className="hidden lg:flex items-center gap-4 text-[11px] font-mono-tech text-stone-600">
              <span className="inline-flex items-center gap-1.5">
                <Rotate3d className="w-3.5 h-3.5 text-orange-600" />
                Drag 360° to Rotate
              </span>
              <span className="text-orange-300">•</span>
              <span className="inline-flex items-center gap-1.5">
                <MousePointerClick className="w-3.5 h-3.5 text-teal-700" />
                Click Any Part to Zoom &amp; Inspect
              </span>
            </div>
          )}

          <div className="flex items-center gap-2">
            {selectedHotspot && viewLayout === '3d' && (
              <button
                type="button"
                onClick={handleZoomOut}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono-tech bg-orange-100 border border-orange-300 text-orange-800 hover:bg-orange-200 transition cursor-pointer"
              >
                <Minimize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Full Helix</span>
              </button>
            )}

            <div className="flex items-center rounded-xl bg-orange-50/90 border border-orange-200 p-1 text-[11px] font-mono-tech">
              <button
                type="button"
                aria-pressed={viewLayout === '3d'}
                onClick={() => setViewLayout('3d')}
                className={`px-2.5 py-1 rounded-lg inline-flex items-center gap-1 transition cursor-pointer ${
                  viewLayout === '3d'
                    ? 'bg-orange-600 text-white font-semibold shadow-sm'
                    : 'text-stone-700 hover:text-stone-950'
                }`}
              >
                <Compass className="w-3 h-3" />
                3D DNA
              </button>
              <button
                type="button"
                aria-pressed={viewLayout === 'grid'}
                onClick={() => setViewLayout('grid')}
                className={`px-2.5 py-1 rounded-lg inline-flex items-center gap-1 transition cursor-pointer ${
                  viewLayout === 'grid'
                    ? 'bg-teal-700 text-white font-semibold shadow-sm'
                    : 'text-stone-700 hover:text-stone-950'
                }`}
              >
                <LayoutGrid className="w-3 h-3" />
                All Details
              </button>
            </div>

            <a
              href="https://helixforge-studio.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-orange-600 to-amber-500 text-white hover:opacity-95 transition shadow-sm"
            >
              HelixForge
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </nav>
      </header>

      {/* 3D INTERACTIVE MODE */}
      {viewLayout === '3d' && (
        <>
          {!selectedHotspot && (
            <div className="fixed z-20 left-3 sm:left-6 top-20 max-w-[310px] pointer-events-none">
              <div className="glass-panel rounded-2xl p-4 space-y-2 pointer-events-auto">
                <div className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-wider text-orange-700 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-orange-500 pulse-bio" />
                  3D Interactive Bio-Organism Portfolio
                </div>
                <h1 className="text-lg sm:text-xl font-bold text-stone-900 leading-snug">
                  Explore Inside the 3D DNA Double Helix
                </h1>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Rotate 360° around the sculptural 3D DNA double helix and click any base-pair groove, plasmid, or receptor to zoom in and inspect Jaghannathan&apos;s work.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedHotspot(BACTERIA_HOTSPOTS[0])}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-orange-600 to-amber-500 text-white hover:opacity-95 transition cursor-pointer shadow-sm"
                  >
                    Start Guided Tour
                  </button>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg bg-white/85 border border-orange-200 text-stone-700 hover:border-orange-500 transition"
                    aria-label="GitHub"
                  >
                    <GitHubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg bg-white/85 border border-orange-200 text-stone-700 hover:border-orange-500 transition"
                    aria-label="LinkedIn"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {selectedHotspot && (
            <OrganellePanel
              hotspot={selectedHotspot}
              currentIndex={selectedIndex}
              totalCount={BACTERIA_HOTSPOTS.length}
              onClose={handleZoomOut}
              onPrev={handlePrev}
              onNext={handleNext}
            />
          )}

          <div className="fixed bottom-3 inset-x-0 z-30 px-3 sm:px-6 pointer-events-none">
            <div className="max-w-7xl mx-auto glass-nav rounded-2xl px-3 py-2 flex items-center justify-start xl:justify-center gap-1.5 overflow-x-auto dark-scroll pointer-events-auto">
              {BACTERIA_HOTSPOTS.map((spot) => {
                const active = selectedHotspot?.id === spot.id;
                const shortPill = spot.organelleName
                  .replace('Chromosomal ', '')
                  .replace('Circular ', '')
                  .replace(' Complex', '')
                  .replace(' Node', '')
                  .replace('DNA Major Groove', 'HelixForge')
                  .replace('DNA Transcription Hub', 'GSE10072')
                  .replace('Polymerase', 'Offline AI')
                  .replace('3′ Promoter', 'Contact')
                  .replace('5′ Telomere', 'Shigella NGS')
                  .replace('Minor Groove', 'Soil Meta')
                  .replace('Nucleoid Core', 'Identity')
                  .split(' — ')[0];
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedHotspot(spot)}
                    className={`px-2 py-1 rounded-xl text-[11px] font-mono-tech whitespace-nowrap border transition flex items-center gap-1.5 cursor-pointer shrink-0 ${
                      active
                        ? 'bg-orange-600 text-white border-orange-700 font-semibold shadow-sm'
                        : 'bg-white/85 text-stone-800 border-orange-200 hover:border-orange-400'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: active ? '#ffffff' : spot.color }}
                    />
                    {shortPill}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* ALL DETAILS GRID VIEW */}
      {viewLayout === 'grid' && (
        <div className="fixed inset-0 z-20 overflow-y-auto bg-orange-50/85 backdrop-blur-md">
          <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-16">
            <div className="glass-panel rounded-2xl p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-stone-900">
                  {PROFILE.name} — {PROFILE.role}
                </h1>
                <p className="text-sm text-stone-600 mt-1">
                  {PROFILE.degree} · {PROFILE.university} · Click any card to jump into its 3D bacterial region.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewLayout('3d')}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-orange-600 to-amber-500 text-white shrink-0 cursor-pointer shadow-sm"
              >
                Return to 3D Bacterium
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BACTERIA_HOTSPOTS.map((spot) => (
                <article
                  key={spot.id}
                  className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] text-orange-700 font-semibold">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: spot.color }}
                        />
                        {spot.organelleName}
                      </span>
                      <span className="font-mono-tech text-[10px] text-teal-700">
                        {spot.categoryLabel}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-stone-900">{spot.title}</h2>
                    <p className="text-xs text-stone-600 leading-relaxed">{spot.summary}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-orange-200/70">
                    <button
                      type="button"
                      onClick={() => {
                        setViewLayout('3d');
                        setSelectedHotspot(spot);
                      }}
                      className="text-xs font-semibold text-orange-700 hover:text-orange-900 inline-flex items-center gap-1 cursor-pointer"
                    >
                      Zoom to 3D Organelle
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    {spot.liveUrl && (
                      <a
                        href={spot.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono-tech text-teal-700 hover:underline"
                      >
                        Live Site ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </main>
        </div>
      )}
    </div>
  );
}
