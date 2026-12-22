import "server-only";
import { prisma } from "../db";
import { audit } from "../audit";
import { appSettingsSchema } from "@/lib/validation";
import { COMMUNITY_INACTIVE_DAYS } from "@/lib/app-settings";

const ID = 1;

/** Installationsweite Einstellungen; fehlt die Zeile, gelten die Standardwerte. */
export async function getAppSettings() {
  const row = await prisma.appSettings.findUnique({ where: { id: ID } });
  return { communityInactiveDays: row?.communityInactiveDays ?? COMMUNITY_INACTIVE_DAYS.default };
}

export async function updateAppSettings(adminId: string, raw: unknown, headers?: Headers) {
  const input = appSettingsSchema.parse(raw);
  const before = await getAppSettings();
  await prisma.$transaction(async (tx) => {
    await tx.appSettings.upsert({ where: { id: ID }, create: { id: ID, ...input }, update: input });
    await audit(
      {
        action: "admin.app_settings_changed",
        actorId: adminId,
        headers,
        metadata: { communityInactiveDays: { from: before.communityInactiveDays, to: input.communityInactiveDays } },
      },
      tx,
    );
  });
  return input;
}
