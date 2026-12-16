import React from 'react';
import { Music2, RotateCcw, Sliders, Volume2, VolumeX, X } from 'lucide-react';
import { AudioSettingsState, WorldEra } from '../types/archiverse';

interface AudioSettingsModalProps {
  settings: AudioSettingsState;
  era: WorldEra;
  onChangeSfxEnabled: (enabled: boolean) => void;
  onChangeSfxVolume: (volume: number) => void;
  onChangeBgmEnabled: (enabled: boolean) => void;
  onChangeBgmVolume: (volume: number) => void;
  onTestSfx: () => void;
  onResetDefaults: () => void;
  onClose: () => void;
}

export const AudioSettingsModal: React.FC<AudioSettingsModalProps> = ({
  settings,
  era,
  onChangeSfxEnabled,
  onChangeSfxVolume,
  onChangeBgmEnabled,
  onChangeBgmVolume,
  onTestSfx,
  onResetDefaults,
  onClose,
}) => {
  const bgmThemeLabel =
    era === 'prime_classical'
      ? 'Old Era Acoustic Chimes'
      : era === 'neo_cyber'
        ? 'New Era Ambient Synth'
        : 'Harmony Ambient Pad';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#0c1220] border border-slate-700/80 rounded-xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <Sliders className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="text-base font-semibold text-white">Audio Settings</h2>
              <p className="text-xs text-slate-400">
                Customize Sound Effects (FX) separate from Background Music
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Audio Settings"
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Dedicated Sound Effects (SFX) Control */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {settings.sfxEnabled && settings.sfxVolume > 0 ? (
                  <Volume2 className="w-4 h-4 text-sky-400" />
                ) : (
                  <VolumeX className="w-4 h-4 text-rose-400" />
                )}
                <div>
                  <div className="text-sm font-semibold text-white">Sound Effects (SFX)</div>
                  <div className="text-[11px] text-slate-400">
                    Building placement, rotation, upgrades &amp; alerts
                  </div>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={settings.sfxEnabled}
                onClick={() => onChangeSfxEnabled(!settings.sfxEnabled)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors min-w-[56px] ${
                  settings.sfxEnabled
                    ? 'bg-sky-500 text-slate-950 hover:bg-sky-400'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {settings.sfxEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="sfx-volume-slider" className="text-slate-300 font-medium">
                  Sound FX Volume
                </label>
                <span className="font-mono-num text-sky-300 font-semibold">
                  {settings.sfxEnabled ? `${settings.sfxVolume}%` : 'Muted'}
                </span>
              </div>
              <input
                id="sfx-volume-slider"
                type="range"
                min={0}
                max={100}
                step={1}
                value={settings.sfxVolume}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (!settings.sfxEnabled && val > 0) {
                    onChangeSfxEnabled(true);
                  }
                  onChangeSfxVolume(val);
                }}
                className="w-full accent-sky-400 cursor-pointer"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={onTestSfx}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-sky-200 cursor-pointer"
              >
                Test Sound FX
              </button>
            </div>
          </div>

          {/* Dedicated Background Music (BGM) Control */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Music2
                  className={`w-4 h-4 ${
                    settings.bgmEnabled && settings.bgmVolume > 0
                      ? 'text-amber-400'
                      : 'text-slate-500'
                  }`}
                />
                <div>
                  <div className="text-sm font-semibold text-white">Background Music</div>
                  <div className="text-[11px] text-slate-400">{bgmThemeLabel}</div>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={settings.bgmEnabled}
                onClick={() => onChangeBgmEnabled(!settings.bgmEnabled)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors min-w-[56px] ${
                  settings.bgmEnabled
                    ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {settings.bgmEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="bgm-volume-slider" className="text-slate-300 font-medium">
                  Music Volume
                </label>
                <span className="font-mono-num text-amber-300 font-semibold">
                  {settings.bgmEnabled ? `${settings.bgmVolume}%` : 'Muted'}
                </span>
              </div>
              <input
                id="bgm-volume-slider"
                type="range"
                min={0}
                max={100}
                step={1}
                value={settings.bgmVolume}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (!settings.bgmEnabled && val > 0) {
                    onChangeBgmEnabled(true);
                  }
                  onChangeBgmVolume(val);
                }}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={onResetDefaults}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-300 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-semibold cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
