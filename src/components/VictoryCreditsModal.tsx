import React from 'react';
import { Award, Coins, Globe2, Home, Play, Sparkles, Trophy, Users, X } from 'lucide-react';

interface VictoryCreditsModalProps {
  worldName: string;
  playerLevel: number;
  population: number;
  credits: number;
  completedGoals: number;
  totalGoals: number;
  allGoalsCompleted: boolean;
  onContinue: () => void;
  onReturnToTitle: () => void;
}

export const ARCHIVERSE_LOGO_URL = `${import.meta.env.BASE_URL}assets/images/game-title-logo.webp`;

export const VictoryCreditsModal: React.FC<VictoryCreditsModalProps> = ({
  worldName,
  playerLevel,
  population,
  credits,
  completedGoals,
  totalGoals,
  allGoalsCompleted,
  onContinue,
  onReturnToTitle,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-2xl max-h-[92dvh] bg-[#0c1220] border border-amber-400/45 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-slate-800/90 bg-slate-950/70">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
            <span className="text-xs sm:text-sm font-semibold tracking-wide text-amber-200 uppercase">
              {allGoalsCompleted ? 'Simulation Complete · Grand Finale' : 'ArchiVerse AI · End Credits'}
            </span>
          </div>
          <button
            type="button"
            onClick={onContinue}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto arch-scroll space-y-5">
          {/* Official ArchiVerse 3D Game Logo */}
          <div className="relative w-full max-w-[460px] mx-auto aspect-video rounded-xl overflow-hidden border border-amber-400/55 shadow-xl bg-[#080b12]">
            <img
              src={ARCHIVERSE_LOGO_URL}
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

          {/* Finale Message */}
          <div className="text-center space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-[11px] font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {allGoalsCompleted
                  ? `All ${totalGoals} City Goals Mastered!`
                  : `${completedGoals} of ${totalGoals} City Goals Completed`}
              </span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              {allGoalsCompleted
                ? `You Built a Legend in ${worldName}`
                : `${worldName} · Multiverse Chronicle`}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
              From ancient stone villages, farms, and trade caravans to soaring futuristic skylines, your parallel timelines thrive across every era.
            </p>
          </div>

          {/* Final Stats Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
            <div className="p-2.5 rounded-xl bg-slate-900/85 border border-slate-800">
              <div className="flex items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-slate-400">
                <Award className="w-3 h-3 text-amber-400" />
                <span>Level</span>
              </div>
              <div className="text-base sm:text-lg font-mono-num font-bold text-amber-300 mt-0.5">
                Lv.{playerLevel}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/85 border border-slate-800">
              <div className="flex items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-slate-400">
                <Users className="w-3 h-3 text-sky-400" />
                <span>Population</span>
              </div>
              <div className="text-base sm:text-lg font-mono-num font-bold text-sky-300 mt-0.5">
                {population.toLocaleString()}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/85 border border-slate-800">
              <div className="flex items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-slate-400">
                <Coins className="w-3 h-3 text-emerald-400" />
                <span>Treasury</span>
              </div>
              <div className="text-base sm:text-lg font-mono-num font-bold text-emerald-300 mt-0.5">
                {credits.toLocaleString()}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/85 border border-slate-800">
              <div className="flex items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-slate-400">
                <Globe2 className="w-3 h-3 text-purple-400" />
                <span>Goals</span>
              </div>
              <div className="text-base sm:text-lg font-mono-num font-bold text-purple-300 mt-0.5">
                {completedGoals}/{totalGoals}
              </div>
            </div>
          </div>

          {/* Dedicated End-of-Game Creators Plaque */}
          <div className="rounded-xl bg-gradient-to-r from-amber-500/12 via-sky-500/10 to-amber-500/12 border border-amber-400/45 p-4 text-center space-y-2">
            <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-amber-300/90 font-semibold">
              Created &amp; Designed By
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 font-display text-base sm:text-xl font-bold tracking-wider text-white">
              <span className="px-3 py-1 rounded-lg bg-slate-950/80 border border-amber-400/50 text-amber-200">
                EMAN FATIMA
              </span>
              <span className="text-sky-400 text-sm">✦</span>
              <span className="px-3 py-1 rounded-lg bg-slate-950/80 border border-sky-400/50 text-sky-200">
                INSHA KHALID
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              ArchiVerse: Build · Explore · Predict
            </div>
            <div className="pt-2 border-t border-slate-800/80 text-[10px] tracking-[0.18em] uppercase text-amber-200/90 font-semibold">
              © Owner: EMAN FATIMA · All Rights Reserved
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={onContinue}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>Continue Playing</span>
            </button>
            <button
              type="button"
              onClick={onReturnToTitle}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium text-sm cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Return to Title Screen</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
