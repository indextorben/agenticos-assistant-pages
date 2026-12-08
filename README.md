# agenticos-assistant-pages

Startseite, Datenschutzerklärung und Nutzungsbedingungen für den **AgenticOS Assistant**
(Google-Cloud-Projekt `agenticos-assistant`).

Google verlangt diese drei öffentlich erreichbaren Seiten, bevor der OAuth-Zustimmungsbildschirm
von „Test" auf „In Produktion" gestellt werden kann. Ohne diesen Schritt verfallen die
Refresh-Token alle sieben Tage.

## Aufgaben

- [x] Seiten schreiben (statisches HTML, kein Build, keine Abhängigkeiten)
- [x] GitHub Pages aktiviert, URLs und autorisierte Domain `indextorben.github.io` im Branding eingetragen
- [x] Zustimmungsbildschirm am 08.12.2026 veröffentlicht (Status: In Produktion)
- [x] Alle vier Verbindungen (Kalender und Gmail, je zwei Konten) am 08.12.2026 neu verbunden

## Inhalt

| Datei | Zweck |
| --- | --- |
| `index.html` | Startseite: was die Anwendung ist und dass sie kein öffentlicher Dienst ist |
| `datenschutz.html` | Welche Scopes gelesen werden und was das Gerät verlässt |
| `nutzungsbedingungen.html` | Kein Angebot, keine Gewährleistung |
| `assets/styles.css` | Gemeinsames Stylesheet, hell und dunkel |

Inhaltliche Änderungen gehören in die jeweilige HTML-Datei; es gibt keinen Generator.

## open.html

Weiterleitung vom Terminbriefing in Obsidian (`open.html#v=<Vault>&f=<Pfad>.md`). Vault und Pfad
stehen hinter dem `#` und werden nicht an den Server geschickt. Die Seite speichert nichts.
