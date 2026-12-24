import React, { useEffect } from 'react';
import { ArrowRight, Globe2, Layers, Smartphone, Sparkles } from 'lucide-react';
import { ERA_THEMES } from '../data/presets';
import { PWAInstallBanner, PWAInstallButton } from '../hooks/usePWA';
import { WorldRecord } from '../types/archiverse';

interface TitleScreenProps {
  worlds: WorldRecord[];
  activeWorldId: string;
  screenRotated: boolean;
  onSelectWorld: (id: string) => void;
  onEnterSimulation: () => void;
  onOpenWorldGenerator: () => void;
  onTogglePhoneRotate: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  worlds,
  activeWorldId,
  screenRotated,
  onSelectWorld,
  onEnterSimulation,
  onOpenWorldGenerator,
  onTogglePhoneRotate,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON') return;
        e.preventDefault();
        onEnterSimulation();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onEnterSimulation]);

  return (
    <div className="fixed inset-0 z-20 overflow-y-auto arch-scroll flex flex-col justify-between gap-5 p-4 sm:p-6 md:p-10">
      {/* Subtle calm gradient scrim for legibility without blocking the live 3D city */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 22% 38%, rgba(8,11,18,0.84) 0%, rgba(8,11,18,0.45) 48%, rgba(8,11,18,0.14) 100%)',
        }}
      />

      {/* Top header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-slate-950/85 border border-slate-700/60 text-[11px] sm:text-xs tracking-wider uppercase text-slate-300">
          <Layers className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="truncate">3D Parallel-World Simulation</span>
        </div>
        <div className="flex items-center gap-2">
          <PWAInstallButton compact />
          <button
            type="button"
            onClick={onTogglePhoneRotate}
            title="Rotate Full Game Screen for Phone / Tablet (Portrait <-> Landscape)"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
              screenRotated
                ? 'bg-amber-500 border-amber-400 text-slate-950 font-semibold'
                : 'bg-slate-950/85 hover:bg-slate-900 border-slate-700/70 text-slate-200'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>{screenRotated ? 'Normal View' : 'Rotate Screen'}</span>
          </button>
          <button
            type="button"
            onClick={onOpenWorldGenerator}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-950/85 hover:bg-slate-900 border border-slate-700/70 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
          >
            <Globe2 className="w-3.5 h-3.5 text-sky-400" />
            <span>World Generator</span>
          </button>
        </div>
      </div>

      {/* Main Title Lockup */}
      <div className="relative z-10 max-w-xl my-auto">
        <div className="mb-3 sm:mb-4">
          <div className="relative w-full max-w-[340px] sm:max-w-[420px] aspect-video rounded-xl overflow-hidden border border-amber-400/60 shadow-2xl bg-[#080b12] mb-2.5">
            <img
              src={`${import.meta.env.BASE_URL}assets/images/game-title-logo.webp`}
              alt="ArchiVerse 3D Game Logo"
              width={800}
              height={450}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain block"
            />
          </div>
          <div className="flex items-center gap-2.5">
            <img
              src={`${import.meta.env.BASE_URL}assets/images/game-icon.webp`}
              alt="ArchiVerse Game Icon"
              width={40}
              height={40}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-amber-400/60 shadow-md shrink-0"
            />
            <div className="min-w-0">
              <h1 className="font-display text-lg sm:text-2xl font-bold tracking-wide text-white leading-tight">
                ARCHIVERSE <span className="text-amber-400">3D</span>
              </h1>
              <p className="text-[10px] sm:text-xs tracking-[0.14em] uppercase text-sky-300 font-medium truncate">
                Parallel Timeline City Builder
              </p>
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm md:text-base text-slate-200 leading-relaxed mb-3 sm:mb-4 max-w-lg">
          Build thriving 3D worlds in <strong>Old Era</strong> &amp; <strong>New Era</strong>! Raise Cows, Sheep, Goats &amp; Horses, deliver Milk to Shops, run Camel Caravans &amp; Trade Markets, unlock Zoos, Parks, Food Streets &amp; Pyramids.
        </p>

        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 mb-4 sm:mb-5 max-w-lg text-[10px] sm:text-[11px]">
          <div className="p-2 sm:p-2.5 rounded-lg bg-slate-950/85 border border-slate-700/70">
            <div className="font-semibold text-amber-300">1. Build</div>
            <div className="text-slate-300 mt-0.5 hidden sm:block">Place Farms, Milk Shops, Trees &amp; Roads</div>
          </div>
          <div className="p-2 sm:p-2.5 rounded-lg bg-slate-950/85 border border-slate-700/70">
            <div className="font-semibold text-emerald-300">2. Trade</div>
            <div className="text-slate-300 mt-0.5 hidden sm:block">Ship Milk &amp; Crops in Trade Market</div>
          </div>
          <div className="p-2 sm:p-2.5 rounded-lg bg-slate-950/85 border border-slate-700/70">
            <div className="font-semibold text-sky-300">3. Level Up</div>
            <div className="text-slate-300 mt-0.5 hidden sm:block">Unlock Zoos, Pyramids &amp; Castles</div>
          </div>
        </div>

        {/* Active World Selector Cards */}
        <div className="mb-4 sm:mb-6">
          <div className="text-[11px] uppercase tracking-wider text-slate-400 mb-2 font-medium">
            Select Starting Reality
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {worlds.slice(0, 3).map((w) => {
              const active = w.id === activeWorldId;
              const era = ERA_THEMES[w.era];
              const tl = w.timelines[w.activeTimelineId];
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => onSelectWorld(w.id)}
                  className={`text-left p-2.5 sm:p-3 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900/95 border-amber-400/90 text-white'
                      : 'bg-slate-950/80 border-slate-800 hover:border-slate-600 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className="text-xs font-semibold truncate">{w.name}</span>
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: era.accentHex }}
                    />
                  </div>
                  <div className="text-[11px] font-medium truncate" style={{ color: era.accentHex }}>
                    {era.name}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate mt-0.5">{era.tagline}</div>
                  <div className="text-[11px] font-mono-num text-sky-300 mt-1">
                    Pop {tl?.metrics.population ?? 0} · {Object.keys(w.timelines).length} branch
                    {Object.keys(w.timelines).length > 1 ? 'es' : ''}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Primary CTA */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onEnterSimulation}
            className="inline-flex items-center gap-2.5 px-5 py-3 sm:px-6 sm:py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 active:scale-[0.99] text-slate-950 font-semibold text-sm tracking-wide transition cursor-pointer shadow-lg"
          >
            <span>Enter 3D Simulation</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenWorldGenerator}
            className="inline-flex items-center gap-2 px-4 py-3 sm:py-3.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm font-medium transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span>Create Parallel World</span>
          </button>
        </div>

        <div className="mt-3">
          <PWAInstallBanner />
        </div>
      </div>

      {/* Control-hint & Creators Footer */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-400 font-mono-num">
        <span className="hidden sm:inline">
          Click Place · R Rotate · Drag Orbit · Scroll Zoom · Space Advance Epoch · H Zen HUD · Esc Pause
        </span>
        <span className="sm:hidden">
          Tap Place · Drag Rotate · Pinch Zoom · Smooth Offline Ready
        </span>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
          <span className="text-amber-300/90 font-semibold tracking-wider">
            Created by EMAN FATIMA &amp; INSHA KHALID
          </span>
          <span className="text-slate-500">·</span>
          <span className="text-amber-200 font-semibold tracking-wider">
            © Owner: EMAN FATIMA
          </span>
        </div>
      </div>
    </div>
  );
};
