import "server-only";
import { prisma } from "../db";
import { audit } from "../audit";
import { rankingWithShares } from "@/lib/statistics";
import { communitySchema } from "@/lib/validation";
import { CONSENT_VERSION } from "./profile";
import { getAppSettings } from "./app-settings";
import type { Prisma } from "@/generated/prisma/client";

/**
 * Teilnehmende der Community: Einwilligung, aktives Konto und in den letzten
 * N Tagen angemeldet oder aktiv (N stellen Admins in der App ein). Wer länger weg ist, wird
 * ausgeblendet und taucht mit der nächsten Anmeldung automatisch wieder auf.
 */
export async function communityParticipantWhere(now = new Date()): Promise<Prisma.UserWhereInput> {
  const { communityInactiveDays } = await getAppSettings();
  const cutoff = new Date(now.getTime() - communityInactiveDays * 86_400_000);
  return {
    communityOptIn: true,
    status: "ACTIVE",
    OR: [{ lastActiveAt: { gte: cutoff } }, { lastLoginAt: { gte: cutoff } }],
  };
}

/** Anzahl eingewilligter Konten, die wegen Inaktivität gerade ausgeblendet sind. */
export async function inactiveHiddenCount(now = new Date()) {
  const [all, active, settings] = await Promise.all([
    prisma.user.count({ where: { communityOptIn: true, status: "ACTIVE" } }),
    communityParticipantWhere(now).then((where) => prisma.user.count({ where })),
    getAppSettings(),
  ]);
  return { hidden: all - active, days: settings.communityInactiveDays };
}

export const COMMUNITY_PERIODS = ["week", "month", "all"] as const;
export type CommunityPeriod = (typeof COMMUNITY_PERIODS)[number];

/**
 * App-interne Community-Statistik (nur für angemeldete Benutzer sichtbar, keine Veröffentlichung im Internet).
 *
 * Definitionen:
 *  - Teilnehmer: aktive Konten mit ausdrücklicher Einwilligung (communityOptIn = true),
 *    die innerhalb der von Admins eingestellten Frist (Standard 30 Tage) aktiv waren.
 *  - "Woche" = letzte 7 × 24 h, "Monat" = letzte 30 × 24 h, "Gesamt" = alle erfassten Einträge.
 *  - Gelöschte Konten: Einträge werden mit dem Konto gelöscht und erscheinen nicht mehr.
 *  - Widerruf der Teilnahme wirkt sofort (Werte werden bei jedem Aufruf neu berechnet).
 *  - Benutzer ohne Einträge im Zeitraum erscheinen nicht (keine Nullwerte).
 *  - Gemessen werden dokumentierte Mengen, nicht der tatsächliche Konsum.
 */
export async function communityRanking(period: CommunityPeriod, viewerId: string, now = new Date()) {
  const since =
    period === "week"
      ? new Date(now.getTime() - 7 * 86_400_000)
      : period === "month"
        ? new Date(now.getTime() - 30 * 86_400_000)
        : undefined;

  const participantWhere = await communityParticipantWhere(now);
  const grouped = await prisma.consumptionEntry.groupBy({
    by: ["userId"],
    where: {
      user: participantWhere,
      ...(since ? { consumedAt: { gte: since, lte: now } } : { consumedAt: { lte: now } }),
    },
    _sum: { alcoholGrams: true },
  });
  const users = await prisma.user.findMany({
    where: { id: { in: grouped.map((g) => g.userId) } },
    select: { id: true, name: true, communityDisplay: true, communityPseudonym: true },
  });
  const byId = new Map(users.map((u) => [u.id, u]));
  const rows = grouped.map((g) => {
    const u = byId.get(g.userId);
    const label = u?.communityDisplay === "DISPLAY_NAME" ? u.name : u?.communityPseudonym || "Anonym";
    return { userId: g.userId, label, grams: Number(g._sum.alcoholGrams ?? 0) };
  });
  const ranking = rankingWithShares(rows, 10);
  const participants = await prisma.user.count({ where: participantWhere });
  return {
    period,
    participantsTotal: participants,
    ...ranking,
    // Benutzer-IDs werden nicht an den Client gegeben – nur die Markierung "du"
    top: ranking.top.map(({ userId, ...r }) => ({ ...r, isViewer: userId === viewerId })),
  };
}

export async function updateCommunitySettings(userId: string, raw: unknown, headers?: Headers) {
  const input = communitySchema.parse(raw);
  await prisma.$transaction(async (tx) => {
    const before = await tx.user.findUniqueOrThrow({ where: { id: userId }, select: { communityOptIn: true } });
    await tx.user.update({
      where: { id: userId },
      data: {
        communityOptIn: input.optIn,
        communityDisplay: input.display,
        communityPseudonym: input.pseudonym ?? null,
      },
    });
    if (before.communityOptIn !== input.optIn) {
      await tx.userConsent.create({
        data: { userId, type: "COMMUNITY_RANKING", granted: input.optIn, version: CONSENT_VERSION },
      });
    }
    await audit({ action: "community.updated", actorId: userId, targetUserId: userId, headers, metadata: { optIn: input.optIn, display: input.display } }, tx);
  });
}
