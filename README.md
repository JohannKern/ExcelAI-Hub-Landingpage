# ExcelAI Hub – Landingpage

Eigenständige Marketing-Landingpage für **ExcelAI Hub** – unabhängig von der
Django-Anwendung im übergeordneten Projektordner.

Die Seite besteht aus reinem HTML, CSS und JavaScript. Es gibt **keinen Build-Schritt**,
keine Abhängigkeiten und keinen Server-Code. Dadurch lässt sie sich direkt als statische
Website auf GitHub Pages veröffentlichen und getrennt von der Anwendung pflegen.

- **Live-Adresse:** <https://johannkern.github.io/ExcelAI-Hub-Landingpage/>
- **Repository:** <https://github.com/JohannKern/ExcelAI-Hub-Landingpage>

---

## Aufbau

```text
landingpage/
├── index.html                     # komplette Landingpage (Hero, Lösungen, Demo, Preise, FAQ, Kontakt)
├── impressum.html                 # Impressum (Platzhalter ausfüllen!)
├── datenschutz.html               # Datenschutzerklärung (Platzhalter ausfüllen!)
├── 404.html                       # Fehlerseite für unbekannte Pfade
├── robots.txt                     # Crawler-Hinweise
├── sitemap.xml                    # Sitemap für Suchmaschinen
├── .nojekyll                      # Jekyll auf GitHub Pages deaktivieren
├── assets/
│   ├── css/styles.css             # gesamtes Design inkl. Responsive und Farbvariablen
│   ├── js/config.js               # API-URL und Kontaktadresse (zentrale Konfiguration)
│   ├── js/main.js                 # Navigation, Demo, Kontaktformular, Animationen
│   ├── js/legal.js                # lädt Impressum/Datenschutz aus der Django-API
│   └── img/
│       ├── favicon.svg            # Favicon
│       └── og-image.png           # Vorschaubild für Social Media
└── .github/workflows/deploy-pages.yml   # automatisches Deployment auf GitHub Pages
```

Es werden **keine externen Dienste** geladen: keine CDN-Schriftarten, kein Analytics,
keine Cookies. Die Seite funktioniert vollständig offline.

---

## Lokal testen

Der Ordner `landingpage` ist das Wurzelverzeichnis der Website. Alle Pfade sind relativ –
die Seite funktioniert deshalb auch aus Unterverzeichnissen heraus.

### Variante 1: Python (überall verfügbar)

Im Ordner `landingpage` ausführen:

```powershell
python -m http.server 5500
```

Unter Windows heißt der Aufruf häufig `py`:

```powershell
py -m http.server 5500
```

Danach <http://localhost:5500> im Browser öffnen. Beenden mit `Strg + C`.

> Ein Doppelklick auf `index.html` funktioniert ebenfalls. Ein lokaler Server ist aber
> näher an der echten Umgebung (z. B. für relative Pfade und Caching).

### Variante 2: VS Code „Live Server“

Erweiterung **Live Server** installieren, `index.html` öffnen und unten rechts auf
**Go Live** klicken. Änderungen werden automatisch neu geladen.

### Variante 3: Node.js

```powershell
npx serve .
```

---

## Bearbeiten

| Was ändern? | Wo? |
| --- | --- |
| Texte, Abschnitte, Reihenfolge | `index.html` |
| Farben, Abstände, Typografie | `assets/css/styles.css` – Variablen am Anfang unter `:root` |
| Kontakt-E-Mail-Adresse | `assets/js/config.js` → `contactEmail` |
| Impressum & Datenschutz | Django-Admin (PostgreSQL) – siehe unten; die HTML-Dateien enthalten nur die statische Ersatzfassung |
| Beispieldaten der Live-Demo | `assets/js/main.js` → `REVENUE`, `COSTS`, `REGIONS`, `COST_BLOCKS` |
| Preise | `index.html` im Abschnitt `#preise` |
| Favicon / Social-Vorschaubild | `assets/img/favicon.svg`, `assets/img/og-image.png` |

### Design in Kürze

- Farben und Rundungen werden über CSS-Variablen in `:root` gesteuert
  (`--accent`, `--ink`, `--paper`, `--radius` …).
- Abschnitte wechseln zwischen dunkel (`.section-dark`) und hell (`.section`,
  `.section-tinted`).
- Die Seite ist mobile-first getestet; Umbruchpunkte liegen bei 1080, 960, 820 und 680 px.
- Animationen respektieren `prefers-reduced-motion`.

### Demo-Daten

Die interaktive Demo im Abschnitt `#demo` rechnet mit fest hinterlegten Beispieldaten
im Browser. Möchten Sie andere Zahlen zeigen, passen Sie die Arrays in `main.js` an –
die Antworten (Summen, Durchschnitt, Wachstum, Anteile) werden daraus berechnet.

---

