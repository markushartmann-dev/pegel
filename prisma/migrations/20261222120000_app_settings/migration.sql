-- Installationsweite Einstellungen (eine Zeile). Startwert: 30 Tage bis zur Ausblendung in der Community.
CREATE TABLE "app_settings" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "communityInactiveDays" INTEGER NOT NULL DEFAULT 30,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "app_settings_pkey" PRIMARY KEY ("id")
);

INSERT INTO "app_settings" ("id", "communityInactiveDays", "updatedAt") VALUES (1, 30, CURRENT_TIMESTAMP);
