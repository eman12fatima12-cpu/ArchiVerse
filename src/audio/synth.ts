import { AudioSettingsState, BuildingType, WorldEra } from '../types/archiverse';

const AUDIO_PREFS_KEY = 'archiverse_audio_prefs_v1';

const DEFAULT_AUDIO_SETTINGS: AudioSettingsState = {
  sfxEnabled: true,
  sfxVolume: 80,
  bgmEnabled: true,
  bgmVolume: 45,
};

function clampVol(val: number): number {
  if (!Number.isFinite(val)) return 80;
  return Math.max(0, Math.min(100, Math.round(val)));
}

function loadAudioSettings(): AudioSettingsState {
  if (typeof window === 'undefined') return { ...DEFAULT_AUDIO_SETTINGS };
  try {
    const raw = window.localStorage.getItem(AUDIO_PREFS_KEY);
    if (!raw) return { ...DEFAULT_AUDIO_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<AudioSettingsState>;
    return {
      sfxEnabled: typeof parsed.sfxEnabled === 'boolean' ? parsed.sfxEnabled : DEFAULT_AUDIO_SETTINGS.sfxEnabled,
      sfxVolume: typeof parsed.sfxVolume === 'number' ? clampVol(parsed.sfxVolume) : DEFAULT_AUDIO_SETTINGS.sfxVolume,
      bgmEnabled: typeof parsed.bgmEnabled === 'boolean' ? parsed.bgmEnabled : DEFAULT_AUDIO_SETTINGS.bgmEnabled,
      bgmVolume: typeof parsed.bgmVolume === 'number' ? clampVol(parsed.bgmVolume) : DEFAULT_AUDIO_SETTINGS.bgmVolume,
    };
  } catch {
    return { ...DEFAULT_AUDIO_SETTINGS };
  }
}

function saveAudioSettings(settings: AudioSettingsState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AUDIO_PREFS_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage errors
  }
}

class SynthAudioEngine {
  private ctx: AudioContext | null = null;
  private sfxGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private settings: AudioSettingsState = loadAudioSettings();
  private currentEra: WorldEra = 'prime_classical';
  private bgmTimer: number | null = null;
  private bgmStep = 0;
  private bgmStarted = false;

