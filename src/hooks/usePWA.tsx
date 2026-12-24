import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, ExternalLink, WifiOff, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

// Shared prompt cache so switching screens never loses the browser's install prompt
let cachedDeferredPrompt: BeforeInstallPromptEvent | null = null;
const promptListeners = new Set<(e: BeforeInstallPromptEvent | null) => void>();

function notifyPromptListeners(next: BeforeInstallPromptEvent | null) {
  cachedDeferredPrompt = next;
  promptListeners.forEach((fn) => fn(next));
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    notifyPromptListeners(e as BeforeInstallPromptEvent);
  });
  window.addEventListener('appinstalled', () => {
    notifyPromptListeners(null);
  });
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(
    cachedDeferredPrompt,
  );
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [isInIframe, setIsInIframe] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));
    setIsAndroid(/android/.test(ua));

    try {
      setIsInIframe(window.self !== window.top);
    } catch {
      setIsInIframe(true);
    }

    const onPromptChange = (next: BeforeInstallPromptEvent | null) => {
      setDeferredPrompt(next);
    };
    const onAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    promptListeners.add(onPromptChange);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      promptListeners.delete(onPromptChange);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const install = async () => {
    const active = deferredPrompt || cachedDeferredPrompt;
    if (!active) return false;
    await active.prompt();
    const { outcome } = await active.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      notifyPromptListeners(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    isAndroid,
    isInIframe,
    install,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return isOnline;
}

interface PWAInstallButtonProps {
  compact?: boolean;
  fullWidth?: boolean;
  iconOnlyOnMobile?: boolean;
  label?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  compact = false,
  fullWidth = false,
  iconOnlyOnMobile = false,
  label = 'Install App',
}) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, isInIframe, install } = usePWAInstall();
  const [showQuickHint, setShowQuickHint] = useState(false);

  useEffect(() => {
    if (!showQuickHint) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowQuickHint(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showQuickHint]);

  if (isInstalled) return null;

  const appUrl = typeof window !== 'undefined' ? `${window.location.origin}/` : '';

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowQuickHint(true);
  };

  const sizeClass = fullWidth
    ? 'w-full justify-center px-3 py-2 text-xs'
    : compact
      ? 'px-2 py-1 text-[11px]'
      : 'px-3 py-1.5 text-xs';

  const quickStep = isIOS ? (
    <>
      Tap <strong className="text-sky-300">Share</strong> →{' '}
      <strong className="text-sky-300">Add to Home Screen</strong>.
    </>
  ) : isAndroid ? (
    <>
      Tap <strong className="text-white">⋮</strong> →{' '}
      <strong className="text-emerald-300">Install app</strong>.
    </>
  ) : (
    <>
      Click the <strong className="text-amber-300">Install</strong> icon in the address bar (or{' '}
      <strong className="text-white">Ctrl+Shift+R</strong> once to refresh).
    </>
  );

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        title="Install ArchiVerse AI directly on your device"
        className={`inline-flex items-center gap-1.5 rounded-md bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/70 text-emerald-200 font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${sizeClass}`}
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span className={iconOnlyOnMobile ? 'hidden lg:inline' : ''}>{label}</span>
      </button>

      {showQuickHint &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-4 pointer-events-auto"
            onClick={() => setShowQuickHint(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Install ArchiVerse AI"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xs rounded-xl bg-[#0c1220] border border-slate-700 p-4 shadow-2xl text-slate-100 space-y-3 text-center"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src="/pwa-192x192.png"
                    alt="ArchiVerse AI"
                    className="w-7 h-7 rounded-lg border border-slate-700"
                  />
                  <div className="text-left">
                    <div className="text-sm font-semibold text-white leading-tight">ArchiVerse AI</div>
                    <div className="text-[10px] text-slate-400">Saves as ArchiVerse AI</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowQuickHint(false)}
                  aria-label="Close"
                  className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {isInIframe && appUrl ? (
                <a
                  href={appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open &amp; Install ArchiVerse AI</span>
                </a>
              ) : (
                <p className="text-xs text-slate-300 leading-relaxed">{quickStep}</p>
              )}

              <div className="text-[10px] text-slate-500">
                If your device saved the link earlier, remove it once, refresh, and install again.
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
};

export const PWAInstallBanner: React.FC = () => {
  const { isInstallable, isInstalled, isInIframe, install } = usePWAInstall();
  const [dismissed, setDismissed] = useState(false);

  if (isInstalled || dismissed) return null;
  if (!isInstallable && !isInIframe) return null;

  const appUrl = typeof window !== 'undefined' ? `${window.location.origin}/` : '';

  return (
    <div className="relative z-10 inline-flex items-center gap-2.5 rounded-xl bg-slate-950/92 border border-emerald-400/45 px-3 py-2 shadow-xl">
      <Download className="w-4 h-4 text-emerald-300 shrink-0" />
      <span className="text-xs font-medium text-white whitespace-nowrap">
        {isInstallable ? 'Install on device (auto-updates)' : 'Open app for 1-tap install'}
      </span>
      {isInstallable ? (
        <button
          type="button"
          onClick={install}
          className="px-2.5 py-1 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-semibold cursor-pointer whitespace-nowrap"
        >
          Install
        </button>
      ) : (
        <a
          href={appUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-semibold whitespace-nowrap"
        >
          <ExternalLink className="w-3 h-3" />
          <span>Open</span>
        </a>
      )}
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss"
        className="p-0.5 text-slate-500 hover:text-slate-200 cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed top-2 left-1/2 -translate-x-1/2 z-50 pointer-events-none flex items-center gap-1.5 rounded-md bg-amber-500/95 px-2.5 py-1 text-[11px] font-semibold text-slate-950 shadow-lg">
      <WifiOff className="w-3.5 h-3.5" />
      <span>Offline Mode — Local Save Active</span>
    </div>
  );
};
