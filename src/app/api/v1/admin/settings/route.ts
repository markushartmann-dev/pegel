import { route } from "@/server/http";
import { getAppSettings, updateAppSettings } from "@/server/services/app-settings";

export const GET = route({ access: "admin", activity: false }, async () => ({ settings: await getAppSettings() }));

export const PATCH = route({ access: "admin" }, async ({ user, req }) => ({
  settings: await updateAppSettings(user.id, await req.json().catch(() => ({})), req.headers),
}));