  private ensureContext(allowWhenSfxOff = false): AudioContext | null {
    if (!allowWhenSfxOff && (!this.settings.sfxEnabled || this.settings.sfxVolume <= 0)) {
      return null;
    }
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.sfxGain = this.ctx.createGain();
      this.bgmGain = this.ctx.createGain();
      this.sfxGain.connect(this.ctx.destination);
      this.bgmGain.connect(this.ctx.destination);
      this.applyGains();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private applyGains(): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.sfxGain) {
      const sfxTarget = this.settings.sfxEnabled ? (this.settings.sfxVolume / 100) * 1.1 : 0;
      this.sfxGain.gain.setTargetAtTime(sfxTarget, now, 0.02);
    }
    if (this.bgmGain) {
      const bgmTarget = this.settings.bgmEnabled ? (this.settings.bgmVolume / 100) * 0.28 : 0;
      this.bgmGain.gain.setTargetAtTime(bgmTarget, now, 0.08);
    }
  }

  public unlockAndStartMusic(): void {
    const ctx = this.ensureContext(true);
    if (!ctx) return;
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.scheduleNextBgmBar();
    }
  }

  public setEra(era: WorldEra): void {
    this.currentEra = era;
  }

  public getSettings(): AudioSettingsState {
    return { ...this.settings };
  }

  public setSfxEnabled(enabled: boolean): void {
    this.settings = { ...this.settings, sfxEnabled: enabled };
    saveAudioSettings(this.settings);
    this.applyGains();
  }

  public setSfxVolume(volume: number): void {
    this.settings = { ...this.settings, sfxVolume: clampVol(volume) };
    saveAudioSettings(this.settings);
    this.applyGains();
  }

  public setBgmEnabled(enabled: boolean): void {
    this.settings = { ...this.settings, bgmEnabled: enabled };
    saveAudioSettings(this.settings);
    if (enabled && !this.bgmStarted) {
      this.unlockAndStartMusic();
    } else if (enabled && this.bgmTimer === null) {
      this.scheduleNextBgmBar();
    }
    this.applyGains();
  }

  public setBgmVolume(volume: number): void {
    this.settings = { ...this.settings, bgmVolume: clampVol(volume) };
    saveAudioSettings(this.settings);
    if (this.settings.bgmEnabled && this.settings.bgmVolume > 0 && !this.bgmStarted) {
      this.unlockAndStartMusic();
    }
    this.applyGains();
  }

  public resetDefaults(): void {
    this.settings = { ...DEFAULT_AUDIO_SETTINGS };
    saveAudioSettings(this.settings);
    this.applyGains();
  }

  // Legacy convenience methods kept synced with separate SFX/BGM toggles
  public setMuted(muted: boolean): void {
    this.settings = {
      ...this.settings,
      sfxEnabled: !muted,
      bgmEnabled: !muted,
    };
    saveAudioSettings(this.settings);
    if (!muted) {
      this.unlockAndStartMusic();
    }
    this.applyGains();
  }

  public isMuted(): boolean {
    return !this.settings.sfxEnabled && !this.settings.bgmEnabled;
  }

  private scheduleNextBgmBar(): void {
    if (typeof window === 'undefined') return;
    if (this.bgmTimer !== null) {
      window.clearTimeout(this.bgmTimer);
    }

    const tick = () => {
      if (
        this.ctx &&
        this.ctx.state === 'running' &&
        this.bgmGain &&
        this.settings.bgmEnabled &&
        this.settings.bgmVolume > 0 &&
        !(typeof document !== 'undefined' && document.hidden)
      ) {
        this.playAmbientMusicPhrase();
      }
      this.bgmTimer = window.setTimeout(tick, 2400);
    };

    if (this.ctx && this.ctx.state === 'running' && this.settings.bgmEnabled && this.settings.bgmVolume > 0) {
      this.playAmbientMusicPhrase();
    }
    this.bgmTimer = window.setTimeout(tick, 2400);
  }

  private playAmbientMusicPhrase(): void {
    const ctx = this.ctx;
    const bus = this.bgmGain;
    if (!ctx || !bus) return;

    const isOld = this.currentEra === 'prime_classical';
    // Gentle pentatonic scales tuned for calm non-fatiguing background ambience
    const oldScale = [220, 246.94, 293.66, 329.63, 392.0, 440.0]; // A minor / folk acoustic warmth
    const newScale = [261.63, 293.66, 329.63, 392.0, 493.88, 523.25]; // Cmaj9 atmospheric synth pad
    const scale = isOld ? oldScale : newScale;

    const now = ctx.currentTime;
    const rootFreq = scale[this.bgmStep % 2 === 0 ? 0 : 2] * 0.5;
    const fifthFreq = scale[(this.bgmStep + 2) % scale.length];
    const leadFreq = scale[(this.bgmStep * 2 + 1) % scale.length];
    this.bgmStep += 1;

    // Soft sustained pad tone
    const padOsc = ctx.createOscillator();
    const padGain = ctx.createGain();
    padOsc.type = isOld ? 'triangle' : 'sine';
    padOsc.frequency.setValueAtTime(rootFreq, now);
    padGain.gain.setValueAtTime(0.0001, now);
    padGain.gain.linearRampToValueAtTime(0.22, now + 0.45);
    padGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.3);
    padOsc.connect(padGain);
    padGain.connect(bus);
    padOsc.start(now);
    padOsc.stop(now + 2.35);

    // Delicate melodic chime note 1
    const chime1 = ctx.createOscillator();
    const chimeGain1 = ctx.createGain();
    chime1.type = 'sine';
    chime1.frequency.setValueAtTime(fifthFreq, now + 0.2);
    chimeGain1.gain.setValueAtTime(0.0001, now + 0.2);
    chimeGain1.gain.linearRampToValueAtTime(0.16, now + 0.28);
    chimeGain1.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
    chime1.connect(chimeGain1);
    chimeGain1.connect(bus);
    chime1.start(now + 0.2);
    chime1.stop(now + 1.55);

    // Delicate melodic chime note 2
    const chime2 = ctx.createOscillator();
    const chimeGain2 = ctx.createGain();
    chime2.type = isOld ? 'triangle' : 'sine';
    chime2.frequency.setValueAtTime(leadFreq, now + 1.15);
    chimeGain2.gain.setValueAtTime(0.0001, now + 1.15);
    chimeGain2.gain.linearRampToValueAtTime(0.14, now + 1.24);
    chimeGain2.gain.exponentialRampToValueAtTime(0.0001, now + 2.25);
    chime2.connect(chimeGain2);
    chimeGain2.connect(bus);
    chime2.start(now + 1.15);
    chime2.stop(now + 2.3);
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainPeak = 0.08,
    delay = 0,
  ): void {
    const ctx = this.ensureContext(false);
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playBuild(type: BuildingType): void {
    this.unlockAndStartMusic();
    if (type === 'road') {
      this.playTone(180, 110, 0.09, 'triangle', 0.09);
      return;
    }
    if (type === 'portal_nexus' || type === 'pyramid' || type === 'zoo') {
      this.playTone(320, 640, 0.25, 'sine', 0.1);
      this.playTone(480, 960, 0.3, 'triangle', 0.07, 0.07);
      return;
    }
    this.playTone(150, 85, 0.12, 'triangle', 0.11);
    this.playTone(340, 460, 0.14, 'sine', 0.07, 0.04);
  }

  public playRotate(): void {
    this.unlockAndStartMusic();
    this.playTone(280, 420, 0.07, 'triangle', 0.08);
    this.playTone(420, 520, 0.06, 'sine', 0.05, 0.03);
  }

  public playDemolish(): void {
    this.unlockAndStartMusic();
    this.playTone(140, 52, 0.18, 'sawtooth', 0.08);
  }

  public playUndo(): void {
    this.unlockAndStartMusic();
    this.playTone(420, 240, 0.14, 'sine', 0.08);
  }

  public playBranch(): void {
    this.unlockAndStartMusic();
    this.playTone(330, 440, 0.16, 'sine', 0.09, 0);
    this.playTone(440, 554, 0.18, 'sine', 0.09, 0.08);
    this.playTone(554, 660, 0.24, 'triangle', 0.07, 0.16);
  }

  public playRoute(): void {
    this.unlockAndStartMusic();
    this.playTone(520, 780, 0.14, 'sine', 0.08);
  }

  public playTestSfx(): void {
    this.unlockAndStartMusic();
    this.playTone(440, 660, 0.12, 'sine', 0.09, 0);
    this.playTone(660, 880, 0.16, 'triangle', 0.07, 0.06);
  }

  public playThunder(): void {
    this.unlockAndStartMusic();
    this.playTone(95, 36, 0.55, 'sawtooth', 0.09, 0);
    this.playTone(130, 42, 0.42, 'triangle', 0.07, 0.08);
  }

  public playMeteor(): void {
    this.unlockAndStartMusic();
    this.playTone(980, 320, 0.28, 'sine', 0.07, 0);
    this.playTone(1320, 620, 0.24, 'triangle', 0.05, 0.07);
  }

  public playError(): void {
    this.unlockAndStartMusic();
    this.playTone(190, 120, 0.15, 'square', 0.06);
  }
}

export const synthAudio = new SynthAudioEngine();
