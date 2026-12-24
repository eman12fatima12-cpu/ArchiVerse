import React from 'react';
import { Globe2, Home, Play, Save, Sliders, Trophy } from 'lucide-react';
import { PWAInstallButton } from '../hooks/usePWA';
import { AudioSettingsState } from '../types/archiverse';

interface PauseModalProps {
  worldName: string;
  saveStatus: string | null;
  audioSettings: AudioSettingsState;
  onResume: () => void;
  onSaveNow: () => void;
  onOpenAudioSettings: () => void;
  onOpenWorlds: () => void;
  onOpenFinale: () => void;
  onReturnToTitle: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  worldName,
  saveStatus,
  audioSettings,
  onResume,
  onSaveNow,
  onOpenAudioSettings,
  onOpenWorlds,
  onOpenFinale,
  onReturnToTitle,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-[#0c1220] border border-slate-700/80 rounded-xl p-5 shadow-2xl space-y-4">
        <div className="w-full aspect-video rounded-lg overflow-hidden border border-amber-400/50 bg-[#080b12]">
          <img
            src={`${import.meta.env.BASE_URL}assets/images/game-title-logo.webp`}
            alt="ArchiVerse 3D Game Logo"
            width={800}
            height={450}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain block"
          />
        </div>

        <div className="text-center">
          <div className="text-[11px] uppercase tracking-[0.2em] text-amber-400 font-semibold">
            Simulation Paused
          </div>
          <h2 className="font-display text-2xl font-bold text-white mt-1">{worldName}</h2>
          {saveStatus && <p className="text-xs text-emerald-400 mt-1">{saveStatus}</p>}
        </div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={onResume}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>Resume City Builder</span>
          </button>

          <button
            type="button"
            onClick={onOpenAudioSettings}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm font-medium cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-sky-400" />
              <span>Audio Settings</span>
            </span>
            <span className="text-[11px] font-mono-num text-slate-400">
              FX {audioSettings.sfxEnabled ? `${audioSettings.sfxVolume}%` : 'OFF'} · Music{' '}
              {audioSettings.bgmEnabled ? `${audioSettings.bgmVolume}%` : 'OFF'}
            </span>
          </button>

          <button
            type="button"
            onClick={onSaveNow}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm font-medium cursor-pointer"
          >
            <Save className="w-4 h-4 text-emerald-400" />
            <span>Save Multiverse State</span>
          </button>

          <button
            type="button"
            onClick={onOpenWorlds}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm font-medium cursor-pointer"
          >
            <Globe2 className="w-4 h-4 text-sky-400" />
            <span>Switch / Generate World</span>
          </button>

          <button
            type="button"
            onClick={onOpenFinale}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-amber-200 text-sm font-medium cursor-pointer"
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>End Credits &amp; Finale</span>
          </button>

          <PWAInstallButton fullWidth label="Download / Install App" />

          <button
            type="button"
            onClick={onReturnToTitle}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 text-sm cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Return to Title Screen</span>
          </button>
        </div>

        <div className="pt-2 border-t border-slate-800/80 text-center space-y-0.5">
          <div className="text-[11px] text-amber-300/90 font-semibold tracking-wider">
            Created by EMAN FATIMA &amp; INSHA KHALID
          </div>
          <div className="text-[10px] text-slate-400 tracking-wider">
            © Owner: <span className="text-amber-200 font-semibold">EMAN FATIMA</span> · All Rights Reserved
          </div>
        </div>
      </div>
    </div>
  );
};
