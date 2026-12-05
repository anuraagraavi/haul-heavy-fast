import { createRoot } from 'react-dom/client'
import { Helmet, HelmetProvider } from "react-helmet-async";
import App from './App.tsx'
import './index.css'
import { installTelLinkConversionTracking } from "./lib/phoneConversionTracking";

declare global {
  interface Window {
    __PRERENDER_INJECTED?: {
      diagnostics?: boolean;
    };
  }
}

if (window.__PRERENDER_INJECTED?.diagnostics) {
  window.addEventListener("error", (event) => {
    console.error(
      `[prerender-runtime] error: ${event.message} @ ${event.filename}:${event.lineno}:${event.colno}`,
    );
  });
  window.addEventListener("unhandledrejection", (event) => {
    console.error("[prerender-runtime] unhandledrejection:", event.reason);
  });
}

if (typeof window !== "undefined") {
  installTelLinkConversionTracking();
  // Static shell / prerender tags have no data-rh; each route renders its own via Helmet.
  // Removing them avoids two descriptions or canonicals once Helmet runs.
  document
    .querySelectorAll(
      'head meta[name="description"]:not([data-rh]), head link[rel="canonical"]:not([data-rh]), head meta[property="og:url"]:not([data-rh]), head meta[property="og:title"]:not([data-rh]), head meta[property="og:description"]:not([data-rh])',
    )
    .forEach((el) => el.remove());
}

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <Helmet prioritizeSeoTags />
    <App />
  </HelmetProvider>
);

if (typeof window !== "undefined") {
  const runWhenIdle = (cb: () => void, timeout: number) => {
    const ric = window.requestIdleCallback;
    if (typeof ric === "function") {
      ric(cb, { timeout });
    } else {
      window.setTimeout(cb, Math.min(timeout, 2000));
    }
  };
  runWhenIdle(() => {
    void import("./pages/Services");
    void import("./pages/Locations");
    void import("./pages/GetQuote");
  }, 4000);
}
