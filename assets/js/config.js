/* Zentrale Konfiguration der Landingpage.
   Diese Datei ist die einzige Stelle, die beim Livegang angepasst werden muss. */
window.EXCELAI_CONFIG = {
  /* Öffentliche API der Django-Anwendung (Inhalte aus PostgreSQL).
     Beispiel: "https://app.excelai-hub.de/api/legal/"
     Leer lassen, solange die Anwendung nicht öffentlich erreichbar ist –
     dann bleiben die statischen Fassungen von impressum.html und
     datenschutz.html sichtbar. */
  legalApiUrl: "",

  /* Kontaktadresse für Formular und Footer.
     Leer = Standardwert aus assets/js/main.js. */
  contactEmail: "johann.kern1161@gmail.com",

  /* Cookielose Besucherzählung über GoatCounter.
     Hier den GoatCounter-Code eintragen, also den Teil vor ".goatcounter.com"
     (Beispiel: "excelai-hub" für https://excelai-hub.goatcounter.com).
     Leer = Zählung aus, es wird kein externes Skript geladen. */
  goatcounterCode: ""
};
