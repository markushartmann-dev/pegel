# Changelog

Alle nennenswerten Änderungen an Pegel. Format nach [Keep a Changelog](https://keepachangelog.com/de/1.1.0/), Versionierung nach [Semantic Versioning](https://semver.org/lang/de/).

**Aktualisieren einer bestehenden Installation:** neuen Stand holen (`git pull` oder Dateien kopieren), dann `sh scripts/update.sh`. Datenbankmigrationen laufen dabei automatisch.

## [Unveröffentlicht]

## [1.7.1] – 2026-12-22

### Hinzugefügt
- **Old Fashioned als Standardgetränk:** 6 cl Bourbon oder Rye mit 45 % vol, also rund 21 g Alkohol. Erfasst wird wie bei der Caipirinha nur die Spirituose, weil Zucker, Bitters und Schmelzwasser die Alkoholmenge kaum verändern. Bestehende Installationen bekommen das Getränk beim nächsten `sh scripts/update.sh` automatisch.

## [1.7.0] – 2026-12-22

### Neu
- **Letztes Getränk nochmal:** Unter „Heute erfasst“ steht jetzt ein Knopf, der das zuletzt erfasste Getränk mit einem Tipp und der aktuellen Uhrzeit noch einmal einträgt. Menge, Alkoholgehalt und Portionen werden übernommen, die Notiz nicht.
- **Frist für Inaktive einstellbar:** Admins legen in der Administration fest, nach wie vielen Tagen ohne Aktivität jemand in der Community ausgeblendet wird.

### Geändert
- Die Frist beträgt jetzt 30 statt 7 Tage. Die Umgebungsvariable `COMMUNITY_INACTIVE_DAYS` entfällt und wird nicht mehr ausgewertet.

### Behoben
- **Achse im Modellverlauf:** Zwischenwerte wie 0,15 ‰ wurden gerundet als „0,2“ beschriftet, dadurch lag die Kurve scheinbar falsch. Sie stehen jetzt genau da.
- **Spitzen im Modellverlauf:** Der höchste Punkt ist immer eingezeichnet. Bisher konnte er zwischen zwei Messpunkten des Diagramms liegen und im Kalender etwas zu niedrig angegeben werden.

## [1.6.3] – 2026-12-08

### Behoben
- **Höchster Modellwert passt wieder zum Diagramm:** Er bezieht sich nur noch auf die laufende Trinkphase. Bisher konnte er von einem früheren Abend innerhalb der letzten 72 Stunden stammen und zeigte dann nur die Uhrzeit ohne Datum. Liegt der Höchstwert an einem anderen Tag (z. B. nach Mitternacht), steht jetzt das Datum dabei.

## [1.6.2] – 2026-11-22

### Behoben
- **Kein Flackern mehr beim Wechseln der Rubrik:** Statt eines kurz aufblitzenden Platzhalters bleibt die bisherige Seite sichtbar, bis die neue geladen ist. Ein dezenter Balken am angetippten Menüpunkt zeigt das Laden an.
- **Aktuelle Werte nach dem Öffnen:** Kommt die App nach mehr als 30 Sekunden aus dem Hintergrund zurück (z. B. die installierte App auf dem iPhone am nächsten Morgen), lädt sie Schätzung und Zahlen automatisch neu. Solange sie geöffnet bleibt, aktualisiert sie sich zusätzlich alle 5 Minuten.

## [1.6.1] – 2026-11-21

### Sicherheit
- **Next.js 16.4.6:** Aktualisierung von 16.4.2 behebt mehrere bekannte Schwachstellen (u. a. Cache-Lecks und Antwort-Vermischung bei selbst gehosteten Installationen).

## [1.6.0] – 2026-11-21

### Hinzugefügt
- **Sport-Tracking:** Unter „Erfassen“ lässt sich oben zwischen „Getränk“ und „Sport“ umschalten. Sportart antippen, Dauer wählen (30, 60, 90 oder 120 Minuten oder eine eigene Angabe) und die Intensität (leicht, mittel, intensiv) festlegen. Jede Sportart bringt eine übliche Intensität mit, die sich pro Einheit ändern lässt. Einheiten können bearbeitet, gelöscht und für vergangene Tage nachgetragen werden.
- **Sportarten:** Acht Standard-Sportarten (Laufen, Radfahren, Spazieren/Wandern, Krafttraining/Fitness, Schwimmen, Ballsport, Yoga/Pilates, Sonstiges) und eigene Sportarten mit Symbol, Favoriten und Archiv unter dem neuen Menüpunkt „Sportarten“. Eigene Sportarten lassen sich wie Getränke für alle vorschlagen; die Administration gibt sie unter „Vorschläge“ frei.
- **Bewegung diese Woche:** Neue Kachel in der Übersicht mit Minuten pro Wochentag und Fortschritt zum WHO-Richtwert (150 Minuten mittel oder 75 Minuten intensiv; intensive Minuten zählen doppelt, leichte nicht).
- **Kalender und Verlauf:** Sporttage sind im Kalender mit einem Symbol markiert, die Tagesansicht zeigt die Einheiten. Der Verlauf hat einen eigenen Reiter „Sport“ mit Filter nach Sportart und Gesamtdauer.
- **Bewegungs-Ranking:** Die Community zeigt zusätzlich die erfassten Sportminuten der Teilnehmenden – mit derselben Einwilligung, demselben Pseudonym und derselben 7-Tage-Regel wie die anderen Rankings.

### Geändert
- **Kein Verrechnen:** Sport gleicht Alkohol nicht aus. Die Promille-Schätzung und das Sparschwein bleiben unverändert, Kalorien werden nicht berechnet.
- **Datenschutz:** Datenschutzhinweise, Einwilligungstexte, Datenexport und Kontolöschung umfassen jetzt auch Sportdaten. Bestehende Konten sehen einmalig einen Hinweis in der Übersicht.

## [1.5.1] – 2026-11-15

### Geändert
- **Community:** Inaktive Teilnehmende werden schon nach 7 statt 10 Tagen ausgeblendet (`COMMUNITY_INACTIVE_DAYS`, Standard jetzt 7). Die Datenschutzhinweise nennen die eingestellte Frist.
- **README-Screenshots erneuert:** aktuelle Navigation, neue Bilder für Neuigkeiten, Getränke-Vorschläge sowie Getränke und Neuigkeiten auf dem Handy.

## [1.5.0] – 2026-11-15

### Hinzugefügt
- **Eigene Getränke für alle vorschlagen:** Über das Megafon-Symbol unter „Getränke“ lässt sich ein eigenes Getränk als Standardgetränk vorschlagen. Offene Vorschläge sind am Getränk markiert und können zurückgezogen werden.
- **Freigabe durch die Administration:** Neuer Bereich Administration → Vorschläge (mit Zähler). Freigegebene Getränke werden sofort für alle verfügbar, bestehende Einträge bleiben erhalten. Bei Ablehnung sieht die Person die Begründung und kann nach einer Korrektur erneut vorschlagen. Alles wird protokolliert.

### Geändert
- **Community ohne Karteileichen:** Wer seit 10 Tagen (ab 1.5.1: 7 Tagen) weder angemeldet noch aktiv war, wird im Mengen- und Sparschwein-Ranking ausgeblendet und erscheint mit der nächsten Anmeldung automatisch wieder. Die Frist ist über `COMMUNITY_INACTIVE_DAYS` einstellbar.
- **Neuigkeiten, Hilfe und Rechtliches:** Die Kopfzeile mit „Zur App“ bleibt beim Scrollen stehen.

### Behoben
- **Handy-Darstellung:** Alle Seiten passen bei 100 % Zoom auf das Display, ohne seitliches Scrollen. Lange Namen und Beschreibungen brechen um, statt abgeschnitten zu werden (u. a. Getränke, Einträge, Community). Auswahlleisten brechen um, Benutzerliste und Aktivitätsprotokoll erscheinen auf dem Handy als Karten.

## [1.4.0] – 2026-11-04

### Hinzugefügt
- **Neuigkeiten in der App:** Die Seite `/neuigkeiten` zeigt alle Versionen mit ihren Änderungen, direkt aus der `CHANGELOG.md` erzeugt. Erreichbar über die Navigation und über die Versionsnummer in der Fußzeile.

## [1.3.0] – 2026-11-04

### Hinzugefügt
- **Zeitzone auf Reisen:** Die App übernimmt die Zeitzone des Geräts automatisch und meldet die Umstellung kurz. Uhrzeiten, „heute“ und Erinnerungen folgen so dem Aufenthaltsort. Abschaltbar unter Einstellungen → Profil.
- **Zeitzone je Eintrag:** Beim Erfassen und Bearbeiten wählbar, z. B. zum Nachtragen einer Reise. Beim Wechsel bleibt der tatsächliche Zeitpunkt gleich, die Ortszeit wird umgerechnet.
- **Neue Standardgetränke:** Bier (400 ml, 5,0 %), Caipirinha (40 ml, 40,0 %), Hefe-Weißbier Alkoholfrei (500 ml, 0,5 %), Jack Daniel's & Coca-Cola (330 ml, 10,0 %). Identische eigene Getränke werden beim Update archiviert, damit nichts doppelt zur Auswahl steht; bestehende Einträge bleiben unverändert.

### Geändert
- Einträge zählen in Kalender, Statistik und Sparschwein zum **Kalendertag ihrer Ortszeit** und zeigen diese an, bei abweichender Zeitzone mit Ort, z. B. „20:00 Uhr (London)“.

## [1.2.0] – 2026-10-19

### Hinzugefügt
- **Bebilderte Anleitung „Als App aufs iPhone“** in sechs Schritten (Safari → Teilen → Zum Home-Bildschirm → Hinzufügen → Start → optional Mitteilungen erlauben) in der Hilfe (`/hilfe#app-installieren`) und auf der Registrierungsseite. Eigene, an das Farbschema angepasste Illustrationen; dazu eine Kurzanleitung für Android.
- **Einleitung auf der Registrierungsseite:** worum es geht und was es bringt, sechs Vorteils-Kacheln, aufklappbare Screenshots und Link zum GitHub-Projekt. Auf dem Handy mit Sprunglink zum Formular. Die Anmeldeseite verlinkt „Was ist Pegel?“.
- **Impressum und Verantwortlicher** (Datenschutzhinweise) aus der `.env` (`IMPRINT_NAME`, `IMPRINT_STREET`, `IMPRINT_CITY`, `IMPRINT_COUNTRY`, `IMPRINT_EMAIL`, `IMPRINT_PHONE`) – persönliche Angaben gehören damit nicht in den Quellcode. Die E-Mail-Adresse ist vor der Cloudflare-Email-Obfuscation geschützt.

### Geändert
- **Untere Leiste auf dem Handy:** „Erfassen“ steht jetzt in der Mitte (Übersicht · Kalender · Erfassen · Statistik · Mehr).
- Bei geschlossener Registrierung weist die Registrierungsseite auf Einladungslinks der Administration hin.

## [1.1.0] – 2026-10-18

### Hinzugefügt
- **Administration: Benutzer anlegen** – auch bei geschlossener Registrierung. Wahlweise mit **Einladungslink** (7 Tage gültig, einmalig verwendbar; die Person legt ihr Passwort selbst fest) oder mit **Startpasswort**. Protokolliert als „Admin: Konto angelegt“.
- **Lizenz:** MIT.

## [1.0.0] – 2026-10-18

Erste veröffentlichte Version.

### Hinzugefügt
- **Erfassung** von Getränken als Kacheln mit Portionen, Zeitpunkt, Notiz und Nachtragen für vergangene Tage; Schutz vor doppelt abgeschickten Einträgen. Standardgetränke (Bier, Weizen, Wein, Sekt, Radler, Schnaps, Aperol Spritz) und eigene Getränke mit Etikettwerten.
- **Promille-Schätzung** nach einem zeitabhängigen Widmark-Modell (Resorption, Abbau, mehrere Getränke) mit Unsicherheitsspanne, Verlaufsdiagramm und rechnerischem Nullzeitpunkt; durchgängiger Hinweis „keine Messung, nicht zum Fahren“.
- **Übersicht, Statistik, Kalender und Verlauf** mit Tages-, Wochen- und Monatswerten, Kategorien, Wochentagen und Vergleich zum Vorzeitraum.
- **Sparschwein:** 5 € je Tag ohne erfasste Getränke, +10 € je volle Woche am Stück, +20 € je kompletter Kalendermonat (über `SAVINGS_*` einstellbar).
- **Community-Ranking** nach Sparschwein und nach Menge – standardmäßig aktiv, im Onboarding und jederzeit abwählbar, Anzeigename oder Pseudonym.
- **Konten und Sitzungen** mit Better Auth: Datenbanksitzungen, „Angemeldet bleiben“, Rate-Limits, Kontosperre nach Fehlversuchen, Passwort-Reset (per E-Mail oder Admin-Link), Onboarding mit Berechnungsprofil und Einwilligungen.
- **Administration:** Benutzerübersicht, Aktivieren/Deaktivieren, Rollen, Sitzungen widerrufen, Reset-Links, Aktivitäts- und Sicherheitsprotokoll.
- **Datenschutz:** Datenexport (JSON), Kontolöschung, keine Tracker oder externen Ressourcen.
- **Oberfläche:** Deutsch, responsiv, Hell/Dunkel/System, fünf Farbschemata, installierbar als PWA, optionale Push-Erinnerungen (VAPID).
- **Betrieb:** Docker Compose mit PostgreSQL 17, kontrollierten Migrationen, Healthchecks, Backup-, Restore- und Update-Skripten; Unit-, Integrations- und E2E-Tests.

### Behoben (vor der Veröffentlichung)
- Zeitstempel wurden verschoben gespeichert, wenn PostgreSQL nicht in UTC läuft (z. B. `TZ=Europe/Berlin`). Die App verbindet sich jetzt immer mit `TimeZone=UTC`; eine Migration korrigiert bestehende Daten einmalig.
- Hinter Cloudflare wird die Client-IP aus `CF-Connecting-IP` gelesen, damit Rate-Limits nicht über `X-Forwarded-For` umgangen werden können.

[Unveröffentlicht]: https://github.com/markushartmann-dev/pegel/compare/v1.4.0...HEAD
[1.4.0]: https://github.com/markushartmann-dev/pegel/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/markushartmann-dev/pegel/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/markushartmann-dev/pegel/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/markushartmann-dev/pegel/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/markushartmann-dev/pegel/releases/tag/v1.0.0
