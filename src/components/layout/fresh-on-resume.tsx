"use client";

import { usePathname, useRouter } from "next/navigation";
import { startTransition, useEffect, useRef } from "react";

/** Nach so langer Zeit im Hintergrund wird beim Zurückkehren neu geladen. */
const RESUME_AFTER_MS = 30_000;
/** Solange die Seite sichtbar ist, werden Schätzung und Zahlen in diesem Takt aktualisiert. */
const INTERVAL_MS = 5 * 60_000;

/**
 * Hält die Serverdaten aktuell, wenn die App lange offen bleibt oder aus dem Hintergrund
 * zurückkommt (z. B. installierte PWA auf iOS, die über Nacht im App-Umschalter lag).
 * router.refresh() lädt nur die Serverkomponenten neu; Eingaben in Formularen bleiben erhalten.
 */
export function FreshOnResume() {
  const router = useRouter();
  const pathname = usePathname();
  const renderedAt = useRef(0);

  // Jede Navigation rendert frisch vom Server
  useEffect(() => {
    renderedAt.current = Date.now();
  }, [pathname]);

  useEffect(() => {
    const refresh = () => {
      renderedAt.current = Date.now();
      startTransition(() => router.refresh());
    };
    const refreshIfStale = () => {
      if (document.visibilityState === "visible" && Date.now() - renderedAt.current > RESUME_AFTER_MS) refresh();
    };
    // Aus dem Back-/Forward-Cache wiederhergestellte Seiten sind immer veraltet
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) refresh();
    };
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") refresh();
    }, INTERVAL_MS);
    document.addEventListener("visibilitychange", refreshIfStale);
    window.addEventListener("focus", refreshIfStale);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refreshIfStale);
      window.removeEventListener("focus", refreshIfStale);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [router]);

  return null;
}
