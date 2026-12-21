import {
  AudioSettingsState,
  BuildingType,
  LightingMode,
  MusicTrackId,
  WeatherMode,
  WorldEra,
} from '../types/archiverse';

const AUDIO_PREFS_KEY = 'archiverse_audio_prefs_v2';

export interface MusicTrackMeta {
  id: MusicTrackId;
  label: string;
  mood: string;
}

export const MUSIC_TRACKS: MusicTrackMeta[] = [
  { id: 'auto', label: 'Auto (By Era)', mood: 'Matches era with felt piano & living breeze' },
  { id: 'meadow_dawn', label: 'Meadow Dawn', mood: 'Soft felt piano & chamber strings · F Major' },
  { id: 'neon_lullaby', label: 'Neon Lullaby', mood: 'Warm Rhodes keys & night rain sheen · C Major' },
  { id: 'starlight_box', label: 'Starlight Box', mood: 'Intimate celesta & hushed hall reverb · G Major' },
  { id: 'golden_mist', label: 'Golden Horizon', mood: 'Deep calm strings & acoustic plucks · E♭ Major' },
];

const DEFAULT_AUDIO_SETTINGS: AudioSettingsState = {
  sfxEnabled: true,
  sfxVolume: 72,
  bgmEnabled: true,
  bgmVolume: 52,
  musicTrack: 'auto',
};

interface ChordBar {
  bass: number;
  chord: number[];
  melody: number[];
}

interface SongDefinition {
  barMs: number;
  voiceStyle: 'felt_piano' | 'rhodes' | 'celesta' | 'harp_pad';
  filterHz: number;
  melodyGain: number;
  reverbSend: number;
  bars: ChordBar[];
}

const SONGS: Record<Exclude<MusicTrackId, 'auto'>, SongDefinition> = {
  meadow_dawn: {
    barMs: 3600,
    voiceStyle: 'felt_piano',
    filterHz: 1850,
    melodyGain: 0.16,
    reverbSend: 0.56,
    bars: [
      { bass: 87.31, chord: [174.61, 220.0, 261.63, 329.63], melody: [440.0, 523.25, 659.25, 523.25] }, // Fmaj7
      { bass: 73.42, chord: [146.83, 174.61, 220.0, 261.63], melody: [349.23, 440.0, 523.25, 587.33] }, // Dm7
      { bass: 116.54, chord: [233.08, 293.66, 349.23, 440.0], melody: [587.33, 523.25, 440.0, 349.23] }, // Bbmaj7
      { bass: 65.41, chord: [130.81, 164.81, 196.0, 220.0], melody: [392.0, 440.0, 523.25, 392.0] }, // C6
      { bass: 87.31, chord: [174.61, 220.0, 261.63, 329.63], melody: [523.25, 659.25, 587.33, 440.0] }, // Fmaj7
      { bass: 110.0, chord: [220.0, 261.63, 329.63, 392.0], melody: [523.25, 440.0, 392.0, 329.63] }, // Am7
      { bass: 116.54, chord: [233.08, 293.66, 349.23, 440.0], melody: [440.0, 523.25, 587.33, 523.25] }, // Bbmaj7
      { bass: 65.41, chord: [130.81, 196.0, 261.63, 293.66], melody: [523.25, 440.0, 392.0, 349.23] }, // Csus2
    ],
  },
  neon_lullaby: {
    barMs: 3800,
    voiceStyle: 'rhodes',
    filterHz: 1500,
    melodyGain: 0.14,
    reverbSend: 0.62,
    bars: [
      { bass: 65.41, chord: [164.81, 196.0, 246.94, 293.66], melody: [659.25, 587.33, 493.88, 392.0] }, // Cmaj9
      { bass: 110.0, chord: [130.81, 164.81, 196.0, 246.94], melody: [523.25, 493.88, 392.0, 329.63] }, // Am9
      { bass: 87.31, chord: [220.0, 261.63, 329.63, 392.0], melody: [440.0, 523.25, 659.25, 783.99] }, // Fmaj9
      { bass: 98.0, chord: [246.94, 293.66, 329.63, 392.0], melody: [587.33, 493.88, 440.0, 392.0] }, // G6
      { bass: 65.41, chord: [164.81, 196.0, 246.94, 293.66], melody: [523.25, 587.33, 659.25, 493.88] }, // Cmaj9
      { bass: 82.41, chord: [164.81, 196.0, 246.94, 293.66], melody: [493.88, 587.33, 493.88, 392.0] }, // Em7
      { bass: 87.31, chord: [174.61, 220.0, 261.63, 329.63], melody: [440.0, 392.0, 523.25, 440.0] }, // Fmaj7
      { bass: 98.0, chord: [196.0, 246.94, 293.66, 329.63], melody: [493.88, 440.0, 392.0, 329.63] }, // G6
    ],
  },
  starlight_box: {
    barMs: 3900,
    voiceStyle: 'celesta',
    filterHz: 2250,
    melodyGain: 0.11,
    reverbSend: 0.68,
    bars: [
      { bass: 98.0, chord: [196.0, 246.94, 293.66, 369.99], melody: [783.99, 739.99, 587.33, 493.88] }, // Gmaj7
      { bass: 82.41, chord: [164.81, 196.0, 246.94, 293.66], melody: [659.25, 587.33, 493.88, 392.0] }, // Em7
      { bass: 65.41, chord: [130.81, 164.81, 196.0, 246.94], melody: [523.25, 659.25, 783.99, 659.25] }, // Cmaj7
      { bass: 73.42, chord: [146.83, 196.0, 220.0, 261.63], melody: [739.99, 659.25, 587.33, 493.88] }, // D9sus4
      { bass: 98.0, chord: [196.0, 246.94, 293.66, 369.99], melody: [587.33, 659.25, 739.99, 880.0] }, // Gmaj7
      { bass: 110.0, chord: [220.0, 261.63, 329.63, 392.0], melody: [659.25, 587.33, 523.25, 440.0] }, // Am7
      { bass: 65.41, chord: [130.81, 164.81, 196.0, 246.94], melody: [523.25, 493.88, 392.0, 493.88] }, // Cmaj7
      { bass: 73.42, chord: [146.83, 196.0, 220.0, 293.66], melody: [587.33, 493.88, 440.0, 392.0] }, // Dsus4
    ],
  },
  golden_mist: {
    barMs: 4200,
    voiceStyle: 'harp_pad',
    filterHz: 1450,
    melodyGain: 0.14,
    reverbSend: 0.65,
    bars: [
      { bass: 77.78, chord: [155.56, 196.0, 233.08, 293.66], melody: [392.0, 466.16, 587.33, 466.16] }, // Ebmaj7
      { bass: 65.41, chord: [130.81, 155.56, 196.0, 233.08], melody: [622.25, 587.33, 466.16, 392.0] }, // Cm7
      { bass: 103.83, chord: [207.65, 261.63, 311.13, 392.0], melody: [523.25, 622.25, 783.99, 622.25] }, // Abmaj7
      { bass: 116.54, chord: [233.08, 293.66, 349.23, 392.0], melody: [587.33, 523.25, 466.16, 392.0] }, // Bb6
    ],
  },
};

