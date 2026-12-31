import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Detect iPadOS/iOS standalone Home Screen mode (including legacy cached black-translucent shortcuts)
const nav = window.navigator as Navigator & { standalone?: boolean };
const isIosDevice =
  /iPad|iPhone|iPod/i.test(nav.userAgent || '') ||
  (nav.platform === 'MacIntel' && (nav.maxTouchPoints || 0) > 1);
const isStandalone =
  Boolean(nav.standalone) ||
  window.matchMedia?.('(display-mode: standalone)').matches ||
  window.matchMedia?.('(display-mode: fullscreen)').matches;

if (isIosDevice) {
  document.documentElement.classList.add('ios-device');
}
if (isStandalone) {
  document.documentElement.classList.add('pwa-standalone');
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
