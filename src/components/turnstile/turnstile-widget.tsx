"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { TURNSTILE_SITE_KEY } from "@/config/env.config";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: string | HTMLElement,
        options: {
          sitekey: string;
          action?: string;
          callback?: (token: string) => void;
          "error-callback"?: () => void;
          "expired-callback"?: () => void;
          theme?: "light" | "dark" | "auto";
          size?: "normal" | "compact";
        }
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
    onTurnstileLoad?: () => void;
  }
}

interface TurnstileWidgetProps {
  action: string;
  onVerify: (token: string) => void;
  onError?: () => void;
  theme?: "light" | "dark" | "auto";
  size?: "normal" | "compact";
}

let scriptLoadPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.turnstile) return Promise.resolve();
  if (scriptLoadPromise) return scriptLoadPromise;

  scriptLoadPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
    );
    if (existing) {
      if (window.turnstile) return resolve();
      const orig = window.onTurnstileLoad;
      window.onTurnstileLoad = () => {
        orig?.();
        resolve();
      };
      return;
    }
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Turnstile"));
    document.head.appendChild(script);
  });
  return scriptLoadPromise;
}

export default function TurnstileWidget({
  action,
  onVerify,
  onError,
  theme = "auto",
  size = "normal",
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!TURNSTILE_SITE_KEY) {
      // No site key configured — treat as verified in dev.
      setReady(true);
      return;
    }
    loadTurnstileScript()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) return;
        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          action,
          theme,
          size,
          callback: (token: string) => {
            setReady(true);
            setError(false);
            onVerify(token);
          },
          "error-callback": () => {
            setError(true);
            onError?.();
          },
          "expired-callback": () => {
            setReady(false);
            onError?.();
          },
        });
      })
      .catch(() => {
        setError(true);
        onError?.();
      });
    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // ignore
        }
      }
    };
  }, [action, theme, size, onVerify, onError]);

  const reset = useCallback(() => {
    if (widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
    }
    setReady(false);
    setError(false);
  }, []);

  if (!TURNSTILE_SITE_KEY) return null;

  return (
    <div className="flex flex-col items-start gap-1">
      <div ref={containerRef} />
      {error && (
        <button
          type="button"
          onClick={reset}
          className="text-[11px] text-leaf hover:underline"
        >
          Retry verification
        </button>
      )}
      {ready && (
        <p className="text-[11px] text-mutedInk">Human verified ✓</p>
      )}
    </div>
  );
}
