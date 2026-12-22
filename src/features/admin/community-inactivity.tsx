"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Field, Input } from "@/components/ui";
import { useToast } from "@/components/ui/client";
import { api, ApiError } from "@/lib/api-client";
import { COMMUNITY_INACTIVE_DAYS } from "@/lib/app-settings";

/** Admin-Einstellung: Nach wie vielen Tagen ohne Aktivität jemand in der Community ausgeblendet wird. */
export function CommunityInactivityForm({ days }: { days: number }) {
  const router = useRouter();
  const toast = useToast();
  const [value, setValue] = useState(String(days));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError(undefined);
    try {
      const n = value.trim() === "" ? null : Number(value);
      await api("/api/v1/admin/settings", { method: "PATCH", body: { communityInactiveDays: n } });
      toast("Frist gespeichert.");
      router.refresh();
    } catch (err) {
      setError((err as ApiError).fields?.communityInactiveDays ?? (err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={save} noValidate>
      <Field label="Ausblenden nach (Tage)" htmlFor="inactive-days" error={error}>
        <div className="flex gap-2">
          <Input
            id="inactive-days"
            type="number"
            inputMode="numeric"
            min={COMMUNITY_INACTIVE_DAYS.min}
            max={COMMUNITY_INACTIVE_DAYS.max}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-28"
          />
          <Button type="submit" loading={loading} disabled={value === String(days)}>
            Speichern
          </Button>
        </div>
      </Field>
    </form>
  );
}