const VALID_TRACKS = new Set<MusicTrackId>([
  'auto',
  'meadow_dawn',
  'neon_lullaby',
  'starlight_box',
  'golden_mist',
]);

function clampVol(val: number): number {
  if (!Number.isFinite(val)) return 72;
  return Math.max(0, Math.min(100, Math.round(val)));
}

function loadAudioSettings(): AudioSettingsState {
  if (typeof window === 'undefined') return { ...DEFAULT_AUDIO_SETTINGS };
  try {
    const raw = window.localStorage.getItem(AUDIO_PREFS_KEY);
    if (!raw) return { ...DEFAULT_AUDIO_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<AudioSettingsState>;
    const track =
      parsed.musicTrack && VALID_TRACKS.has(parsed.musicTrack)
        ? parsed.musicTrack
        : DEFAULT_AUDIO_SETTINGS.musicTrack;
    return {
      sfxEnabled: typeof parsed.sfxEnabled === 'boolean' ? parsed.sfxEnabled : DEFAULT_AUDIO_SETTINGS.sfxEnabled,
      sfxVolume: typeof parsed.sfxVolume === 'number' ? clampVol(parsed.sfxVolume) : DEFAULT_AUDIO_SETTINGS.sfxVolume,
      bgmEnabled: typeof parsed.bgmEnabled === 'boolean' ? parsed.bgmEnabled : DEFAULT_AUDIO_SETTINGS.bgmEnabled,
      bgmVolume: typeof parsed.bgmVolume === 'number' ? clampVol(parsed.bgmVolume) : DEFAULT_AUDIO_SETTINGS.bgmVolume,
      musicTrack: track,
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

/** Generate a realistic warm stereo acoustic hall impulse response */
function createAcousticReverbBuffer(ctx: AudioContext, durationSec = 2.8, decay = 2.6): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch += 1) {
    const out = buffer.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i += 1) {
      const t = i / length;
      // Smooth attack fade-in avoids metallic slapback
      const env = Math.min(1, i / (sampleRate * 0.018)) * Math.pow(1 - t, decay);
      const white = Math.random() * 2 - 1;
      // One-pole lowpass darkening simulates real wooden hall absorption
      lp = lp * 0.72 + white * 0.28;
      // Subtle early room reflection bumps
      const early =
        i === Math.floor(sampleRate * (ch === 0 ? 0.022 : 0.029))
          ? 0.45
          : i === Math.floor(sampleRate * (ch === 0 ? 0.051 : 0.063))
            ? 0.26
            : 0;
      out[i] = (lp * env + early) * 0.75;
    }
  }
  return buffer;
}

class SynthAudioEngine {
  private ctx: AudioContext | null = null;
  private masterComp: DynamicsCompressorNode | null = null;
  private sfxGain: GainNode | null = null;
  private sfxFilter: BiquadFilterNode | null = null;
  private bgmGain: GainNode | null = null;
  private bgmFilter: BiquadFilterNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private reverbReturn: GainNode | null = null;
  private hammerNoiseBuffer: AudioBuffer | null = null;
  private pinkNoiseBuffer: AudioBuffer | null = null;
  private brownNoiseBuffer: AudioBuffer | null = null;

  // Living ambient nature & weather layers
  private breezeSource: AudioBufferSourceNode | null = null;
  private breezeFilter: BiquadFilterNode | null = null;
  private breezeGain: GainNode | null = null;
  private weatherSource: AudioBufferSourceNode | null = null;
  private weatherFilter: BiquadFilterNode | null = null;
  private weatherGain: GainNode | null = null;

  private settings: AudioSettingsState = loadAudioSettings();
  private currentEra: WorldEra = 'prime_classical';
  private currentWeather: WeatherMode = 'clear';
  private currentLighting: LightingMode = 'day';
  private bgmTimer: number | null = null;
  private natureTimer: number | null = null;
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
      const ctx = new AudioCtx();
      this.ctx = ctx;

      // Gentle mastering compressor prevents any harsh peaks on laptop/phone speakers
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 18;
      comp.ratio.value = 3;
      comp.attack.value = 0.015;
      comp.release.value = 0.25;
      comp.connect(ctx.destination);
      this.masterComp = comp;

      // Warm lush stereo acoustic hall reverb bus
      const reverb = ctx.createConvolver();
      reverb.buffer = createAcousticReverbBuffer(ctx, 2.9, 2.7);
      const revReturn = ctx.createGain();
      revReturn.gain.value = 0.44;
      reverb.connect(revReturn);
      this.reverbNode = reverb;
      this.reverbReturn = revReturn;

      // Soft warm SFX chain
      this.sfxFilter = ctx.createBiquadFilter();
      this.sfxFilter.type = 'lowpass';
      this.sfxFilter.frequency.value = 3000;
      this.sfxFilter.Q.value = 0.55;
      this.sfxGain = ctx.createGain();
      this.sfxFilter.connect(this.sfxGain);
      this.sfxGain.connect(comp);

      // Soft warm BGM chain
      this.bgmFilter = ctx.createBiquadFilter();
      this.bgmFilter.type = 'lowpass';
      this.bgmFilter.frequency.value = 1800;
      this.bgmFilter.Q.value = 0.45;
      this.bgmGain = ctx.createGain();
      this.bgmFilter.connect(this.bgmGain);
      revReturn.connect(this.bgmGain);
      this.bgmGain.connect(comp);

      // 1. Short soft felt-hammer / wood-transient noise buffer (60ms)
      const hLen = Math.floor(ctx.sampleRate * 0.06);
      const hBuf = ctx.createBuffer(1, hLen, ctx.sampleRate);
      const hData = hBuf.getChannelData(0);
      for (let i = 0; i < hLen; i += 1) {
        hData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.008));
      }
      this.hammerNoiseBuffer = hBuf;

      // 2. Lush 4-second pink noise buffer (real rain hiss & rustling leaves)
      const pLen = ctx.sampleRate * 4;
      const pBuf = ctx.createBuffer(2, pLen, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch += 1) {
        const data = pBuf.getChannelData(ch);
        let b0 = 0;
        let b1 = 0;
        let b2 = 0;
        let b3 = 0;
        for (let i = 0; i < pLen; i += 1) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + b3 + white * 0.04) * 0.28));
        }
      }
      this.pinkNoiseBuffer = pBuf;

      // 3. Deep 4-second brown noise buffer (warm ocean/wind/distant valley wash)
      const bBuf = ctx.createBuffer(2, pLen, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch += 1) {
        const data = bBuf.getChannelData(ch);
        let last = 0;
        for (let i = 0; i < pLen; i += 1) {
          const white = Math.random() * 2 - 1;
          last = (last + 0.02 * white) / 1.02;
          data[i] = Math.max(-1, Math.min(1, last * 2.8));
        }
      }
      this.brownNoiseBuffer = bBuf;

      // Continuous breathing meadow/coastal breeze bed with slow LFO filter modulation
      this.breezeFilter = ctx.createBiquadFilter();
      this.breezeFilter.type = 'lowpass';
      this.breezeFilter.frequency.value = 210;
      this.breezeFilter.Q.value = 0.5;
      this.breezeGain = ctx.createGain();
      this.breezeGain.gain.value = 0;
      this.breezeFilter.connect(this.breezeGain);
      this.breezeGain.connect(this.bgmGain);

      const windLfo = ctx.createOscillator();
      const windLfoGain = ctx.createGain();
      windLfo.type = 'sine';
      windLfo.frequency.value = 0.085; // ~12-second gentle wave/wind breath cycle
      windLfoGain.gain.value = 85;
      windLfo.connect(windLfoGain);
      windLfoGain.connect(this.breezeFilter.frequency);
      windLfo.start();

      // Continuous weather layer (rain patter / snow hush / night air)
      this.weatherFilter = ctx.createBiquadFilter();
      this.weatherFilter.type = 'lowpass';
      this.weatherFilter.frequency.value = 850;
      this.weatherGain = ctx.createGain();
      this.weatherGain.gain.value = 0;
      this.weatherFilter.connect(this.weatherGain);
      this.weatherGain.connect(this.bgmGain);

      this.applyGains();
      this.updateEnvironmentAmbience();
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
      const sfxTarget = this.settings.sfxEnabled ? (this.settings.sfxVolume / 100) * 0.92 : 0;
      this.sfxGain.gain.setTargetAtTime(sfxTarget, now, 0.03);
    }
    if (this.bgmGain) {
      const bgmTarget = this.settings.bgmEnabled ? (this.settings.bgmVolume / 100) * 0.48 : 0;
      this.bgmGain.gain.setTargetAtTime(bgmTarget, now, 0.16);
    }
  }

  private resolveSongId(): Exclude<MusicTrackId, 'auto'> {
    if (this.settings.musicTrack !== 'auto') return this.settings.musicTrack;
    if (this.currentEra === 'prime_classical') return 'meadow_dawn';
    if (this.currentEra === 'neo_cyber') return 'neon_lullaby';
    return 'golden_mist';
  }

  private updateEnvironmentAmbience(): void {
    if (
      !this.ctx ||
      !this.breezeFilter ||
      !this.breezeGain ||
      !this.weatherFilter ||
      !this.weatherGain ||
      !this.brownNoiseBuffer ||
      !this.pinkNoiseBuffer
    ) {
      return;
    }

    if (!this.breezeSource) {
      try {
        const bSrc = this.ctx.createBufferSource();
        bSrc.buffer = this.brownNoiseBuffer;
        bSrc.loop = true;
        bSrc.connect(this.breezeFilter);
        bSrc.start();
        this.breezeSource = bSrc;
      } catch {
        // ignore audio init race
      }
    }

    if (!this.weatherSource) {
      try {
        const wSrc = this.ctx.createBufferSource();
        wSrc.buffer = this.pinkNoiseBuffer;
        wSrc.loop = true;
        wSrc.connect(this.weatherFilter);
        wSrc.start();
        this.weatherSource = wSrc;
      } catch {
        // ignore audio init race
      }
    }

    const now = this.ctx.currentTime;
    const isNight = this.currentLighting === 'night';

    // Always-present soothing coastal/valley air wash
    if (this.currentWeather === 'thunderstorm') {
      this.breezeFilter.frequency.setTargetAtTime(280, now, 0.6);
      this.breezeGain.gain.setTargetAtTime(0.32, now, 0.8);
    } else if (this.currentWeather === 'snow') {
      this.breezeFilter.frequency.setTargetAtTime(260, now, 0.6);
      this.breezeGain.gain.setTargetAtTime(0.24, now, 0.8);
    } else {
      this.breezeFilter.frequency.setTargetAtTime(isNight ? 165 : 210, now, 0.7);
      this.breezeGain.gain.setTargetAtTime(isNight ? 0.16 : 0.2, now, 0.9);
    }

    // Weather-specific organic stereo noise bed
    if (this.currentWeather === 'rain') {
      this.weatherFilter.type = 'lowpass';
      this.weatherFilter.frequency.setTargetAtTime(1050, now, 0.5);
      this.weatherGain.gain.setTargetAtTime(0.3, now, 0.8);
    } else if (this.currentWeather === 'thunderstorm') {
      this.weatherFilter.type = 'lowpass';
      this.weatherFilter.frequency.setTargetAtTime(860, now, 0.5);
      this.weatherGain.gain.setTargetAtTime(0.42, now, 0.8);
    } else if (this.currentWeather === 'snow') {
      this.weatherFilter.type = 'lowpass';
      this.weatherFilter.frequency.setTargetAtTime(420, now, 0.6);
      this.weatherGain.gain.setTargetAtTime(0.14, now, 0.9);
    } else if (this.currentWeather === 'aurora' || this.currentWeather === 'meteor_shower') {
      this.weatherFilter.type = 'bandpass';
      this.weatherFilter.frequency.setTargetAtTime(480, now, 0.6);
      this.weatherGain.gain.setTargetAtTime(0.08, now, 0.9);
    } else {
      // Soft faint rustling leaves breeze
      this.weatherFilter.type = 'lowpass';
      this.weatherFilter.frequency.setTargetAtTime(isNight ? 480 : 680, now, 0.7);
      this.weatherGain.gain.setTargetAtTime(isNight ? 0.045 : 0.06, now, 0.9);
    }
  }

  public unlockAndStartMusic(): void {
    const ctx = this.ensureContext(true);
    if (!ctx) return;
    this.updateEnvironmentAmbience();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.scheduleNextBgmBar();
      this.scheduleNatureDetail();
    }
  }

  public setEra(era: WorldEra): void {
    this.currentEra = era;
  }

  public setWeather(weather: WeatherMode): void {
    this.currentWeather = weather;
    this.updateEnvironmentAmbience();
  }

  public setLightingMode(mode: LightingMode): void {
    this.currentLighting = mode;
    this.updateEnvironmentAmbience();
  }

  public getSettings(): AudioSettingsState {
    return { ...this.settings };
  }

  public getActiveTrackLabel(): string {
    const resolved = this.resolveSongId();
    const meta = MUSIC_TRACKS.find((t) => t.id === resolved);
    return meta ? meta.label : 'Meadow Dawn';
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
      this.scheduleNatureDetail();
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

  public setMusicTrack(track: MusicTrackId): void {
    this.settings = { ...this.settings, musicTrack: track, bgmEnabled: true };
    saveAudioSettings(this.settings);
    this.bgmStep = 0;
    this.unlockAndStartMusic();
    this.applyGains();
    this.scheduleNextBgmBar();
  }

  public cycleMusicTrack(): MusicTrackMeta {
    const idx = MUSIC_TRACKS.findIndex((t) => t.id === this.settings.musicTrack);
    const next = MUSIC_TRACKS[(idx + 1) % MUSIC_TRACKS.length];
    this.setMusicTrack(next.id);
    return next;
  }

  public resetDefaults(): void {
    this.settings = { ...DEFAULT_AUDIO_SETTINGS };
    saveAudioSettings(this.settings);
    this.applyGains();
  }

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

  /** Play realistic acoustic felt-piano / Rhodes / celesta note with hammer transient & stereo pan */
  private playRealisticKey(
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number,
    style: SongDefinition['voiceStyle'],
    reverbAmount: number,
  ): void {
    const ctx = this.ctx;
    const bus = this.bgmFilter;
    const reverb = this.reverbNode;
    if (!ctx || !bus) return;

    // Gentle stereo placement across keyboard (low notes left, high notes right)
    const panVal = Math.max(-0.55, Math.min(0.55, ((Math.log2(freq / 261.63)) / 2.2) * 0.52));
    const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const dest = panner ?? bus;
    if (panner) {
      panner.pan.value = panVal;
      panner.connect(bus);
      if (reverb) {
        const send = ctx.createGain();
        send.gain.value = reverbAmount;
        panner.connect(send);
        send.connect(reverb);
      }
    }

    // Subtle harmonic layering mimicking real piano/Rhodes strings
    const partials: Array<[number, number, number, OscillatorType]> =
      style === 'felt_piano'
        ? [
            [1.0, 1.0, 1.0, 'triangle'],
            [2.0014, 0.28, 0.55, 'sine'],
            [3.004, 0.08, 0.32, 'sine'],
          ]
        : style === 'rhodes'
          ? [
              [1.0, 1.0, 1.0, 'sine'],
              [2.0008, 0.22, 0.7, 'sine'],
              [4.002, 0.05, 0.2, 'sine'],
            ]
          : style === 'celesta'
            ? [
                [1.0, 0.9, 1.0, 'sine'],
                [2.0, 0.24, 0.65, 'sine'],
                [3.99, 0.1, 0.35, 'sine'],
              ]
            : [
                [1.0, 0.95, 1.0, 'sine'],
                [2.002, 0.24, 0.45, 'triangle'],
              ];

    for (let p = 0; p < partials.length; p += 1) {
      const [ratio, amp, decayScale, type] = partials[p];
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq * ratio, startTime);
      osc.detune.setValueAtTime((Math.random() - 0.5) * 3.0, startTime);

      const d = Math.max(0.25, duration * decayScale);
      const attack = style === 'felt_piano' ? 0.016 : style === 'celesta' ? 0.01 : 0.032;
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peakGain * amp, startTime + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + d);

      osc.connect(gain);
      gain.connect(dest);
      osc.start(startTime);
      osc.stop(startTime + d + 0.06);
    }

    // Subtle organic felt hammer / finger-pluck noise transient (the secret to realistic acoustic keys)
    if (this.hammerNoiseBuffer && (style === 'felt_piano' || style === 'harp_pad')) {
      const hSrc = ctx.createBufferSource();
      hSrc.buffer = this.hammerNoiseBuffer;
      const hFilter = ctx.createBiquadFilter();
      hFilter.type = 'bandpass';
      hFilter.frequency.value = Math.min(1800, 320 + freq * 1.1);
      hFilter.Q.value = 1.6;
      const hGain = ctx.createGain();
      hGain.gain.setValueAtTime(peakGain * 0.28, startTime);
      hGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.045);
      hSrc.connect(hFilter);
      hFilter.connect(hGain);
      hGain.connect(dest);
      hSrc.start(startTime);
      hSrc.stop(startTime + 0.055);
    }
  }

  /** Play occasional organic real-world environmental micro-details (birds, raindrops, night chimes) */
  private scheduleNatureDetail(): void {
    if (typeof window === 'undefined') return;
    if (this.natureTimer !== null) {
      window.clearTimeout(this.natureTimer);
    }

    const tick = () => {
      const ctx = this.ctx;
      const canPlay =
        ctx &&
        ctx.state === 'running' &&
        this.bgmGain &&
        this.settings.bgmEnabled &&
        this.settings.bgmVolume > 0 &&
        !(typeof document !== 'undefined' && document.hidden);

      if (canPlay && ctx) {
        if (this.currentWeather === 'rain' || this.currentWeather === 'thunderstorm') {
          this.playSoftRaindrops(ctx, this.currentWeather === 'thunderstorm' ? 4 : 2);
        } else if (this.currentWeather === 'clear' && this.currentLighting !== 'night') {
          if (Math.random() < 0.72) {
            this.playDistantBirdChirp(ctx);
          }
        } else if (this.currentWeather === 'clear' && this.currentLighting === 'night') {
          if (Math.random() < 0.55) {
            this.playDistantCricketSoft(ctx);
          }
        }
      }

      const nextMs =
        this.currentWeather === 'rain' || this.currentWeather === 'thunderstorm'
          ? 280 + Math.random() * 480
          : 2600 + Math.random() * 3800;
      this.natureTimer = window.setTimeout(tick, nextMs);
    };

    this.natureTimer = window.setTimeout(tick, 1400);
  }

  private playSoftRaindrops(ctx: AudioContext, count: number): void {
    if (!this.bgmGain || !this.reverbNode) return;
    const base = ctx.currentTime;
    for (let i = 0; i < count; i += 1) {
      const t = base + Math.random() * 0.25;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const f = 1400 + Math.random() * 1700;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 0.62, t + 0.045);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.016 + Math.random() * 0.014, t + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
      const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (panner) {
        panner.pan.value = (Math.random() - 0.5) * 1.4;
        osc.connect(gain);
        gain.connect(panner);
        panner.connect(this.bgmGain);
        panner.connect(this.reverbNode);
      } else {
        osc.connect(gain);
        gain.connect(this.bgmGain);
      }
      osc.start(t);
      osc.stop(t + 0.065);
    }
  }

  private playDistantBirdChirp(ctx: AudioContext): void {
    if (!this.bgmGain || !this.reverbNode) return;
    const now = ctx.currentTime;
    const pan = (Math.random() - 0.5) * 1.3;
    const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const dest = panner ?? this.bgmGain;
    if (panner) {
      panner.pan.value = pan;
      panner.connect(this.reverbNode);
      const dry = ctx.createGain();
      dry.gain.value = 0.25;
      panner.connect(dry);
      dry.connect(this.bgmGain);
    }

    const baseFreq = 2150 + Math.random() * 680;
    const notes = Math.random() > 0.45 ? 2 : 3;
    for (let i = 0; i < notes; i += 1) {
      const t = now + i * (0.14 + Math.random() * 0.06);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * (i % 2 === 0 ? 1 : 1.12), t);
      osc.frequency.exponentialRampToValueAtTime(
        baseFreq * (i % 2 === 0 ? 1.24 : 0.94),
        t + 0.09,
      );
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.022, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(t);
      osc.stop(t + 0.13);
    }
  }

  private playDistantCricketSoft(ctx: AudioContext): void {
    if (!this.bgmGain || !this.reverbNode) return;
    const now = ctx.currentTime;
    const baseFreq = 3250 + Math.random() * 350;
    const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const dest = panner ?? this.bgmGain;
    if (panner) {
      panner.pan.value = (Math.random() - 0.5) * 1.4;
      panner.connect(this.bgmGain);
    }

    for (let i = 0; i < 3; i += 1) {
      const t = now + i * 0.075;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.0055, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(t);
      osc.stop(t + 0.065);
    }
  }

  private scheduleNextBgmBar(): void {
    if (typeof window === 'undefined') return;
    if (this.bgmTimer !== null) {
      window.clearTimeout(this.bgmTimer);
      this.bgmTimer = null;
    }

    const song = SONGS[this.resolveSongId()];
    const tick = () => {
      const currentSong = SONGS[this.resolveSongId()];
      if (
        this.ctx &&
        this.ctx.state === 'running' &&
        this.bgmFilter &&
        this.settings.bgmEnabled &&
        this.settings.bgmVolume > 0 &&
        !(typeof document !== 'undefined' && document.hidden)
      ) {
        this.playSongBar(currentSong);
      }
      this.bgmTimer = window.setTimeout(tick, currentSong.barMs);
    };

    if (
      this.ctx &&
      this.ctx.state === 'running' &&
      this.bgmFilter &&
      this.settings.bgmEnabled &&
      this.settings.bgmVolume > 0
    ) {
      this.playSongBar(song);
    }
    this.bgmTimer = window.setTimeout(tick, song.barMs);
  }

  private playSongBar(song: SongDefinition): void {
    const ctx = this.ctx;
    const bus = this.bgmFilter;
    const reverb = this.reverbNode;
    if (!ctx || !bus) return;

    const barDur = song.barMs / 1000;
    const bar = song.bars[this.bgmStep % song.bars.length];
    this.bgmStep += 1;

    bus.frequency.setTargetAtTime(
      this.currentLighting === 'night' ? song.filterHz * 0.85 : song.filterHz,
      ctx.currentTime,
      0.55,
    );
    const now = ctx.currentTime;

    // 1. Warm acoustic upright-bass / cello pedal note
    this.playRealisticKey(bar.bass, now, barDur * 1.15, 0.22, 'felt_piano', 0.28);

    // 2. Soft breathing chamber string pad chord spread gently in stereo
    for (let i = 0; i < bar.chord.length; i += 1) {
      const freq = bar.chord[i];
      const padOsc = ctx.createOscillator();
      const padGain = ctx.createGain();
      padOsc.type = i % 2 === 0 ? 'triangle' : 'sine';
      padOsc.frequency.setValueAtTime(freq, now);
      padOsc.detune.setValueAtTime((i - 1.5) * 3.8, now);

      const onset = now + i * 0.14 + Math.random() * 0.03;
      padGain.gain.setValueAtTime(0.0001, onset);
      padGain.gain.linearRampToValueAtTime(0.042, onset + 0.85);
      padGain.gain.exponentialRampToValueAtTime(0.0001, now + barDur * 1.18);

      const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (panner) {
        panner.pan.value = (i - 1.5) * 0.26;
        padOsc.connect(padGain);
        padGain.connect(panner);
        panner.connect(bus);
        if (reverb) {
          const send = ctx.createGain();
          send.gain.value = 0.55;
          panner.connect(send);
          send.connect(reverb);
        }
      } else {
        padOsc.connect(padGain);
        padGain.connect(bus);
      }
      padOsc.start(onset);
      padOsc.stop(now + barDur * 1.24);
    }

    // 3. Humanized realistic felt-piano / Rhodes / celesta melody through real stereo hall reverb
    const stepSpacing = barDur / bar.melody.length;
    for (let m = 0; m < bar.melody.length; m += 1) {
      const humanDelay = (Math.random() - 0.5) * 0.028;
      const noteStart = now + 0.16 + m * stepSpacing + humanDelay;
      const noteDur = Math.max(1.25, stepSpacing * 2.1);
      const humanVel = 0.88 + Math.random() * 0.22;
      const phraseShape = m === 0 ? 1.05 : m === 2 ? 0.94 : 0.78;
      this.playRealisticKey(
        bar.melody[m],
        noteStart,
        noteDur,
        song.melodyGain * phraseShape * humanVel,
        song.voiceStyle,
        song.reverbSend,
      );
    }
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
    if (!ctx || !this.sfxFilter) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.sfxFilter);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  public playBuild(type: BuildingType): void {
    this.unlockAndStartMusic();
    if (type === 'road') {
      this.playTone(205, 140, 0.09, 'sine', 0.08);
      return;
    }
    if (type === 'portal_nexus' || type === 'pyramid' || type === 'zoo') {
      this.playTone(392.0, 392.0, 0.36, 'sine', 0.072, 0);
      this.playTone(493.88, 493.88, 0.38, 'sine', 0.062, 0.06);
      this.playTone(587.33, 587.33, 0.44, 'triangle', 0.052, 0.12);
      return;
    }
    this.playTone(261.63, 246, 0.13, 'triangle', 0.085, 0);
    this.playTone(392.0, 396, 0.24, 'sine', 0.068, 0.045);
  }

  public playRotate(): void {
    this.unlockAndStartMusic();
    this.playTone(329.63, 440, 0.075, 'sine', 0.06);
    this.playTone(493.88, 523.25, 0.095, 'sine', 0.042, 0.035);
  }

  public playDemolish(): void {
    this.unlockAndStartMusic();
    this.playTone(148, 65, 0.22, 'triangle', 0.08);
    this.playTone(215, 118, 0.15, 'sine', 0.04, 0.02);
  }

  public playUndo(): void {
    this.unlockAndStartMusic();
    this.playTone(493.88, 440, 0.16, 'sine', 0.062, 0);
    this.playTone(392.0, 329.63, 0.22, 'sine', 0.058, 0.07);
  }

  public playBranch(): void {
    this.unlockAndStartMusic();
    this.playTone(329.63, 329.63, 0.26, 'sine', 0.072, 0);
    this.playTone(415.3, 415.3, 0.28, 'sine', 0.068, 0.07);
    this.playTone(493.88, 493.88, 0.32, 'sine', 0.062, 0.14);
    this.playTone(622.25, 622.25, 0.4, 'triangle', 0.048, 0.21);
  }

  public playRoute(): void {
    this.unlockAndStartMusic();
    this.playTone(523.25, 587.33, 0.18, 'sine', 0.062);
  }

  public playTestSfx(): void {
    this.unlockAndStartMusic();
    this.playTone(523.25, 523.25, 0.26, 'sine', 0.078, 0);
    this.playTone(659.25, 659.25, 0.3, 'sine', 0.068, 0.09);
    this.playTone(783.99, 783.99, 0.4, 'triangle', 0.058, 0.18);
  }

  public playThunder(): void {
    this.unlockAndStartMusic();
    const ctx = this.ensureContext(false);
    if (!ctx || !this.sfxFilter) return;

    const now = ctx.currentTime;
    if (this.brownNoiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.brownNoiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(260, now);
      filter.frequency.exponentialRampToValueAtTime(75, now + 2.4);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.36, now + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxFilter);
      src.start(now);
      src.stop(now + 2.65);
    }
    this.playTone(82, 36, 1.15, 'sine', 0.1, 0);
  }

  public playMeteor(): void {
    this.unlockAndStartMusic();
    this.playTone(1046.5, 523.25, 0.44, 'sine', 0.056, 0);
    this.playTone(1318.5, 659.25, 0.4, 'triangle', 0.038, 0.09);
  }

  public playError(): void {
    this.unlockAndStartMusic();
    this.playTone(225, 182, 0.11, 'triangle', 0.06, 0);
    this.playTone(182, 148, 0.13, 'sine', 0.05, 0.08);
  }
}

export const synthAudio = new SynthAudioEngine();
