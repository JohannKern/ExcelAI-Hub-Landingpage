/* =========================================================
   ExcelAI Hub – Sprachumschaltung (Deutsch / Englisch)
   Vanilla JavaScript, keine Abhängigkeiten.

   Regeln:
   - Beim ersten Aufruf ist Englisch die Standardsprache.
   - Nach einer Umschaltung wird die Auswahl dauerhaft gespeichert
     (localStorage, mit Cookie als Rückfallebene).
   - Übersetzt werden Elemente mit data-i18n / data-i18n-html sowie
     die Attribute aria-label, title, placeholder, alt und value.
   ========================================================= */
(function (global) {
  "use strict";

  var STORAGE_KEY = "excelai.lang";
  var COOKIE_KEY = "excelai_lang";
  var DEFAULT_LANG = "en";
  var SUPPORTED = ["en", "de"];

  /* ---------------------------------------------------------
     Übersetzungen
     --------------------------------------------------------- */
  var MESSAGES = {
    de: {
      "meta.title": "ExcelAI Hub – KI-Lösungen für Excel, Word, PDF und Ihre Unternehmensdaten",
      "meta.description": "ExcelAI Hub macht Excel-Dateien, Word-Dokumente, PDFs und – als spätere Erweiterung – Daten aus Microsoft Access oder anderen Unternehmensanwendungen per KI auswertbar. Individuelle Lösungen als kostengünstiger SaaS-Dienst – ohne eigene KI-Fachkräfte. Kostenlose Testversion.",
      "meta.ogTitle": "ExcelAI Hub – individuelle KI-Lösungen ohne eigene KI-Abteilung",
      "meta.ogDescription": "Fragen Sie Ihre Excel-Dateien, Word-Dokumente und Unternehmensdaten in normaler Sprache. Als flexibler SaaS-Dienst, schrittweise erweiterbar – mit kostenloser Testversion.",
      "meta.ogLocale": "de_DE",
      "jsonld.description": "Individuelle KI-gestützte Lösungen für Excel-Dateien, Word-Dokumente, PDFs und – als spätere Erweiterung – Daten aus Microsoft Access oder anderen Unternehmensanwendungen – als kostengünstiger, flexibel erweiterbarer SaaS-Dienst für kleine und mittlere Unternehmen ohne eigene KI-Fachkräfte.",
      "jsonld.serviceType": "KI-Beratung und KI-Lösungen für Unternehmen",
      "jsonld.audience": "Kleine und mittlere Unternehmen ohne eigene KI-Fachkräfte",
      "jsonld.offerName": "Einstieg (kostenlos)",
      "jsonld.offerDescription": "Kostenlose Testversion mit einem Anwendungsfall und eigenen Daten",

      "a11y.skipLink": "Zum Inhalt springen",

      "lang.label": "Sprache wählen",
      "lang.switchToEn": "Auf Englisch umschalten",
      "lang.switchToDe": "Auf Deutsch umschalten",

      "nav.label": "Hauptnavigation",
      "nav.brandLabel": "ExcelAI Hub – zur Startseite",
      "nav.solutions": "Lösungen",
      "nav.team": "Team",
      "nav.sources": "Datenquellen",
      "nav.demo": "Live-Demo",
      "nav.process": "Ablauf",
      "nav.pricing": "Preise",
      "nav.faq": "FAQ",
      "nav.cta": "Erstgespräch",
      "nav.openMenu": "Menü öffnen",
      "nav.closeMenu": "Menü schließen",

      "hero.eyebrow": "KI-Lösungen als Service",
      "hero.title": "Bringen Sie Ihr Unternehmen mit KI <span class=\"grad\">auf das nächste Level</span><br /> – unkompliziert, individuell und ohne Risiko!",
      "hero.lead": "ExcelAI Hub verbindet Ihre Excel-Dateien, Word-Dokumente und Daten aus anderen Unternehmensanwendungen mit künstlicher Intelligenz. Wir bauen daraus eine Lösung für genau Ihre Aufgabe – als kostenlosen SaaS-Dienst, den wir betreiben und mit Ihnen Schritt für Schritt erweitern. Sie brauchen weder eigene KI-Fachkräfte noch eine hohe Anfangsinvestition.",
      "hero.ctaPrimary": "Kostenlos testen",
      "hero.ctaSecondary": "Live-Demo ausprobieren",
      "hero.fact1": "Kostenlos & unverbindlich",
      "hero.fact2": "Ohne eigene KI-Fachkräfte",
      "hero.fact3": "DSGVO-konform umsetzbar",
      "hero.visualLabel": "Beispiel: Frage an eine Excel-Datei und automatische Antwort",
      "hero.appTitle": "ExcelAI Hub · Analyse",
      "hero.file": "umsatz_2025.xlsx",
      "hero.fileMeta": "12 Monate · 4 Regionen",
      "hero.question": "Wie hat sich unser Umsatz in diesem Jahr entwickelt?",
      "hero.answer": "Der Umsatz stieg von <strong>48.200&nbsp;€</strong> im Januar auf <strong>71.200&nbsp;€</strong> im Dezember – ein Plus von <strong>47,7&nbsp;%</strong>. Jahresgesamt: <strong>668.300&nbsp;€</strong>.",
      "hero.badgeTop": "Antwort in Sekunden",
      "hero.badgeBottom": "Keine Formel nötig",
      "common.answer": "Antwort",

      "trust.label": "Rahmenbedingungen",
      "trust.item1.title": "Ohne eigene KI-Fachkräfte",
      "trust.item1.text": "Wir übernehmen Aufbau, Betrieb und Wartung.",
      "trust.item2.title": "Kostenlos starten",
      "trust.item2.text": "Testversion ohne Investition, monatlich kündbar.",
      "trust.item3.title": "Ihre Daten bleiben Ihre",
      "trust.item3.text": "EU-Hosting mit Auftragsverarbeitung nach DSGVO.",
      "trust.item4.title": "Auf Deutsch",
      "trust.item4.text": "Beratung, Oberfläche und Support.",

      "problem.eyebrow": "Der Alltag im Mittelstand",
      "problem.title": "Die Daten sind da.<br>Es fehlt nur die Antwort.",
      "problem.sub": "In den meisten Unternehmen steckt das Wissen bereits in Tabellen, Angeboten, Protokollen und Berichten – oft in Excel, Word oder einer Fachanwendung. Es herauszuholen kostet Zeit, weil die KI-Kompetenz dafür meist fehlt.",
      "problem.card1.title": "Reporting kostet Stunden",
      "problem.card1.text": "Jeden Monat dieselben Auswertungen, dieselben Formeln, dieselben Copy-and-paste-Schleifen – obwohl die Daten längst vorliegen.",
      "problem.card2.title": "Wissen hängt an Personen",
      "problem.card2.text": "Nur eine Kollegin weiß, welche Tabelle die richtige ist. Fällt sie aus, steht die Auswertung – und niemand findet den Faden wieder.",
      "problem.card3.title": "KI klingt nach Großprojekt",
      "problem.card3.text": "Fachkräfte für KI fehlen, Anbieter sprechen von PoCs und sechsstelligen Budgets. Also bleibt es beim „irgendwann mal“ – obwohl die Daten längst da sind.",

      "solutions.eyebrow": "Lösungen",
      "solutions.title": "Ein Baukasten für Ihre konkreten Aufgaben",
      "solutions.sub": "Sie beschreiben den Anwendungsfall – wir setzen ihn um und erweitern ihn schrittweise. Alle Lösungen entstehen auf derselben erweiterbaren Grundlage: Dateien und Daten aus Excel, Word, E-Mail oder anderen Unternehmensanwendungen werden dort abgeholt, wo sie heute liegen. Kein Standardprodukt von der Stange, aber auch kein Neubau bei jedem Thema.",
      "solutions.card1.title": "Excel-Auswertung per Frage",
      "solutions.card1.text": "„Welche Artikel haben die beste Marge?“ – Antwort direkt aus der Tabelle, inklusive Zahlen und Grafik. Ohne Pivot-Tabelle neu zu bauen.",
      "solutions.card1.tag1": "Umsatz & Kosten",
      "solutions.card1.tag2": "Kennzahlen",
      "solutions.card1.tag3": "Abweichungen",
      "solutions.card2.title": "Word-Dokumente auswerten",
      "solutions.card2.text": "Angebote, Verträge und Protokolle durchsuchen und zusammenfassen. Wichtige Fristen, Beträge und Vereinbarungen finden, statt zu blättern.",
      "solutions.card2.tag1": "Zusammenfassungen",
      "solutions.card2.tag2": "Vertragsprüfung",
      "solutions.card2.tag3": "Recherche",
      "solutions.card3.title": "Berichte automatisch erstellen",
      "solutions.card3.text": "Aus Ihren Daten entsteht der Monatsbericht: Zahlen, Kommentare, Auffälligkeiten. Einmal eingerichtet, läuft er wiederkehrend.",
      "solutions.card3.tag1": "Monatsreport",
      "solutions.card3.tag2": "Vorstandsvorlage",
      "solutions.card3.tag3": "Kennzahlen-Blatt",
      "solutions.card4.title": "Unternehmenswissen bündeln",
      "solutions.card4.text": "Preislisten, Richtlinien, Anleitungen und Erfahrungswissen an einer Stelle – durchsuchbar in normaler Sprache, für alle im Team.",
      "solutions.card4.tag1": "Wissensdatenbank",
      "solutions.card4.tag2": "Onboarding",
      "solutions.card4.tag3": "Support",
      "solutions.card5.title": "Texte & Angebote entwerfen",
      "solutions.card5.text": "Angebotstexte, Ausschreibungen oder Produktbeschreibungen auf Basis Ihrer Vorlagen – im Ton Ihres Unternehmens, nicht im KI-Standardton.",
      "solutions.card5.tag1": "Angebote",
      "solutions.card5.tag2": "E-Mails",
      "solutions.card5.tag3": "Produkttexte",
      "solutions.card6.title": "An Ihre Systeme angebunden",
      "solutions.card6.text": "CSV, Excel, Word, PDF, E-Mail, Freigaben oder Datenbankexport – wir holen die Daten dort ab, wo sie heute liegen. Auch ohne API. Microsoft Access ist als spätere Erweiterung geplant.",
      "solutions.card6.tag1": "Schnittstellen",
      "solutions.card6.tag2": "Importe",
      "solutions.card6.tag3": "Automatisierung",
      "solutions.note": "Ihr Fall ist nicht dabei? Genau dafür ist der Baukasten gedacht – <a href=\"#kontakt\">sprechen Sie uns an</a>.",

      "sources.eyebrow": "Mehr als nur Excel",
      "sources.title": "Ihre Daten – auch dort, wo sie heute liegen",
      "sources.sub": "Unsere Lösung beschränkt sich nicht auf Excel-Dateien. Wir beziehen unterschiedliche Daten- und Dokumentformate ein, erkennen Zusammenhänge und bilden Ihre individuelle Unternehmenslogik in einem durchdachten Gesamtkonzept ab.",
      "sources.card1.title": "Excel",
      "sources.card1.text": "Analyse und Verarbeitung vorhandener Tabellen und Datenstrukturen.",
      "sources.card1.tag1": "Tabellen",
      "sources.card1.tag2": "Kennzahlen",
      "sources.card1.tag3": "Auswertungen",
      "sources.card2.title": "Word",
      "sources.card2.text": "Auswertung von Dokumenten und Erkennung geschäftlicher Zusammenhänge.",
      "sources.card2.tag1": "Verträge",
      "sources.card2.tag2": "Angebote",
      "sources.card2.tag3": "Protokolle",
      "sources.card3.title": "PDF",
      "sources.card3.text": "Extraktion und strukturierte Aufbereitung relevanter Informationen.",
      "sources.card3.tag1": "Rechnungen",
      "sources.card3.tag2": "Berichte",
      "sources.card3.tag3": "Formulare",
      "sources.card4.title": "Microsoft Access",
      "sources.card4.badge": "Geplant",
      "sources.card4.text": "Geplante Analyse bestehender Datenbanken und Überführung der Datenstrukturen in eine moderne Webapplikations-Datenbank.",
      "sources.card4.note": "Geplant als spätere Erweiterung – noch nicht verfügbar.",
      "sources.card4.tag1": "Datenbanken",
      "sources.card4.tag2": "Migration",
      "sources.card4.tag3": "Datenmodell",
      "sources.basis": "<strong>Das Ergebnis: eine zentrale Datenbasis.</strong> Wir organisieren Ihre Informationen professionell auf einem leistungsfähigen PostgreSQL-Datenbankserver – nicht als Sammlung einzelner Dateien, sondern als tragfähige Grundlage für Ihre Auswertungen und Anwendungen.",

      "contrast.eyebrow": "Abgrenzung",
      "contrast.title": "Warum nicht einfach ein Chatbot?",
      "contrast.lead": "Eine einzelne Datei in einen KI-Chatbot hochzuladen und dazu eine Frage zu stellen, kann heute jeder – dafür braucht es keine Plattform.",
      "contrast.item1.title": "Eine Datei im Chatbot",
      "contrast.item1.text": "Eine Frage, eine Antwort – ohne dauerhafte Struktur und ohne Verbindung zu anderen Daten.",
      "contrast.item2.title": "ExcelAI Hub",
      "contrast.item2.text": "Mehrere Dateien, dateiübergreifende Zusammenhänge, strukturierte Unternehmensdatenbasis, Analysebericht, Systemkonzept und ERP-ähnliche Webanwendung.",
      "contrast.conclusion": "<strong>Der Mehrwert liegt in der Ganzheitlichkeit:</strong> darin, mehrere Quellen zusammenzuführen, zu verbinden und daraus etwas Dauerhaftes aufzubauen – nicht in der Analyse einer einzelnen Datei.",

      "webapp.eyebrow": "Aus Daten wird eine Lösung",
      "webapp.title": "Ihre Unternehmenslogik als individuelle Webanwendung",
      "webapp.sub": "Auf Grundlage der Analyse entwickeln wir bei Bedarf eine firmenspezifische Webanwendung, die Ihre Daten und Geschäftsprozesse sinnvoll miteinander verbindet. Dazu gehören beispielsweise:",
      "webapp.item1": "Individuelle Eingabe- und Verwaltungsformulare (CRUD-Funktionen)",
      "webapp.item2": "Zentrale Datenpflege und Datenverwaltung",
      "webapp.item3": "Unternehmensspezifische Auswertungen und Analysen",
      "webapp.item4": "Kontroll- und Überwachungsfunktionen",
      "webapp.item5": "Strukturierte Datenverarbeitung und Prozessoptimierung",
      "webapp.item6": "Eine zentrale Datenbank als Grundlage für eine ERP-ähnliche Unternehmensorganisation",
      "webapp.cta": "Umsetzung besprechen",
      "webapp.ctaSecondary": "Preise ansehen",
      "webapp.statLabel": "Von der Datei zur Anwendung",
      "webapp.statValue": "PostgreSQL",
      "webapp.statNote": "Eine zentrale Datenbank statt getrennter Dateien, Dokumente und Insellösungen – die technische Grundlage für Ihre Webanwendung.",
      "webapp.bar1": "Dateien & Dokumente",
      "webapp.bar2": "Datenstrukturen & Zusammenhänge",
      "webapp.bar3": "Zentrale PostgreSQL-Datenbank",
      "webapp.bar4": "Individuelle Webanwendung",
      "webapp.quote": "„Sie werden während der Zusammenarbeit nicht allein gelassen: Wir betreuen Sie kontinuierlich und stehen Ihnen bei Fragen, Problemen und Erweiterungswünschen zur Verfügung.“",
      "webapp.quoteMeta": "Persönliche Betreuung über den integrierten Support-Messenger",

      "phases.eyebrow": "So funktioniert es inhaltlich",
      "phases.title": "Zwei Phasen von den Dateien zum Unternehmenssystem",
      "phases.sub": "Unabhängig vom Vertriebsprozess läuft die fachliche Arbeit in zwei Phasen: Phase 1 schafft Klarheit über die Daten, Phase 2 baut daraus das System.",
      "phases.phase1.label": "Phase 1",
      "phases.phase1.title": "Umfassende KI-Bestandsanalyse",
      "phases.phase1.text": "Wir analysieren alle vorliegenden Dateien – Excel-Tabellen, Word-Dokumente, PDFs und, soweit vorhanden, Datenbankexporte. Die KI erkennt Datenmodelle, Beziehungen zwischen den Dateien, Abhängigkeiten und Inkonsistenzen.",
      "phases.phase1.result": "<strong>Ergebnis:</strong> ein detaillierter Analysebericht, der zeigt, welche Daten vorhanden sind, wie sie zusammenhängen und wo sie nicht zusammenpassen.",
      "phases.phase2.label": "Phase 2",
      "phases.phase2.title": "Konzept und Aufbau des Unternehmenssystems",
      "phases.phase2.text": "Auf Basis des Berichts entsteht ein konkretes Gesamtkonzept: welche Daten zusammengehören, welche Strukturen nötig sind und welche Anwendung sinnvoll ist. Daraus wird die ERP-ähnliche Webanwendung Schritt für Schritt aufgebaut.",
      "phases.phase2.result": "<strong>Ergebnis:</strong> ein Systemkonzept und – schrittweise – Ihre ERP-ähnliche Webanwendung auf einer zentralen Datenbank.",
      "phases.note": "Diese beiden inhaltlichen Phasen sind <strong>nicht</strong> identisch mit dem vierstufigen Vertriebs- und Zusammenarbeitsprozess (Erstgespräch, Testversion, SaaS-Betrieb, Ausbau). Die Phasen beschreiben die fachliche Arbeit, die vier Schritte den Weg dorthin. <a href=\"#ablauf\">Zum Ablauf</a>",

      "team.eyebrow": "Team & Zugänge",
      "team.title": "Mehrere Mitarbeiter, klare Rechte",
      "team.sub": "Der Einstieg ist nicht auf eine Person beschränkt: Ihr Administrator legt die Konten für das Team selbst an – ohne Einladungsmails oder Wartezeit. Jeder arbeitet mit eigenen Dateien, der Zugang gilt für das gesamte Unternehmen.",
      "team.card1.title": "Konten in Minuten angelegt",
      "team.card1.text": "Der Administrator vergibt Benutzername, E-Mail-Adresse, Startpasswort und Rolle. Das neue Konto ist sofort nutzbar – eine Einladung oder zusätzliche Bestätigungsmail ist nicht nötig.",
      "team.card1.tag1": "Administrator",
      "team.card1.tag2": "Startpasswort",
      "team.card1.tag3": "sofort aktiv",
      "team.card2.title": "Klare Rollen",
      "team.card2.text": "Administratoren verwalten Benutzer und Tarif. Mitglieder nutzen Dashboard, Upload und Auswertungen mit ihren eigenen Dateien – ohne Zugriff auf die Benutzerverwaltung.",
      "team.card2.tag1": "Admin",
      "team.card2.tag2": "Mitglied",
      "team.card2.tag3": "getrennte Dateien",
      "team.card3.title": "Zugänge sicher verwalten",
      "team.card3.text": "Konten lassen sich deaktivieren statt löschen; der letzte aktive Administrator ist geschützt. Vergessene Passwörter werden per E-Mail-Link zurückgesetzt, das Nutzerlimit wird im Portal angezeigt.",
      "team.card3.tag1": "Deaktivieren",
      "team.card3.tag2": "Passwort-Reset",
      "team.card3.tag3": "Nutzerlimit",
      "team.note": "Im Einstieg sind bis zu <strong>3 aktive Nutzer</strong> enthalten, im Paket Wachstum bis zu 15 – individuelle Nutzerzahlen sind möglich. <a href=\"#preise\">Preise ansehen</a>",

      "demo.eyebrow": "Interaktive Demo",
      "demo.title": "Probieren Sie es aus – direkt im Browser",
      "demo.sub": "ExcelAI Hub ist bewusst als Beispielprojekt angelegt und wächst Schritt für Schritt: Anmeldung, Dashboard und Excel-Upload sind umgesetzt, die KI-gestützte Auswertung folgt. Genau dieses Prinzip – aus einer Datei wird eine Antwort – übertragen wir auf Ihre Daten. Unten liegt dafür ein kleiner Beispieldatensatz (12 Monate Umsatz). Alles läuft lokal in Ihrem Browser, es werden keine Daten übertragen.",
      "demo.file": "beispiel_umsatz_2025.xlsx",
      "demo.sample": "Beispieldaten",
      "demo.questionsLabel": "Beispielfragen",
      "demo.q.bestMonth": "Welcher Monat war am stärksten?",
      "demo.q.trend": "Wie hat sich der Umsatz entwickelt?",
      "demo.q.region": "Welche Region trägt am meisten bei?",
      "demo.q.costs": "Wo liegen die größten Kosten?",
      "demo.empty": "Wählen Sie oben eine Frage, um eine Beispielantwort zu sehen.",
      "demo.sideTitle": "Was hier automatisch passiert",
      "demo.step1": "<span>1</span>Tabelle einlesen und Spalten erkennen",
      "demo.step2": "<span>2</span>Frage in eine Auswertung übersetzen",
      "demo.step3": "<span>3</span>Ergebnis berechnen und prüfen",
      "demo.step4": "<span>4</span>Antwort verständlich formulieren",
      "demo.disclaimer": "Diese Demo nutzt fest hinterlegte Beispieldaten und einfache Berechnungen. Sie zeigt das Prinzip – in der Anwendung werden Ihre Excel- und Word-Dateien eingelesen und die Antworten von einem Sprachmodell formuliert.",

      "process.eyebrow": "So funktioniert die Zusammenarbeit",
      "process.title": "In vier Schritten zur ersten Auswertung",
      "process.sub": "Kein Change-Projekt, keine Schulungswochen. Wir starten mit einem konkreten Anwendungsfall und einem Ergebnis, das Sie sofort nutzen können – zunächst kostenlos und ohne Verpflichtung.",
      "process.step1.title": "Erstgespräch (30 Minuten)",
      "process.step1.text": "Wir hören zu: Wo entsteht heute Aufwand, welche Dateien und Systeme liegen vor, was soll am Ende herauskommen? Sie erhalten eine ehrliche Einschätzung, ob KI hier hilft – oder nicht.",
      "process.step1.meta": "Kostenlos · per Video oder Telefon",
      "process.step2.title": "Kostenlose Testversion mit Ihren Daten",
      "process.step2.text": "Ein Anwendungsfall, ein klarer Umfang, kein Preis: Wir richten die Lösung mit Ihren echten Excel- oder Word-Dateien ein und Sie prüfen das Ergebnis im eigenen Alltag.",
      "process.step2.meta": "Kostenlos · typischerweise 1–2 Wochen",
      "process.step3.title": "Freigabe & Betrieb als SaaS",
      "process.step3.text": "Wenn der Nutzen belegt ist, läuft die Lösung als SaaS-Dienst – gehostet in der EU. Updates, Anpassungen und Support sind Teil des Pakets, bezahlt wird monatlich.",
      "process.step3.meta": "Monatlich kündbar",
      "process.step4.title": "Schrittweise erweitern",
      "process.step4.text": "Neue Datei, neue Frage, neue Anwendung: Wir erweitern die bestehende Lösung, statt jedes Mal neu zu beginnen – von weiteren Excel-Tabellen bis zu Daten aus Ihren Fachsystemen.",
      "process.step4.meta": "Jederzeit möglich",

      "why.eyebrow": "Warum ExcelAI Hub",
      "why.title": "Gemacht für Unternehmen ohne eigene KI-Fachkräfte",
      "why.sub": "Große Beratungen verkaufen Strategiepapiere, Tool-Anbieter verkaufen Lizenzen. Wir übernehmen Aufbau und Betrieb der Lösung, die Sie im Alltag tatsächlich entlastet – und erklären sie in verständlicher Sprache.",
      "why.experience": "<strong>35 Jahre IT-Erfahrung.</strong> Seit über 35 Jahren selbstständig in der IT-Beratung – wir verbinden gewachsene Unternehmenspraxis mit den Möglichkeiten des KI-Engineerings.",
      "why.support": "<strong>Persönliche Betreuung.</strong> Ein fester Ansprechpartner und direkter Support über den integrierten Messenger – auch nach dem Start.",
      "why.item1": "<strong>Verständlich statt technisch.</strong> Sie beschreiben Ihr Problem in Ihren Worten – wir übersetzen es in eine Lösung und erklären, was passiert.",
      "why.item2": "<strong>Kostenlos testen, dann entscheiden.</strong> Der Einstieg ist kostenlos: Sie prüfen einen Anwendungsfall mit Ihren eigenen Dateien, bevor Kosten entstehen.",
      "why.item3": "<strong>Klein starten, sicher wachsen.</strong> Erster Nutzen in Wochen, nicht in Quartalen. Erweiterungen erst, wenn der Nutzen belegt ist.",
      "why.item4": "<strong>Erweiterbare Grundlage.</strong> Neue Dateitypen, weitere Anwendungen, zusätzliche Fragen – die Lösung wächst mit Ihren Anforderungen, ohne Neuentwicklung.",
      "why.item5": "<strong>Transparente Kosten.</strong> Feste monatliche Preise, keine versteckten Beratungstage. Sie wissen vorher, was es kostet.",
      "why.item6": "<strong>Ihre Daten, Ihre Kontrolle.</strong> Verarbeitung in der EU. Löschkonzept und Auftragsverarbeitung inklusive.",
      "why.item7": "<strong>Kein Vendor-Lock-in.</strong> Wir dokumentieren Aufbau und Prompts, damit Sie nicht abhängig von einer Blackbox sind.",
      "why.ctaPrimary": "Unverbindlich anfragen",
      "why.ctaSecondary": "Preise ansehen",
      "why.statLabel": "Beispiel: Monatsbericht",
      "why.statValue": "4 Std. <span>→ 5 Min.</span>",
      "why.statNote": "Zeit von der Datensammlung bis zur fertigen Auswertung – abhängig von Datenlage und Umfang.",
      "why.bar1": "Daten zusammenstellen",
      "why.bar2": "Formeln & Pivot",
      "why.bar3": "Bericht schreiben",
      "why.bar4": "Mit ExcelAI Hub",
      "why.quote": "„Wir wollten KI nutzen, aber nicht erst eine Abteilung dafür aufbauen. Nach zwei Wochen Testversion lief die Auswertung von allein.“",
      "why.quoteMeta": "Typische Rückmeldung aus einer Testversion",

      "pricing.eyebrow": "Preise",
      "pricing.title": "Kostenlos starten, danach kalkulierbar",
      "pricing.sub": "Der Einstieg kostet nichts: Sie testen einen Anwendungsfall mit Ihren Daten und entscheiden erst danach. Alle Pakete enthalten Einrichtung, Betrieb, Support und die Benutzerverwaltung.",
      "pricing.card1.title": "Einstieg (kostenlos)",
      "pricing.card1.price": "0,00&nbsp;€ <small>/ Monat</small>",
      "pricing.card1.desc": "Kostenlose Testversion mit einem Anwendungsfall – ideal für den ersten Schritt.",
      "pricing.card1.feature1": "1 Anwendungsfall",
      "pricing.card1.feature2": "bis 3 Nutzer inkl. Benutzerverwaltung",
      "pricing.card1.feature3": "1 Datenquelle (z. B. Excel)",
      "pricing.card1.feature4": "E-Mail-Support",
      "pricing.card1.feature5": "Jederzeit beenden",
      "pricing.card1.cta": "Kostenlos testen",
      "pricing.card2.badge": "Am häufigsten gewählt",
      "pricing.card2.title": "Wachstum",
      "pricing.card2.price": "<span>ab</span> 349&nbsp;€ <small>/ Monat</small>",
      "pricing.card2.desc": "Mehrere Aufgaben und Datenquellen, abgestimmt auf Ihr Team.",
      "pricing.card2.feature1": "bis 5 Anwendungsfälle",
      "pricing.card2.feature2": "bis 15 Nutzer inkl. Rollen",
      "pricing.card2.feature3": "Excel, Word & weitere Quellen",
      "pricing.card2.feature4": "Monatliches Review & Prioritätssupport",
      "pricing.card2.feature5": "Berichte automatisiert",
      "pricing.card2.cta": "Anfragen",
      "pricing.card3.title": "Individuell",
      "pricing.card3.price": "<span>auf</span> Anfrage",
      "pricing.card3.desc": "Für mehrere Standorte, eigene Systeme oder besondere Anforderungen.",
      "pricing.card3.feature1": "Unbegrenzte Anwendungsfälle",
      "pricing.card3.feature2": "Eigene Schnittstellen",
      "pricing.card3.feature3": "Lokale Datensicherung möglich",
      "pricing.card3.feature4": "Service-Level-Vereinbarung",
      "pricing.card3.feature5": "Persönlicher Ansprechpartner",
      "pricing.card3.feature6": "Nutzerzahl individuell",
      "pricing.card3.cta": "Anfragen",
      "pricing.note": "Der Einstieg ist kostenlos und unverbindlich. Für die weiteren Pakete gelten unverbindliche Richtwerte (netto, zzgl. USt.); der endgültige Preis richtet sich nach Umfang, Datenquellen und Betriebsmodell – Sie erhalten vor Beginn ein schriftliches Angebot.",

      "terms.eyebrow": "Begriffe",
      "terms.title": "Nutzer, Client und Anwendungsfall – kurz erklärt",
      "terms.user.title": "Nutzer",
      "terms.user.text": "Eine Person mit eigenem Login innerhalb eines Unternehmens-Accounts. „Bis zu 3 Nutzer“ bedeutet: bis zu drei Personen können die Lösung nutzen.",
      "terms.client.title": "Client / Unternehmen",
      "terms.client.text": "Der Account selbst – also die Registrierung. Ein Unternehmen hat genau einen Account – und darin mehrere Nutzer.",
      "terms.usecase.title": "Anwendungsfall",
      "terms.usecase.text": "Eine konkrete fachliche Aufgabe mit Ergebnis, zum Beispiel „Excel-Bestandsanalyse mit Bericht“. Pakete werden in Anwendungsfällen gezählt.",
      "terms.phase.title": "Phasen",
      "terms.phase.text": "Phasen sind keine Anwendungsfälle, sondern Prozessschritte: erst die Bestandsanalyse, dann Konzept und Aufbau.",

      "faq.eyebrow": "Häufige Fragen",
      "faq.title": "Was Unternehmen uns zuerst fragen",
      "faq.q1.title": "Brauchen wir eigene KI-Experten oder eine IT-Abteilung?",
      "faq.q1.text": "Nein. Wir übernehmen Einrichtung, Betrieb und Wartung. Sie benötigen lediglich eine Ansprechperson, die den fachlichen Prozess kennt und Ergebnisse freigibt. Technisches Wissen ist nicht erforderlich.",
      "faq.q2.title": "Ist ExcelAI Hub ein fertiges Produkt oder ein Baukasten?",
      "faq.q2.text": "ExcelAI Hub ist zunächst ein Beispielprojekt, das Schritt für Schritt wächst: von der Anmeldung über den Datei-Upload bis zur KI-gestützten Auswertung. Es zeigt die Möglichkeiten und den praktischen Nutzen solcher Lösungen. Darauf aufbauend dient es als flexible, erweiterbare Grundlage – wir binden Ihre Dateien aus Excel, Word und anderen Unternehmensanwendungen ein und lösen damit Ihre individuellen betrieblichen Aufgaben.",
      "faq.q3.title": "Wo werden unsere Daten verarbeitet?",
      "faq.q3.text": "Die Verarbeitung erfolgt in der EU, auf Basis eines Auftragsverarbeitungsvertrags nach DSGVO. Ihre Daten können Sie jederzeit strukturiert in Ihrem lokalen Netzwerk sichern; auf Wunsch löschen wir Ihre Firmendaten vollständig und unwiderruflich. Wir arbeiten vollständig DSGVO-konform, damit die Sicherheit Ihrer Daten gewährleistet ist. Vorab erhalten Sie ein kurzes Konzept inklusive Löschfristen.",
      "faq.q4.title": "Was kostet ein realistischer Einstieg?",
      "faq.q4.text": "Der Einstieg ist kostenlos: Sie starten mit einer Testversion für einen Anwendungsfall – mit Ihren eigenen Daten und ohne Investition. Erst wenn der Nutzen überzeugt, wechseln Sie in ein monatliches Paket. Sie erhalten vorab ein festes Angebot – ohne Überraschungen.",
      "faq.q5.title": "Wie lange dauert es bis zum ersten Ergebnis?",
      "faq.q5.text": "Für klar abgegrenzte Aufgaben wie eine wiederkehrende Excel-Auswertung meist ein bis zwei Wochen. Komplexere Anbindungen an bestehende Systeme brauchen länger – das klären wir im Erstgespräch ehrlich.",
      "faq.q6.title": "Was passiert, wenn die KI falsch antwortet?",
      "faq.q6.text": "Ergebnisse werden nachvollziehbar dargestellt: mit Quelle, Berechnung und Zahlen. Kritische Ausgaben werden nicht automatisch versendet, sondern zur Prüfung freigegeben. Sie entscheiden, wo die KI unterstützt und wo der Mensch entscheidet.",
      "faq.q7.title": "Können wir später erweitern oder wieder aufhören?",
      "faq.q7.text": "Beides ist jederzeit möglich. Erweiterungen bauen auf der bestehenden Lösung auf – weitere Dateitypen, zusätzliche Datenquellen oder neue Fragen. Die monatlichen Pakete sind kündbar; Ihre Daten und Konfigurationen erhalten Sie auf Wunsch als Export.",
      "faq.q8.title": "Wie viele Nutzer können wir anlegen?",
      "faq.q8.text": "Im kostenlosen Einstieg sind bis zu 3 aktive Nutzer enthalten, im Paket Wachstum bis zu 15; individuelle Nutzerzahlen sind möglich. Die Konten legen Sie als Administrator selbst an – das aktuelle Limit (z. B. „3 von 3 belegt“) wird direkt in der Benutzerverwaltung angezeigt.",
      "faq.q9.title": "Wie kommen neue Mitarbeiter in die Anwendung?",
      "faq.q9.text": "Ein Administrator legt das Konto mit Benutzername, E-Mail-Adresse, Startpasswort und Rolle an. Es ist sofort nutzbar; eine Einladungs- oder Bestätigungsmail ist nicht erforderlich. Die Anmeldung erfolgt über den Benutzernamen, das Passwort kann jederzeit geändert oder per E-Mail-Link zurückgesetzt werden.",
      "faq.q10.title": "Was passiert, wenn ein Mitarbeiter das Unternehmen verlässt?",
      "faq.q10.text": "Sie deaktivieren das Konto – der Zugang ist sofort gesperrt und der Nutzerplatz wird wieder frei, die Daten bleiben erhalten. Auf Wunsch löschen Sie das Konto samt zugehöriger Dateien endgültig. Der letzte aktive Administrator ist dabei geschützt, damit das Unternehmen immer verwaltbar bleibt.",

      "contact.eyebrow": "Nächster Schritt",
      "contact.title": "Reden wir 30 Minuten über Ihren Fall",
      "contact.sub": "Erzählen Sie uns, welche Aufgabe heute Zeit kostet. Sie erhalten eine ehrliche Einschätzung, einen groben Lösungsweg und eine Idee für Ihre kostenlose Testversion – ohne Verkaufsdruck und ohne technisches Vorwissen.",
      "contact.fact1": "Antwort innerhalb von 24 Stunden an Werktagen",
      "contact.fact2": "Kostenlose Testversion statt Vorabinvestition",
      "contact.fact3": "Auch wenn KI nicht die richtige Lösung ist, sagen wir das",
      "contact.fact4": "Direkter Support über den integrierten Support-Messenger",
      "contact.fact5": "35 Jahre Erfahrung als selbstständiger IT-Berater",
      "contact.name": "Name",
      "contact.company": "Unternehmen",
      "contact.email": "E-Mail",
      "contact.topic": "Worum geht es?",
      "contact.topicPlaceholder": "Bitte passende Lösung auswählen",
      "contact.topic1": "Kostenlose Testversion / erst einmal ausprobieren",
      "contact.topic2": "Excel-Auswertung per Frage",
      "contact.topic3": "Word-Dokumente auswerten",
      "contact.topic9": "PDF-Dokumente auswerten",
      "contact.topic10": "Microsoft-Access-Datenbank übernehmen (geplant)",
      "contact.topic4": "Berichte automatisch erstellen",
      "contact.topic5": "Unternehmenswissen bündeln",
      "contact.topic6": "Texte und Angebote entwerfen",
      "contact.topic7": "An bestehende Systeme anbinden",
      "contact.topic8": "Sonstiges / keine passende Auswahl dabei",
      "contact.detailsLabel": "Ergänzende Informationen <span class=\"label-optional\">(optional)</span>",
      "contact.detailsPlaceholder": "z. B. monatlicher Umsatzreport aus drei Excel-Dateien, gewünschter Zeitrahmen, besondere Wünsche",
      "contact.consent": "Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung der Anfrage verwendet werden. Details in der <a href=\"datenschutz.html\">Datenschutzerklärung</a>.",
      "contact.submit": "Anfrage vorbereiten",
      "contact.note": "Beim Absenden öffnet sich Ihr E-Mail-Programm mit der fertigen Nachricht. Es werden keine Daten an einen Server gesendet.",
      "contact.error": "Bitte prüfen Sie die markierten Felder und die Einwilligung.",
      "contact.success": "Ihr E-Mail-Programm wird geöffnet. Falls nicht, schreiben Sie direkt an {email}.",
      "contact.mailSubject": "Anfrage über ExcelAI Hub",
      "contact.mailName": "Name",
      "contact.mailCompany": "Unternehmen",
      "contact.mailEmail": "E-Mail",
      "contact.mailTopic": "Anliegen",
      "contact.mailNotes": "Ergänzende Informationen",
      "contact.mailFooter": "— gesendet über die ExcelAI Hub Landingpage",

      "footer.brandLabel": "ExcelAI Hub – zur Startseite",
      "footer.brandText": "KI-gestützte Lösungen für kleine und mittlere Unternehmen – als flexibler SaaS-Dienst, ohne eigene KI-Fachkräfte, kostenlos testbar und schrittweise erweiterbar.",
      "footer.offering": "Angebot",
      "footer.contact": "Kontakt",
      "footer.legal": "Rechtliches",
      "footer.solutions": "Lösungen",
      "footer.sources": "Datenquellen",
      "footer.webapp": "Webanwendung",
      "footer.team": "Team",
      "footer.demo": "Live-Demo",
      "footer.pricing": "Preise",
      "footer.faq": "FAQ",
      "footer.intro": "Erstgespräch",
      "footer.email": "E-Mail schreiben",
      "footer.imprint": "Impressum",
      "footer.privacy": "Datenschutz",
      "footer.hosting": "Statische Seite · gehostet auf GitHub Pages",

      "month.jan": "Jan",
      "month.feb": "Feb",
      "month.mar": "Mär",
      "month.apr": "Apr",
      "month.may": "Mai",
      "month.jun": "Jun",
      "month.jul": "Jul",
      "month.aug": "Aug",
      "month.sep": "Sep",
      "month.oct": "Okt",
      "month.nov": "Nov",
      "month.dec": "Dez",

      "region.north": "Nord",
      "region.south": "Süd",
      "region.west": "West",
      "region.east": "Ost",

      "cost.personnel": "Personal",
      "cost.materials": "Material",
      "cost.rent": "Miete",
      "cost.marketing": "Marketing",
      "cost.other": "Sonstiges",

      "answer.bestMonth": "Der stärkste Monat war <strong>{month}</strong> mit <strong>{value}</strong> Umsatz – {delta} über dem Monatsdurchschnitt.",
      "answer.bestMonth.kpi1": "Bester Monat",
      "answer.bestMonth.kpi2": "Durchschnitt",
      "answer.bestMonth.kpi3": "Schwächster Monat",
      "answer.trend": "Der Umsatz stieg von <strong>{first}</strong> im Januar auf <strong>{last}</strong> im Dezember: <strong>+{growth}</strong>. Das zweite Halbjahr liegt {halfGrowth} über dem ersten.",
      "answer.trend.kpi1": "Jahresumsatz",
      "answer.trend.kpi2": "Wachstum Jan–Dez",
      "answer.trend.kpi3": "2. Halbjahr",
      "answer.region": "<strong>{top}</strong> trägt mit <strong>{value}</strong> den größten Anteil ({share}), gefolgt von {second} ({secondShare}).",
      "answer.region.kpi1": "Stärkste Region",
      "answer.region.kpi2": "Anteil",
      "answer.region.kpi3": "Regionen",
      "answer.costs": "Der größte Kostenblock ist <strong>{top}</strong> mit <strong>{value}</strong> ({share}). Zusammen mit {second} sind es {combined} der Gesamtkosten von {total}.",
      "answer.costs.kpi1": "Gesamtkosten",
      "answer.costs.kpi2": "Größter Block",
      "answer.costs.kpi3": "Umsatzrendite",
      "answer.table.type": "Kostenart",
      "answer.table.amount": "Betrag",
      "answer.table.share": "Anteil",
      "answer.table.total": "Gesamt"
    },

    en: {
      "meta.title": "ExcelAI Hub – AI solutions for Excel, Word, PDF and your company data",
      "meta.description": "ExcelAI Hub makes Excel files, Word documents, PDFs and – as a later extension – data from Microsoft Access or other business applications usable with AI. Tailored solutions as a low-cost SaaS service – no in-house AI specialists required. Free trial.",
      "meta.ogTitle": "ExcelAI Hub – tailored AI solutions without an in-house AI department",
      "meta.ogDescription": "Ask your Excel files, Word documents and company data questions in plain language. A flexible SaaS service you can extend step by step – with a free trial.",
      "meta.ogLocale": "en_GB",
      "jsonld.description": "Tailored AI-powered solutions for Excel files, Word documents, PDFs and – as a later extension – data from Microsoft Access or other business applications – as a low-cost, flexibly extensible SaaS service for small and medium-sized companies without in-house AI specialists.",
      "jsonld.serviceType": "AI consulting and AI solutions for businesses",
      "jsonld.audience": "Small and medium-sized companies without in-house AI specialists",
      "jsonld.offerName": "Starter (free)",
      "jsonld.offerDescription": "Free trial with one use case and your own data",

      "a11y.skipLink": "Skip to content",

      "lang.label": "Choose language",
      "lang.switchToEn": "Switch to English",
      "lang.switchToDe": "Switch to German",

      "nav.label": "Main navigation",
      "nav.brandLabel": "ExcelAI Hub – go to homepage",
      "nav.solutions": "Solutions",
      "nav.team": "Team",
      "nav.sources": "Data sources",
      "nav.demo": "Live demo",
      "nav.process": "Process",
      "nav.pricing": "Pricing",
      "nav.faq": "FAQ",
      "nav.cta": "Intro call",
      "nav.openMenu": "Open menu",
      "nav.closeMenu": "Close menu",

      "hero.eyebrow": "AI solutions as a service",
      "hero.title": "Take your company <span class=\"grad\">to the next level</span> with AI<br /> – straightforward, tailored and without risk!",
      "hero.lead": "ExcelAI Hub connects your Excel files, Word documents and data from other business applications with artificial intelligence. We turn that into a solution built for your exact task – as a free SaaS service that we run and extend with you step by step. You need neither in-house AI specialists nor a large upfront investment.",
      "hero.ctaPrimary": "Try it free",
      "hero.ctaSecondary": "Try the live demo",
      "hero.fact1": "Free & no obligation",
      "hero.fact2": "No in-house AI specialists",
      "hero.fact3": "Can be implemented GDPR-compliant",
      "hero.visualLabel": "Example: a question about an Excel file and an automatic answer",
      "hero.appTitle": "ExcelAI Hub · Analysis",
      "hero.file": "revenue_2025.xlsx",
      "hero.fileMeta": "12 months · 4 regions",
      "hero.question": "How has our revenue developed this year?",
      "hero.answer": "Revenue rose from <strong>€48,200</strong> in January to <strong>€71,200</strong> in December – an increase of <strong>47.7%</strong>. Annual total: <strong>€668,300</strong>.",
      "hero.badgeTop": "Answer in seconds",
      "hero.badgeBottom": "No formulas needed",
      "common.answer": "Answer",

      "trust.label": "Key conditions",
      "trust.item1.title": "No in-house AI specialists",
      "trust.item1.text": "We handle setup, operation and maintenance.",
      "trust.item2.title": "Start for free",
      "trust.item2.text": "Trial with no investment, cancel monthly.",
      "trust.item3.title": "Your data stays yours",
      "trust.item3.text": "EU hosting with a data processing agreement under the GDPR.",
      "trust.item4.title": "In English and German",
      "trust.item4.text": "Consulting, interface and support.",

      "problem.eyebrow": "Everyday reality in SMEs",
      "problem.title": "The data is there.<br>Only the answer is missing.",
      "problem.sub": "In most companies the knowledge is already there – in spreadsheets, quotes, minutes and reports, often in Excel, Word or a line-of-business application. Getting it out costs time, because the AI expertise to do so is usually missing.",
      "problem.card1.title": "Reporting takes hours",
      "problem.card1.text": "Every month the same reports, the same formulas, the same copy-and-paste loops – even though the data has been there all along.",
      "problem.card2.title": "Knowledge depends on people",
      "problem.card2.text": "Only one colleague knows which spreadsheet is the right one. If she is out, the report stops – and nobody can pick up the thread.",
      "problem.card3.title": "AI sounds like a big project",
      "problem.card3.text": "AI specialists are missing, vendors talk about PoCs and six-figure budgets. So it stays at “someday” – even though the data has long been available.",

      "solutions.eyebrow": "Solutions",
      "solutions.title": "A toolkit for your real-world tasks",
      "solutions.sub": "You describe the use case – we build it and extend it step by step. Every solution is built on the same extensible foundation: files and data from Excel, Word, email or other business applications are picked up where they live today. Not an off-the-shelf product, but no rebuild for every topic either.",
      "solutions.card1.title": "Excel analysis by question",
      "solutions.card1.text": "“Which products have the best margin?” – the answer comes straight from the spreadsheet, including figures and a chart. Without rebuilding a pivot table.",
      "solutions.card1.tag1": "Revenue & costs",
      "solutions.card1.tag2": "KPIs",
      "solutions.card1.tag3": "Variances",
      "solutions.card2.title": "Analyse Word documents",
      "solutions.card2.text": "Search and summarise quotes, contracts and minutes. Find key deadlines, amounts and agreements instead of scrolling through pages.",
      "solutions.card2.tag1": "Summaries",
      "solutions.card2.tag2": "Contract review",
      "solutions.card2.tag3": "Research",
      "solutions.card3.title": "Generate reports automatically",
      "solutions.card3.text": "Your monthly report is generated from your data: figures, commentary, anomalies. Set up once, it runs on a recurring basis.",
      "solutions.card3.tag1": "Monthly report",
      "solutions.card3.tag2": "Board template",
      "solutions.card3.tag3": "KPI sheet",
      "solutions.card4.title": "Consolidate company knowledge",
      "solutions.card4.text": "Price lists, policies, guides and hands-on knowledge in one place – searchable in plain language, for everyone on the team.",
      "solutions.card4.tag1": "Knowledge base",
      "solutions.card4.tag2": "Onboarding",
      "solutions.card4.tag3": "Support",
      "solutions.card5.title": "Draft texts & proposals",
      "solutions.card5.text": "Proposal texts, tender documents or product descriptions based on your templates – in your company's tone, not the generic AI tone.",
      "solutions.card5.tag1": "Proposals",
      "solutions.card5.tag2": "Emails",
      "solutions.card5.tag3": "Product copy",
      "solutions.card6.title": "Connected to your systems",
      "solutions.card6.text": "CSV, Excel, Word, PDF, email, shared drives or database exports – we pick up the data where it lives today. Even without an API. Microsoft Access is planned as a later extension.",
      "solutions.card6.tag1": "Integrations",
      "solutions.card6.tag2": "Imports",
      "solutions.card6.tag3": "Automation",
      "solutions.note": "Your case is not listed? That is exactly what the toolkit is for – <a href=\"#kontakt\">get in touch</a>.",

      "sources.eyebrow": "More than just Excel",
      "sources.title": "Your data – wherever it lives today",
      "sources.sub": "Our solution is not limited to Excel files. We include a range of data and document formats, identify relationships and map your individual business logic in a well-thought-out overall concept.",
      "sources.card1.title": "Excel",
      "sources.card1.text": "Analysis and processing of existing spreadsheets and data structures.",
      "sources.card1.tag1": "Spreadsheets",
      "sources.card1.tag2": "KPIs",
      "sources.card1.tag3": "Analyses",
      "sources.card2.title": "Word",
      "sources.card2.text": "Analysis of documents and identification of business relationships.",
      "sources.card2.tag1": "Contracts",
      "sources.card2.tag2": "Proposals",
      "sources.card2.tag3": "Minutes",
      "sources.card3.title": "PDF",
      "sources.card3.text": "Extraction and structured preparation of relevant information.",
      "sources.card3.tag1": "Invoices",
      "sources.card3.tag2": "Reports",
      "sources.card3.tag3": "Forms",
      "sources.card4.title": "Microsoft Access",
      "sources.card4.badge": "Coming soon",
      "sources.card4.text": "Planned analysis of existing databases and migration of their data structures into a modern web application database.",
      "sources.card4.note": "Planned as a later extension – not yet available.",
      "sources.card4.tag1": "Databases",
      "sources.card4.tag2": "Migration",
      "sources.card4.tag3": "Data model",
      "sources.basis": "<strong>The result: one central data foundation.</strong> We organise your information professionally on a powerful PostgreSQL database server – not as a collection of individual files, but as a reliable foundation for your analyses and applications.",

      "contrast.eyebrow": "Positioning",
      "contrast.title": "Why not just a chatbot?",
      "contrast.lead": "Uploading a single file to an AI chatbot and asking a question is something anyone can do today – you do not need a platform for that.",
      "contrast.item1.title": "One file in a chatbot",
      "contrast.item1.text": "One question, one answer – with no lasting structure and no connection to other data.",
      "contrast.item2.title": "ExcelAI Hub",
      "contrast.item2.text": "Multiple files, cross-file relationships, a structured company data foundation, an analysis report, a system concept and an ERP-like web application.",
      "contrast.conclusion": "<strong>The value lies in the whole:</strong> in bringing several sources together, connecting them and building something lasting on top – not in analysing a single file.",

      "webapp.eyebrow": "From data to a solution",
      "webapp.title": "Your business logic as a tailored web application",
      "webapp.sub": "Based on the analysis, we develop a company-specific web application where needed that connects your data and business processes in a meaningful way. This includes, for example:",
      "webapp.item1": "Individual input and management forms (CRUD functions)",
      "webapp.item2": "Central data maintenance and data management",
      "webapp.item3": "Company-specific reports and analyses",
      "webapp.item4": "Control and monitoring functions",
      "webapp.item5": "Structured data processing and process optimisation",
      "webapp.item6": "A central database as the basis for ERP-like company organisation",
      "webapp.cta": "Discuss implementation",
      "webapp.ctaSecondary": "See pricing",
      "webapp.statLabel": "From file to application",
      "webapp.statValue": "PostgreSQL",
      "webapp.statNote": "One central database instead of separate files, documents and isolated solutions – the technical foundation for your web application.",
      "webapp.bar1": "Files & documents",
      "webapp.bar2": "Data structures & relationships",
      "webapp.bar3": "Central PostgreSQL database",
      "webapp.bar4": "Tailored web application",
      "webapp.quote": "“You are not left on your own during the collaboration: we support you continuously and are there for questions, problems and extension requests.”",
      "webapp.quoteMeta": "Personal support via the integrated support messenger",

      "phases.eyebrow": "How it works in substance",
      "phases.title": "Two phases from files to a company system",
      "phases.sub": "Independent of the sales process, the actual work runs in two phases: Phase 1 creates clarity about the data, Phase 2 builds the system from it.",
      "phases.phase1.label": "Phase 1",
      "phases.phase1.title": "Comprehensive AI status analysis",
      "phases.phase1.text": "We analyse every file available – Excel spreadsheets, Word documents, PDFs and, where present, database exports. The AI detects data models, relationships between files, dependencies and inconsistencies.",
      "phases.phase1.result": "<strong>Result:</strong> a detailed analysis report showing what data exists, how it connects and where it does not fit together.",
      "phases.phase2.label": "Phase 2",
      "phases.phase2.title": "Concept and build of the company system",
      "phases.phase2.text": "Based on the report, a concrete overall concept takes shape: which data belongs together, which structures are needed and which application makes sense. From this, the ERP-like web application is built step by step.",
      "phases.phase2.result": "<strong>Result:</strong> a system concept and – step by step – your ERP-like web application on a central database.",
      "phases.note": "These two content phases are <strong>not</strong> the same as the four-step sales and collaboration process (intro call, trial, SaaS operation, expansion). The phases describe the professional work; the four steps describe the way there. <a href=\"#ablauf\">See the process</a>",

      "team.eyebrow": "Team & access",
      "team.title": "Several employees, clear permissions",
      "team.sub": "Getting started is not limited to one person: your administrator creates the team accounts directly – no invitation emails, no waiting. Everyone works with their own files, while the subscription covers the whole company.",
      "team.card1.title": "Accounts created in minutes",
      "team.card1.text": "The administrator sets the username, email address, initial password and role. The new account is ready immediately – no invitation or extra confirmation email required.",
      "team.card1.tag1": "Administrator",
      "team.card1.tag2": "Initial password",
      "team.card1.tag3": "ready immediately",
      "team.card2.title": "Clear roles",
      "team.card2.text": "Administrators manage users and the plan. Members use the dashboard, uploads and analyses with their own files – without access to user management.",
      "team.card2.tag1": "Admin",
      "team.card2.tag2": "Member",
      "team.card2.tag3": "separate files",
      "team.card3.title": "Manage access securely",
      "team.card3.text": "Accounts can be deactivated instead of deleted, and the last active administrator is protected. Forgotten passwords are reset via email link, and the user limit is shown in the portal.",
      "team.card3.tag1": "Deactivate",
      "team.card3.tag2": "Password reset",
      "team.card3.tag3": "User limit",
      "team.note": "The Starter plan includes up to <strong>3 active users</strong>, Growth up to 15 – individual user counts are possible. <a href=\"#preise\">See pricing</a>",

      "demo.eyebrow": "Interactive demo",
      "demo.title": "Try it out – right in your browser",
      "demo.sub": "ExcelAI Hub is deliberately built as a sample project and grows step by step: sign-up, dashboard and Excel upload are in place, AI-assisted analysis will follow. We apply exactly this principle – a file becomes an answer – to your data. Below is a small sample dataset (12 months of revenue). Everything runs locally in your browser; no data is transmitted.",
      "demo.file": "sample_revenue_2025.xlsx",
      "demo.sample": "Sample data",
      "demo.questionsLabel": "Sample questions",
      "demo.q.bestMonth": "Which month was the strongest?",
      "demo.q.trend": "How has revenue developed?",
      "demo.q.region": "Which region contributes the most?",
      "demo.q.costs": "Where are the biggest costs?",
      "demo.empty": "Select a question above to see a sample answer.",
      "demo.sideTitle": "What happens here automatically",
      "demo.step1": "<span>1</span>Read the spreadsheet and detect columns",
      "demo.step2": "<span>2</span>Translate the question into an analysis",
      "demo.step3": "<span>3</span>Calculate and verify the result",
      "demo.step4": "<span>4</span>Phrase the answer in plain language",
      "demo.disclaimer": "This demo uses hard-coded sample data and simple calculations. It shows the principle – in the application your Excel and Word files are read in and the answers are written by a language model.",

      "process.eyebrow": "How collaboration works",
      "process.title": "Four steps to your first analysis",
      "process.sub": "No change programme, no weeks of training. We start with one concrete use case and a result you can use straight away – initially free and without obligation.",
      "process.step1.title": "Intro call (30 minutes)",
      "process.step1.text": "We listen: where is effort created today, which files and systems exist, what should the outcome be? You get an honest assessment of whether AI helps here – or not.",
      "process.step1.meta": "Free · by video or phone",
      "process.step2.title": "Free trial with your data",
      "process.step2.text": "One use case, a clear scope, no price: we set up the solution with your real Excel or Word files and you test the result in your daily work.",
      "process.step2.meta": "Free · typically 1–2 weeks",
      "process.step3.title": "Approval & SaaS operation",
      "process.step3.text": "Once the benefit is proven, the solution runs as a SaaS service – hosted in the EU. Updates, adjustments and support are part of the package, billed monthly.",
      "process.step3.meta": "Cancel monthly",
      "process.step4.title": "Extend step by step",
      "process.step4.text": "New file, new question, new application: we extend the existing solution instead of starting over each time – from additional Excel sheets to data from your line-of-business systems.",
      "process.step4.meta": "Possible at any time",

      "why.eyebrow": "Why ExcelAI Hub",
      "why.title": "Built for companies without in-house AI specialists",
      "why.sub": "Large consultancies sell strategy papers, tool vendors sell licences. We take on building and running the solution that actually relieves your daily work – and explain it in plain language.",
      "why.experience": "<strong>35 years of IT experience.</strong> Self-employed in IT consulting for over 35 years – we combine proven business practice with the possibilities of AI engineering.",
      "why.support": "<strong>Personal support.</strong> A dedicated contact person and direct support via the integrated messenger – also after go-live.",
      "why.item1": "<strong>Plain language, not tech speak.</strong> You describe your problem in your own words – we translate it into a solution and explain what happens.",
      "why.item2": "<strong>Try it free, then decide.</strong> Getting started is free: you test one use case with your own files before any costs arise.",
      "why.item3": "<strong>Start small, grow safely.</strong> First value in weeks, not quarters. Extensions only once the benefit is proven.",
      "why.item4": "<strong>An extensible foundation.</strong> New file types, more applications, additional questions – the solution grows with your requirements, without rebuilding.",
      "why.item5": "<strong>Transparent costs.</strong> Fixed monthly prices, no hidden consulting days. You know the cost in advance.",
      "why.item6": "<strong>Your data, your control.</strong> Processing in the EU. Deletion concept and data processing agreement included.",
      "why.item7": "<strong>No vendor lock-in.</strong> We document the setup and prompts so you are not dependent on a black box.",
      "why.ctaPrimary": "Get in touch",
      "why.ctaSecondary": "See pricing",
      "why.statLabel": "Example: monthly report",
      "why.statValue": "4 hrs <span>→ 5 min</span>",
      "why.statNote": "Time from collecting the data to the finished report – depending on the data situation and scope.",
      "why.bar1": "Compile data",
      "why.bar2": "Formulas & pivot",
      "why.bar3": "Write report",
      "why.bar4": "With ExcelAI Hub",
      "why.quote": "“We wanted to use AI, but not build a department for it first. After two weeks of the trial, the analysis ran on its own.”",
      "why.quoteMeta": "Typical feedback from a trial",

      "pricing.eyebrow": "Pricing",
      "pricing.title": "Start free, then predictable",
      "pricing.sub": "Getting started costs nothing: you test one use case with your data and decide afterwards. All packages include setup, operation, support and user management.",
      "pricing.card1.title": "Starter (free)",
      "pricing.card1.price": "€0.00 <small>/ month</small>",
      "pricing.card1.desc": "Free trial with one use case – ideal for the first step.",
      "pricing.card1.feature1": "1 use case",
      "pricing.card1.feature2": "up to 3 users incl. user management",
      "pricing.card1.feature3": "1 data source (e.g. Excel)",
      "pricing.card1.feature4": "Email support",
      "pricing.card1.feature5": "Cancel at any time",
      "pricing.card1.cta": "Try it free",
      "pricing.card2.badge": "Most popular",
      "pricing.card2.title": "Growth",
      "pricing.card2.price": "<span>from</span> €349 <small>/ month</small>",
      "pricing.card2.desc": "Multiple tasks and data sources, tailored to your team.",
      "pricing.card2.feature1": "up to 5 use cases",
      "pricing.card2.feature2": "up to 15 users incl. roles",
      "pricing.card2.feature3": "Excel, Word & more sources",
      "pricing.card2.feature4": "Monthly review & priority support",
      "pricing.card2.feature5": "Automated reports",
      "pricing.card2.cta": "Request",
      "pricing.card3.title": "Custom",
      "pricing.card3.price": "<span>on</span> request",
      "pricing.card3.desc": "For multiple locations, your own systems or special requirements.",
      "pricing.card3.feature1": "Unlimited use cases",
      "pricing.card3.feature2": "Custom integrations",
      "pricing.card3.feature3": "Local data backup possible",
      "pricing.card3.feature4": "Service level agreement",
      "pricing.card3.feature5": "Dedicated contact person",
      "pricing.card3.feature6": "User count tailored",
      "pricing.card3.cta": "Request",
      "pricing.note": "Getting started is free and without obligation. The other packages are non-binding guide prices (net, plus VAT); the final price depends on scope, data sources and operating model – you receive a written quote before we start.",

      "terms.eyebrow": "Terms",
      "terms.title": "Users, clients and use cases – in plain terms",
      "terms.user.title": "User",
      "terms.user.text": "A person with their own login inside a company account. “Up to 3 users” means up to three people can use the solution.",
      "terms.client.title": "Client / company",
      "terms.client.text": "The account itself – the registration. One company has one account and can have several users.",
      "terms.usecase.title": "Use case",
      "terms.usecase.text": "One concrete business task with a result, for example “Excel inventory analysis with report”. Packages are counted in use cases.",
      "terms.phase.title": "Phases",
      "terms.phase.text": "Phases are not use cases but process steps: first the status analysis, then concept and build.",

      "faq.eyebrow": "Frequently asked questions",
      "faq.title": "What companies ask us first",
      "faq.q1.title": "Do we need our own AI experts or an IT department?",
      "faq.q1.text": "No. We handle setup, operation and maintenance. You only need a contact person who knows the business process and approves results. Technical knowledge is not required.",
      "faq.q2.title": "Is ExcelAI Hub a finished product or a toolkit?",
      "faq.q2.text": "ExcelAI Hub is first and foremost a sample project that grows step by step: from sign-up and file upload to AI-assisted analysis. It shows what such solutions can do and the practical benefit they provide. On that basis it serves as a flexible, extensible foundation – we integrate your files from Excel, Word and other business applications and solve your specific operational tasks.",
      "faq.q3.title": "Where is our data processed?",
      "faq.q3.text": "Processing takes place in the EU, based on a data processing agreement under the GDPR. You can back up your data in structured form in your local network at any time; on request we delete your company data completely and irreversibly. We operate fully in compliance with the GDPR so that the security of your data is guaranteed. In advance you receive a short concept including deletion periods.",
      "faq.q4.title": "What does a realistic start cost?",
      "faq.q4.text": "Getting started is free: you begin with a trial for one use case – with your own data and no investment. Only when the benefit convinces you do you move to a monthly package. You receive a fixed quote in advance – no surprises.",
      "faq.q5.title": "How long until the first result?",
      "faq.q5.text": "For clearly scoped tasks such as a recurring Excel analysis, usually one to two weeks. More complex integrations with existing systems take longer – we clarify that honestly in the intro call.",
      "faq.q6.title": "What happens if the AI answers incorrectly?",
      "faq.q6.text": "Results are presented in a traceable way: with source, calculation and figures. Critical outputs are not sent automatically but released for review. You decide where AI supports and where a person decides.",
      "faq.q7.title": "Can we extend later or stop again?",
      "faq.q7.text": "Both are possible at any time. Extensions build on the existing solution – more file types, additional data sources or new questions. The monthly packages can be cancelled; on request you receive your data and configurations as an export.",
      "faq.q8.title": "How many users can we create?",
      "faq.q8.text": "The free Starter plan includes up to 3 active users, Growth up to 15; individual user counts are possible. As administrator you create the accounts yourself – the current limit (e.g. “3 of 3 used”) is shown directly in user management.",
      "faq.q9.title": "How do new employees get access?",
      "faq.q9.text": "An administrator creates the account with username, email address, initial password and role. It is usable immediately; no invitation or confirmation email is required. Sign-in uses the username, and the password can be changed at any time or reset via email link.",
      "faq.q10.title": "What happens when an employee leaves the company?",
      "faq.q10.text": "You deactivate the account – access is blocked immediately, the user slot is freed and the data is retained. If required, you can delete the account and its files permanently. The last active administrator is protected so the company always remains manageable.",

      "contact.eyebrow": "Next step",
      "contact.title": "Let's talk for 30 minutes about your case",
      "contact.sub": "Tell us which task costs you time today. You get an honest assessment, a rough solution approach and an idea for your free trial – no sales pressure and no technical background needed.",
      "contact.fact1": "Response within 24 hours on business days",
      "contact.fact2": "Free trial instead of upfront investment",
      "contact.fact3": "If AI is not the right solution, we say so",
      "contact.fact4": "Direct support via the integrated support messenger",
      "contact.fact5": "35 years of experience as a self-employed IT consultant",
      "contact.name": "Name",
      "contact.company": "Company",
      "contact.email": "Email",
      "contact.topic": "What is it about?",
      "contact.topicPlaceholder": "Please select a suitable solution",
      "contact.topic1": "Free trial / just try it out",
      "contact.topic2": "Excel analysis by question",
      "contact.topic3": "Analyse Word documents",
      "contact.topic9": "Analyse PDF documents",
      "contact.topic10": "Migrate a Microsoft Access database (planned)",
      "contact.topic4": "Generate reports automatically",
      "contact.topic5": "Consolidate company knowledge",
      "contact.topic6": "Draft texts and proposals",
      "contact.topic7": "Connect to existing systems",
      "contact.topic8": "Other / none of the above",
      "contact.detailsLabel": "Additional details <span class=\"label-optional\">(optional)</span>",
      "contact.detailsPlaceholder": "e.g. monthly revenue report from three Excel files, desired timeframe, special requirements",
      "contact.consent": "I agree that my details may be used to process this enquiry. Details in the <a href=\"datenschutz.html\">privacy policy</a>.",
      "contact.submit": "Prepare request",
      "contact.note": "When you submit, your email client opens with the finished message. No data is sent to a server.",
      "contact.error": "Please check the marked fields and the consent.",
      "contact.success": "Your email client is opening. If it does not, write directly to {email}.",
      "contact.mailSubject": "Enquiry via ExcelAI Hub",
      "contact.mailName": "Name",
      "contact.mailCompany": "Company",
      "contact.mailEmail": "Email",
      "contact.mailTopic": "Topic",
      "contact.mailNotes": "Additional details",
      "contact.mailFooter": "— sent via the ExcelAI Hub landing page",

      "footer.brandLabel": "ExcelAI Hub – go to homepage",
      "footer.brandText": "AI-powered solutions for small and medium-sized businesses – as a flexible SaaS service, without in-house AI specialists, free to trial and extensible step by step.",
      "footer.offering": "Offering",
      "footer.contact": "Contact",
      "footer.legal": "Legal",
      "footer.solutions": "Solutions",
      "footer.sources": "Data sources",
      "footer.webapp": "Web application",
      "footer.team": "Team",
      "footer.demo": "Live demo",
      "footer.pricing": "Pricing",
      "footer.faq": "FAQ",
      "footer.intro": "Intro call",
      "footer.email": "Send an email",
      "footer.imprint": "Legal notice",
      "footer.privacy": "Privacy policy",
      "footer.hosting": "Static site · hosted on GitHub Pages",

      "month.jan": "Jan",
      "month.feb": "Feb",
      "month.mar": "Mar",
      "month.apr": "Apr",
      "month.may": "May",
      "month.jun": "Jun",
      "month.jul": "Jul",
      "month.aug": "Aug",
      "month.sep": "Sep",
      "month.oct": "Oct",
      "month.nov": "Nov",
      "month.dec": "Dec",

      "region.north": "North",
      "region.south": "South",
      "region.west": "West",
      "region.east": "East",

      "cost.personnel": "Personnel",
      "cost.materials": "Materials",
      "cost.rent": "Rent",
      "cost.marketing": "Marketing",
      "cost.other": "Other",

      "answer.bestMonth": "The strongest month was <strong>{month}</strong> with revenue of <strong>{value}</strong> – {delta} above the monthly average.",
      "answer.bestMonth.kpi1": "Best month",
      "answer.bestMonth.kpi2": "Average",
      "answer.bestMonth.kpi3": "Weakest month",
      "answer.trend": "Revenue rose from <strong>{first}</strong> in January to <strong>{last}</strong> in December: <strong>+{growth}</strong>. The second half is {halfGrowth} above the first.",
      "answer.trend.kpi1": "Annual revenue",
      "answer.trend.kpi2": "Growth Jan–Dec",
      "answer.trend.kpi3": "2nd half",
      "answer.region": "<strong>{top}</strong> contributes the largest share with <strong>{value}</strong> ({share}), followed by {second} ({secondShare}).",
      "answer.region.kpi1": "Top region",
      "answer.region.kpi2": "Share",
      "answer.region.kpi3": "Regions",
      "answer.costs": "The largest cost block is <strong>{top}</strong> at <strong>{value}</strong> ({share}). Together with {second} that is {combined} of total costs of {total}.",
      "answer.costs.kpi1": "Total costs",
      "answer.costs.kpi2": "Largest block",
      "answer.costs.kpi3": "Revenue margin",
      "answer.table.type": "Cost type",
      "answer.table.amount": "Amount",
      "answer.table.share": "Share",
      "answer.table.total": "Total"
    }
  };

  /* ---------------------------------------------------------
     Zustand
     --------------------------------------------------------- */
  var listeners = [];

  function readCookie(name) {
    var match = document.cookie.match(new RegExp("(?:^|;\\s*)" + name + "=([^;]*)"));
    return match ? decodeURIComponent(match[1]) : null;
  }

  function writeCookie(name, value) {
    try {
      document.cookie = name + "=" + encodeURIComponent(value) +
        ";path=/;max-age=31536000;SameSite=Lax";
    } catch (error) { /* Cookies nicht verfügbar */ }
  }

  function readStoredLang() {
    try {
      var stored = global.localStorage.getItem(STORAGE_KEY);
      if (stored) return stored;
    } catch (error) { /* localStorage nicht verfügbar */ }
    return readCookie(COOKIE_KEY);
  }

  function persistLang(lang) {
    try {
      global.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) { /* localStorage nicht verfügbar */ }
    writeCookie(COOKIE_KEY, lang);
  }

  function normalizeLang(lang) {
    return SUPPORTED.indexOf(lang) === -1 ? DEFAULT_LANG : lang;
  }

  var current = normalizeLang(readStoredLang());

  /* ---------------------------------------------------------
     Übersetzen
     --------------------------------------------------------- */
  function lookup(key) {
    var dict = MESSAGES[current] || {};
    var fallback = MESSAGES[DEFAULT_LANG] || {};
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    if (Object.prototype.hasOwnProperty.call(fallback, key)) return fallback[key];
    return key;
  }

  function t(key, vars) {
    var value = lookup(key);
    if (!vars || typeof value !== "string") return value;
    return value.replace(/\{(\w+)\}/g, function (match, name) {
      return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match;
    });
  }

  var TEXT_ATTRS = ["aria-label", "title", "placeholder", "alt", "value"];

  function applyElement(node) {
    var key = node.getAttribute("data-i18n");
    if (key) node.textContent = t(key);

    key = node.getAttribute("data-i18n-html");
    if (key) node.innerHTML = t(key);

    TEXT_ATTRS.forEach(function (attr) {
      var attrKey = node.getAttribute("data-i18n-" + attr);
      if (attrKey) node.setAttribute(attr, t(attrKey));
    });
  }

  function setMeta(selector, value) {
    var node = document.querySelector(selector);
    if (node) node.setAttribute("content", value);
  }

  function applyDocumentMeta() {
    document.title = t("meta.title");
    setMeta('meta[name="description"]', t("meta.description"));
    setMeta('meta[property="og:title"]', t("meta.ogTitle"));
    setMeta('meta[property="og:description"]', t("meta.ogDescription"));
    setMeta('meta[property="og:locale"]', t("meta.ogLocale"));

    var jsonLd = document.querySelector('script[type="application/ld+json"]');
    if (!jsonLd) return;
    try {
      var data = JSON.parse(jsonLd.textContent);
      data.description = t("jsonld.description");
      data.serviceType = t("jsonld.serviceType");
      if (data.audience && typeof data.audience === "object") data.audience.name = t("jsonld.audience");
      if (data.offers && typeof data.offers === "object") {
        data.offers.name = t("jsonld.offerName");
        data.offers.description = t("jsonld.offerDescription");
      }
      jsonLd.textContent = JSON.stringify(data, null, 2);
    } catch (error) { /* Unverändertes JSON-LD beibehalten */ }
  }

  function updateSwitcher() {
    var group = document.querySelector(".lang-switch");
    if (group) group.setAttribute("aria-label", t("lang.label"));

    Array.prototype.forEach.call(document.querySelectorAll("[data-lang-btn]"), function (button) {
      var lang = button.getAttribute("data-lang-btn");
      var isActive = lang === current;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
      button.setAttribute("title", t(lang === "de" ? "lang.switchToDe" : "lang.switchToEn"));
      button.setAttribute("aria-label", t(lang === "de" ? "lang.switchToDe" : "lang.switchToEn"));
    });
  }

  function apply(lang) {
    current = normalizeLang(lang);
    document.documentElement.lang = current;
    document.documentElement.setAttribute("data-lang", current);

    Array.prototype.forEach.call(
      document.querySelectorAll(
        "[data-i18n], [data-i18n-html], [data-i18n-aria-label], [data-i18n-title], " +
        "[data-i18n-placeholder], [data-i18n-alt], [data-i18n-value]"
      ),
      applyElement
    );

    applyDocumentMeta();
    updateSwitcher();
    document.documentElement.classList.remove("i18n-pending");
  }

  function setLang(lang) {
    var next = normalizeLang(lang);
    persistLang(next);
    apply(next);
    listeners.forEach(function (listener) {
      try { listener(next); } catch (error) { /* Listener-Fehler nicht eskalieren */ }
    });
  }

  function onChange(listener) {
    if (typeof listener === "function") listeners.push(listener);
  }

  /* ---------------------------------------------------------
     Start
     --------------------------------------------------------- */
  function init() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang-btn]"), function (button) {
      if (button.getAttribute("data-lang-ready") === "true") return;
      button.setAttribute("data-lang-ready", "true");
      button.addEventListener("click", function () {
        setLang(button.getAttribute("data-lang-btn"));
      });
    });

    apply(current);

    global.addEventListener("storage", function (event) {
      if (event.key !== STORAGE_KEY || !event.newValue) return;
      var next = normalizeLang(event.newValue);
      if (next === current) return;
      apply(next);
      listeners.forEach(function (listener) {
        try { listener(next); } catch (error) { /* Listener-Fehler nicht eskalieren */ }
      });
    });
  }

  global.EXCELAI_I18N = {
    getLang: function () { return current; },
    setLang: setLang,
    t: t,
    onChange: onChange
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
