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
├── index.html                     # komplette Landingpage (Hero, Datenquellen inkl. Chatbot-Abgrenzung, Lösungen, Webanwendung, inhaltliche Phasen, Team & Zugänge, Demo, Preise inkl. Begriffsdefinitionen, FAQ, Kontakt)
├── impressum.html                 # Impressum (statische Ersatzfassung)
├── datenschutz.html               # Datenschutzerklärung (statische Ersatzfassung)
├── 404.html                       # Fehlerseite für unbekannte Pfade
├── robots.txt                     # Crawler-Hinweise
├── sitemap.xml                    # Sitemap für Suchmaschinen
├── .nojekyll                      # Jekyll auf GitHub Pages deaktivieren
├── Landingpage-veroeffentlichen.bat   # Windows: committen, pushen, Pages-Deploy auslösen
├── assets/
│   ├── css/styles.css             # gesamtes Design inkl. Responsive und Farbvariablen
│   ├── js/config.js               # API-URL, Kontaktadresse, Besucherzählung (zentrale Konfiguration)
│   ├── js/i18n.js                 # Sprachumschaltung Deutsch/Englisch inkl. Übersetzungen
│   ├── js/main.js                 # Navigation, Demo, Kontaktformular, Animationen
│   ├── js/legal.js                # lädt Impressum/Datenschutz aus der Django-API
│   └── img/
│       ├── favicon.svg            # Favicon
│       └── og-image.png           # Vorschaubild für Social Media
└── .github/workflows/deploy-pages.yml   # automatisches Deployment auf GitHub Pages
```

Es werden **keine externen Dienste** geladen: keine CDN-Schriftarten, kein
Werbe-Tracking, keine Cookies. Die Seite funktioniert vollständig offline. Eine
cookielose Besucherzählung über GoatCounter ist vorbereitet, aber standardmäßig
**aus** (siehe „Besucherzählung" weiter unten).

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
| Besucherzählung ein-/ausschalten | `assets/js/config.js` → `goatcounterCode` (leer = aus) |
| Texte in Englisch/Deutsch | `assets/js/i18n.js` → `MESSAGES` (siehe unten) |
| Auswahlliste im Anfrageformular | `index.html` → `select#topic` (Optionen ergänzen/ändern) |
| Impressum & Datenschutz | Django-Admin (PostgreSQL) – siehe unten; die HTML-Dateien enthalten nur die statische Ersatzfassung |
| Beispieldaten der Live-Demo | `assets/js/main.js` → `REVENUE`, `COSTS`, `REGIONS`, `COST_BLOCKS` |
| Preise | `index.html` im Abschnitt `#preise` |
| Team- und Nutzerverwaltungs-Texte | `index.html` im Abschnitt `#team`, Nutzerlimits in `#preise` und `#faq`; Übersetzungen in `assets/js/i18n.js` |
| Favicon / Social-Vorschaubild | `assets/img/favicon.svg`, `assets/img/og-image.png` |

### Design in Kürze

- Farben und Rundungen werden über CSS-Variablen gesteuert: global in `:root`
  (`--accent`, `--ink`, `--radius` …), die Inhaltsflächen zusätzlich lokal in `.section`.
- Die Landingpage ist durchgehend dunkel. `.section` liegt nur dezent über dem
  Seitenhintergrund, `.section-tinted` setzt einen Hauch heller ab, `.section-dark`
  ist der dunkelste Ton für Demo und Kontakt. Die Rechtsseiten
  (`datenschutz.html`, `impressum.html`) bleiben bewusst hell.
- Die Seite ist mobile-first getestet; Umbruchpunkte liegen bei 1080, 960, 900 und 680 px.
- Animationen respektieren `prefers-reduced-motion`.

### Demo-Daten

Die interaktive Demo im Abschnitt `#demo` rechnet mit fest hinterlegten Beispieldaten
im Browser. Möchten Sie andere Zahlen zeigen, passen Sie die Arrays in `main.js` an –
die Antworten (Summen, Durchschnitt, Wachstum, Anteile) werden daraus berechnet.

---

## Sprachumschaltung (Deutsch / Englisch)

Oben rechts in der Kopfzeile steht eine Umschaltung **EN / DE**. Sie übersetzt die
gesamte Landingpage inklusive Demo-Antworten, Formular und Metadaten.

- **Standardsprache beim ersten Aufruf:** Englisch.
- **Speicherung:** Die Auswahl liegt in `localStorage` (`excelai.lang`); als
  Rückfallebene wird zusätzlich das Cookie `excelai_lang` gesetzt. Bei jedem weiteren
  Aufruf erscheint die zuletzt gewählte Sprache.
- **Rechtliche Seiten** (`impressum.html`, `datenschutz.html`) bleiben bewusst
  deutschsprachig, da es sich um verbindliche Rechtstexte handelt.

### Übersetzungen bearbeiten

Alle Texte stehen in `assets/js/i18n.js` im Objekt `MESSAGES` – je ein Block für
`de` und `en`. In `index.html` verweist `data-i18n="schlüssel"` auf einen Eintrag,
`data-i18n-html="schlüssel"` erlaubt Auszeichnung (z. B. `<strong>` oder Links).
`data-i18n-aria-label`, `data-i18n-placeholder` und `data-i18n-title` übersetzen
Attribute; dynamische Demo-Texte nutzen `I18N.t()` in `main.js`.

Ein neuer Text braucht also zwei Dinge: einen Eintrag in beiden Sprachblöcken und
das passende `data-i18n`-Attribut am Element.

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

