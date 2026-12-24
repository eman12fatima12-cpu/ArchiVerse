/*!
 * ArchiVerse AI — Proprietary Software
 * Owner & Sole Rights Holder: EMAN FATIMA
 * All Rights Reserved. Unauthorized copying, modification, or redistribution is prohibited.
 */
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Register auto-updating Service Worker so installed phones receive changes automatically
let swRefreshing = false;
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (swRefreshing) return;
    swRefreshing = true;
    window.location.reload();
  });
}

registerSW({
  immediate: true,
  onRegisteredSW(_swUrl, registration) {
    if (!registration) return;

    const checkForUpdates = () => {
      if (typeof navigator !== 'undefined' && !navigator.onLine) return;
      registration.update().catch(() => {
        // Ignore transient offline update check errors
      });
    };

    // Check right away, every 60 seconds, on foreground resume, and when reconnecting
    checkForUpdates();
    window.setInterval(checkForUpdates, 60 * 1000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) checkForUpdates();
    });
    window.addEventListener('online', checkForUpdates);
  },
});

createRoot(document.getElementById('root')!).render(<App />);
