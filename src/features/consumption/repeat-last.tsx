"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { RotateCw } from "lucide-react";
import { Button } from "@/components/ui";
import { useToast } from "@/components/ui/client";
import { api } from "@/lib/api-client";
import { formatNumber } from "@/i18n";
import type { EntryDTO } from "@/server/services/entries";

/** Letztes Getränk mit einem Tipp und aktuellem Zeitpunkt noch einmal erfassen. */
export function RepeatLast({ entry }: { entry: EntryDTO }) {
  const router = useRouter();
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  // Bleibt bei einem Fehler gleich, damit ein zweiter Versuch nicht doppelt bucht.
  const [requestId, setRequestId] = useState(() => crypto.randomUUID());

  async function repeat() {
    if (loading) return;
    setLoading(true);
    try {
      await api(`/api/v1/entries/${entry.id}/repeat`, { method: "POST", body: { clientRequestId: requestId } });
      setRequestId(crypto.randomUUID());
      toast(`${entry.servings} × ${entry.beverageName} erfasst (${formatNumber(entry.alcoholGrams, 1)} g Alkohol).`);
      router.refresh();
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button variant="outline" className="mb-3 h-auto min-h-11 w-full justify-start gap-3 py-2 text-left whitespace-normal" onClick={repeat} loading={loading}>
      <RotateCw className="size-4 shrink-0 text-primary" aria-hidden />
      <span className="min-w-0 break-words">
        Nochmal: {entry.servings > 1 && `${entry.servings}× `}
        {entry.beverageName}
        <span className="block text-xs font-normal text-fg-muted tabular">
          {entry.volumeMl} ml · {formatNumber(entry.abv, 1)} % · Zeitpunkt: jetzt
        </span>
      </span>
    </Button>
  );
}