### Schnellveröffentlichung unter Windows

Im Ordner liegt **`Landingpage-veroeffentlichen.bat`**. Ein Doppelklick genügt:

1. sammelt alle Änderungen und fragt nach einer Commit-Nachricht (Enter = automatisch),
2. committet und pusht nach `main`,
3. öffnet auf Wunsch die Live-Seite; die GitHub-Action startet automatisch.

Probelauf ohne Commit und Push:

```bat
Landingpage-veroeffentlichen.bat /test
```

Der Probelauf zeigt die offenen Änderungen und prüft Anmeldung und Verbindung
mit `git push --dry-run`. Voraussetzung ist ein installiertes Git mit
eingerichtetem Zugriff auf das Repository.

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

## Besucherzählung (wie oft wurde die Seite aufgerufen?)

**GitHub selbst liefert keine Besucherzahlen für die Website.** Unter
*Repository → Insights → Traffic* sieht man nur Aufrufe der Repository-Seite
(letzte 14 Tage, aggregiert); GitHub Pages führt keine Access-Logs und liefert
keine IP-Adressen. **Wer** eine Seite aufgerufen hat, ist damit nicht
feststellbar – und ohne Einwilligung auch rechtlich nicht zulässig.
**Wie oft** die Seite aufgerufen wurde, lässt sich dagegen messen.

Dafür ist ein cookieloser Zähler vorbereitet:
[GoatCounter](https://www.goatcounter.com) – kostenlos (spendenfinanziert) oder
selbst gehostet, keine Cookies, keine Nutzerprofile, ~3,5 kB, kein
Consent-Banner nötig.

### Aktivieren

1. Auf <https://www.goatcounter.com/signup> ein Konto anlegen. Der dort gewählte
   „Code" ist Teil der Adresse, z. B. `excelai-hub` →
   `https://excelai-hub.goatcounter.com`.
2. In `assets/js/config.js` eintragen:

   ```js
   goatcounterCode: "excelai-hub"
   ```

3. Veröffentlichen (`Landingpage-veroeffentlichen.bat`).
4. Nach wenigen Sekunden zeigt das GoatCounter-Dashboard: Aufrufe pro Tag,
   eindeutige Besucher (Tages-Hash, ohne Cookies), Herkunft/Referrer, Land,
   Sprache, Browser und Gerätegröße.

Ohne Eintrag bleibt die Zählung aus – es wird **kein** externes Skript geladen.
Lokal (`localhost`, `127.0.0.1`) und beim Öffnen per Doppelklick (`file://`)
zählt nichts mit.

### Datenschutz nachziehen

Die Zählung ist nur solange datenschutzrechtlich unproblematisch, wie sie auch
in der Datenschutzerklärung steht. Aktuell (Stand: Zählung aus) steht in
`datenschutz.html` Abschnitt 2 korrekt, dass keine Analyse-Dienste genutzt
werden. **Sobald `goatcounterCode` gesetzt ist**, dort ergänzen – z. B.:

> Zur Ermittlung der Seitenaufrufe nutzen wir GoatCounter, einen
> datenschutzfreundlichen Analysedienst. GoatCounter setzt keine Cookies, legt
> keine Nutzerprofile an und speichert keine IP-Adressen in personenbezogener
> Form. Erfasst werden Seitenaufrufe, Herkunftsseite, Land, Sprache sowie
> Browser- und Geräteart in aggregierter Form.
> Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an
> einer anonymen Reichweitenmessung). Weitere Informationen:
> <https://www.goatcounter.com/privacy>.

Der Satz „keine Cookies" bleibt richtig, „keine Analyse-Dienste" nicht mehr.
Impressum/Datenschutz im Django-Admin (Tabelle *Rechtstexte*) entsprechend
mitpflegen, sobald `legalApiUrl` gesetzt ist.

---

## Vor dem Livegang prüfen

- [ ] Unternehmensdaten im Django-Admin vollständig ausfüllen
- [ ] Umsatzsteuer-Abschnitt prüfen (ein- bzw. ausblenden)
- [ ] Impressum und Datenschutz im Admin gegenlesen und freigeben
- [ ] `legalApiUrl` in `assets/js/config.js` auf die öffentliche HTTPS-Adresse setzen
- [ ] `contactEmail` in `assets/js/config.js` auf die echte Adresse setzen
- [ ] Preise und Leistungsumfang fachlich freigeben (inkl. Nutzerlimits 3 / 15 / individuell)
- [ ] Seite einmal auf dem Smartphone prüfen (Navigation, Formular, Demo)
- [ ] Beide Sprachen prüfen (EN/DE): Texte, Demo-Antworten, Formular, Seitentitel
- [ ] Sprachwechsel neuladen: gewählte Sprache muss erhalten bleiben
- [ ] Links im Footer und die Sprungmarken testen
- [ ] Besucherzählung entschieden: `goatcounterCode` gesetzt (dann Datenschutz ergänzt) oder bewusst leer

---

## Hinweis zur Trennung von der Anwendung

Dieser Ordner ist **kein Teil** der Django-App. Er wird nicht von Django ausgeliefert
und ist nicht in `STATICFILES_DIRS` eingebunden. Die Django-Anwendung und die
Landingpage können unabhängig voneinander entwickelt, versioniert und veröffentlicht
werden. Einzige Verbindung ist die optionale, schreibgeschützte JSON-API
(`/api/legal/`) für Impressum und Datenschutz.
