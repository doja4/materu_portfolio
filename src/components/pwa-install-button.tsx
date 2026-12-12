"use client";

import { useEffect, useState } from "react";
import { Download, Share, X } from "lucide-react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

export default function PwaInstallButton() {
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const isAppleMobile = typeof navigator !== "undefined" && (/iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    const frame = window.requestAnimationFrame(() => setIsInstalled(standalone));

    const onInstallPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as InstallPromptEvent);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setPromptEvent(null);
      setShowGuide(false);
    };

    window.addEventListener("beforeinstallprompt", onInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("beforeinstallprompt", onInstallPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (isInstalled) return null;

  const install = async () => {
    if (!promptEvent) {
      setShowGuide((visible) => !visible);
      return;
    }

    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    if (choice.outcome === "accepted") {
      setPromptEvent(null);
      setIsInstalled(true);
    }
  };

  return (
    <span className="pwa-install-wrap">
      <button type="button" className="pwa-install-button" onClick={install} aria-expanded={showGuide}>
        <Download size={15} aria-hidden="true" /> Install app
      </button>
      {showGuide && (
        <span className="pwa-install-guide" role="status">
          <span>{isAppleMobile ? <Share size={15} aria-hidden="true" /> : <Download size={15} aria-hidden="true" />}</span>
          <span>{isAppleMobile ? "Tap Share, then choose Add to Home Screen." : "Open your browser menu and choose Install app or Add to Home Screen."}</span>
          <button type="button" onClick={() => setShowGuide(false)} aria-label="Close install instructions"><X size={14} /></button>
        </span>
      )}
    </span>
  );
}