## Impressum und Datenschutz aus der Datenbank

Die Inhalte der beiden Rechtsseiten liegen in der Django-Anwendung (PostgreSQL) und
werden dort im Admin gepflegt. Die Landingpage lädt sie über eine öffentliche,
schreibgeschützte JSON-API. Die Dateien `impressum.html` und `datenschutz.html`
enthalten weiterhin eine statische Ersatzfassung – sie erscheint, solange keine API
konfiguriert oder erreichbar ist.

### Im Backend pflegen

| Was | Wo |
| --- | --- |
| Firma, Anschrift, Kontakt, USt-IdNr. | `/admin/` → **Unternehmensdaten** |
| Umsatzsteuer ein-/ausblenden | Feld **„Umsatzsteuer-Abschnitt anzeigen“** |
| Texte, Abschnitte, Reihenfolge | `/admin/` → **Rechtstexte** → Impressum bzw. Datenschutzerklärung |
| Vorschau (nur für Mitarbeiter) | `/rechtliches/vorschau/impressum/` und `/rechtliches/vorschau/datenschutz/` |

Sobald Firma, Anschrift, PLZ, Ort und E-Mail hinterlegt sind, verschwindet der
Hinweis für den Betreiber auf der Landingpage automatisch.

### Schnittstelle

`GET /api/legal/` liefert Unternehmensdaten und beide Seiten als JSON.
Der Endpunkt ist öffentlich und nur lesend; CORS ist für alle Origins erlaubt,
weil Impressum und Datenschutz ohnehin öffentlich sind.

### Landingpage verbinden

In `assets/js/config.js` die Adresse der Django-Anwendung eintragen:

```js
window.EXCELAI_CONFIG = {
  legalApiUrl: "https://app.ihre-domain.de/api/legal/",
  contactEmail: "kontakt@ihre-domain.de"
};
```

- **Leer lassen** = statische Ersatzfassung bleibt sichtbar.
- Auf GitHub Pages nur eine **HTTPS**-Adresse eintragen (Mixed Content wird sonst
  vom Browser blockiert).
- Für lokale Tests: `http://localhost:8000/api/legal/`.

---

## Auf GitHub Pages veröffentlichen

Das Deployment ist eingerichtet und läuft automatisch:

1. Änderungen committen und in den Branch `main` pushen.
2. Die GitHub-Action **„Deploy landing page to GitHub Pages“**
   (`.github/workflows/deploy-pages.yml`) baut nichts – sie lädt den Ordnerinhalt
   direkt als Pages-Artefakt hoch und veröffentlicht ihn.
3. Nach ein bis zwei Minuten ist die Seite unter
   <https://johannkern.github.io/ExcelAI-Hub-Landingpage/> aktualisiert.
4. Den Fortschritt sieht man unter **Actions** im Repository.

```powershell
git add .
git commit -m "Landingpage aktualisiert"
git push
```

### Einmalige Einstellung im Repository

Falls Pages noch nicht aktiv ist:
**Settings → Pages → Build and deployment → Source: GitHub Actions**.

Alternativ lässt sich derselbe Ordner auch ohne Action veröffentlichen:
**Source: Deploy from a branch → Branch: `main` / `Root`**. Die Action ist der
empfohlene Weg, weil sie pro Push eindeutig protokolliert, was live gegangen ist.

### Eigene Domain

Unter **Settings → Pages → Custom domain** eine Domain eintragen. Danach im
Repository eine Datei `CNAME` mit der Domain anlegen. Denken Sie daran,
`canonical`-URL, `og:url`, `sitemap.xml` und `robots.txt` auf die neue Adresse
umzustellen.

---

## Vor dem Livegang prüfen

- [ ] Unternehmensdaten im Django-Admin vollständig ausfüllen
- [ ] Umsatzsteuer-Abschnitt prüfen (ein- bzw. ausblenden)
- [ ] Impressum und Datenschutz im Admin gegenlesen und freigeben
- [ ] `legalApiUrl` in `assets/js/config.js` auf die öffentliche HTTPS-Adresse setzen
- [ ] `contactEmail` in `assets/js/config.js` auf die echte Adresse setzen
- [ ] Preise und Leistungsumfang fachlich freigeben
- [ ] Seite einmal auf dem Smartphone prüfen (Navigation, Formular, Demo)
- [ ] Links im Footer und die Sprungmarken testen

---

## Hinweis zur Trennung von der Anwendung

Dieser Ordner ist **kein Teil** der Django-App. Er wird nicht von Django ausgeliefert
und ist nicht in `STATICFILES_DIRS` eingebunden. Die Django-Anwendung und die
Landingpage können unabhängig voneinander entwickelt, versioniert und veröffentlicht
werden. Einzige Verbindung ist die optionale, schreibgeschützte JSON-API
(`/api/legal/`) für Impressum und Datenschutz.
