# agenticos-assistant-pages

Startseite, Datenschutzerklärung und Nutzungsbedingungen für den **AgenticOS Assistant**
(Google-Cloud-Projekt `agenticos-assistant`).

Google verlangt diese drei öffentlich erreichbaren Seiten, bevor der OAuth-Zustimmungsbildschirm
von „Test" auf „In Produktion" gestellt werden kann. Ohne diesen Schritt verfallen die
Refresh-Token alle sieben Tage.

## Aufgaben

- [x] Seiten schreiben (statisches HTML, kein Build, keine Abhängigkeiten)
- [ ] GitHub Pages aktivieren und URLs im Branding des Cloud-Projekts eintragen
- [ ] Zustimmungsbildschirm veröffentlichen, danach beide Google-Konten neu verbinden

## Inhalt

| Datei | Zweck |
| --- | --- |
| `index.html` | Startseite: was die Anwendung ist und dass sie kein öffentlicher Dienst ist |
| `datenschutz.html` | Welche Scopes gelesen werden und was das Gerät verlässt |
| `nutzungsbedingungen.html` | Kein Angebot, keine Gewährleistung |
| `assets/styles.css` | Gemeinsames Stylesheet, hell und dunkel |

Inhaltliche Änderungen gehören in die jeweilige HTML-Datei; es gibt keinen Generator.
