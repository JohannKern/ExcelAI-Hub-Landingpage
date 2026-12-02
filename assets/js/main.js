/* =========================================================
   ExcelAI Hub – Landingpage
   Vanilla JavaScript, keine Abhängigkeiten.
   ========================================================= */
(function () {
  "use strict";

  /* ---------------------------------------------------------
     Konfiguration
     --------------------------------------------------------- */
  // Diese Adresse wird für den Kontakt-Link und das Kontaktformular genutzt.
  // Beim Einsatz für ein anderes Unternehmen hier oder in assets/js/config.js anpassen.
  var CONFIG = window.EXCELAI_CONFIG || {};
  var CONTACT_EMAIL = String(CONFIG.contactEmail || "kontakt@excelai-hub.de").trim();

  /* ---------------------------------------------------------
     Beispieldaten der Demo (bewusst klein und nachvollziehbar)
     --------------------------------------------------------- */
  var MONTHS = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];

  var REVENUE = [48200, 51100, 46700, 53400, 58900, 61200, 49800, 47600, 55300, 60100, 64800, 71200];
  var COSTS = [39800, 40200, 39100, 41800, 43600, 44200, 40100, 39600, 42300, 43100, 44900, 46200];

  var REGIONS = [
    { name: "Nord", value: 227200 },
    { name: "Süd", value: 174000 },
    { name: "West", value: 153700 },
    { name: "Ost", value: 113400 }
  ];

  var COST_BLOCKS = [
    { name: "Personal", value: 212100 },
    { name: "Material", value: 141300 },
    { name: "Miete", value: 60600 },
    { name: "Marketing", value: 45400 },
    { name: "Sonstiges", value: 45500 }
  ];

  var QUESTIONS = {
    "best-month": "Welcher Monat war am stärksten?",
    trend: "Wie hat sich der Umsatz entwickelt?",
    region: "Welche Region trägt am meisten bei?",
    costs: "Wo liegen die größten Kosten?"
  };

  /* ---------------------------------------------------------
     Helfer
     --------------------------------------------------------- */
  var euroFormat = new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  });

  var percentFormat = new Intl.NumberFormat("de-DE", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  });

  function euro(value) {
    return euroFormat.format(value);
  }

  function percent(value) {
    return percentFormat.format(value) + "\u00a0%";
  }

  function sum(list) {
    return list.reduce(function (a, b) { return a + b; }, 0);
  }

  function max(list) {
    return list.reduce(function (a, b) { return b > a ? b : a; }, list[0]);
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function kpiBlock(items) {
    return (
      '<div class="demo-kpis">' +
      items
        .map(function (item) {
          return (
            '<div class="demo-kpi"><span>' +
            escapeHtml(item.label) +
            "</span><strong>" +
            escapeHtml(item.value) +
            "</strong></div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function barBlock(rows) {
    var peak = max(rows.map(function (row) { return row.value; }));
    return (
      '<div class="demo-bars">' +
      rows
        .map(function (row) {
          var width = Math.max(4, Math.round((row.value / peak) * 100));
          return (
            '<div class="demo-bar-row"><b>' +
            escapeHtml(row.name) +
            '</b><span class="demo-bar-track"><span class="demo-bar-fill" style="width:' +
            width +
            '%"></span></span><span class="demo-bar-value">' +
            escapeHtml(row.label) +
            "</span></div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function tableBlock(headers, rows) {
    return (
      '<table class="demo-table"><thead><tr>' +
      headers
        .map(function (head) { return "<th>" + escapeHtml(head) + "</th>"; })
        .join("") +
      "</tr></thead><tbody>" +
      rows
        .map(function (row) {
          return (
            "<tr>" +
            row
              .map(function (cell, index) {
                var isStrong = index === row.length - 1;
                return "<td" + (isStrong ? ' class="is-strong"' : "") + ">" + escapeHtml(cell) + "</td>";
              })
              .join("") +
            "</tr>"
          );
        })
        .join("") +
      "</tbody></table>"
    );
  }

  /* ---------------------------------------------------------
     Demo-Antworten
     --------------------------------------------------------- */
  function answerBestMonth() {
    var total = sum(REVENUE);
    var average = total / REVENUE.length;
    var bestIndex = REVENUE.indexOf(max(REVENUE));
    var worstIndex = REVENUE.indexOf(Math.min.apply(null, REVENUE));
    var delta = ((REVENUE[bestIndex] / average) - 1) * 100;

    return (
      "<p>Der stärkste Monat war <strong>" +
      MONTHS[bestIndex] +
      "</strong> mit <strong>" +
      euro(REVENUE[bestIndex]) +
      "</strong> Umsatz – " +
      percent(delta) +
      " über dem Monatsdurchschnitt.</p>" +
      kpiBlock([
        { label: "Bester Monat", value: MONTHS[bestIndex] + " · " + euro(REVENUE[bestIndex]) },
        { label: "Durchschnitt", value: euro(Math.round(average)) },
        { label: "Schwächster Monat", value: MONTHS[worstIndex] + " · " + euro(REVENUE[worstIndex]) }
      ]) +
      barBlock([
        { name: MONTHS[bestIndex], value: REVENUE[bestIndex], label: euro(REVENUE[bestIndex]) },
        { name: "Nov", value: REVENUE[10], label: euro(REVENUE[10]) },
        { name: "Okt", value: REVENUE[9], label: euro(REVENUE[9]) },
        { name: MONTHS[worstIndex], value: REVENUE[worstIndex], label: euro(REVENUE[worstIndex]) }
      ])
    );
  }

  function answerTrend() {
    var total = sum(REVENUE);
    var first = REVENUE[0];
    var last = REVENUE[REVENUE.length - 1];
    var growth = ((last / first) - 1) * 100;
    var firstHalf = sum(REVENUE.slice(0, 6));
    var secondHalf = sum(REVENUE.slice(6));
    var halfGrowth = ((secondHalf / firstHalf) - 1) * 100;

    return (
      "<p>Der Umsatz stieg von <strong>" +
      euro(first) +
      "</strong> im Januar auf <strong>" +
      euro(last) +
      "</strong> im Dezember: <strong>+" +
      percent(growth) +
      "</strong>. Das zweite Halbjahr liegt " +
      percent(halfGrowth) +
      " über dem ersten.</p>" +
      kpiBlock([
        { label: "Jahresumsatz", value: euro(total) },
        { label: "Wachstum Jan–Dez", value: "+" + percent(growth) },
        { label: "2. Halbjahr", value: euro(secondHalf) }
      ]) +
      barBlock(
        MONTHS.map(function (month, index) {
          return { name: month, value: REVENUE[index], label: euro(REVENUE[index]) };
        })
      )
    );
  }

  function answerRegion() {
    var total = sum(REGIONS.map(function (region) { return region.value; }));
    var sorted = REGIONS.slice().sort(function (a, b) { return b.value - a.value; });

    return (
      "<p><strong>" +
      sorted[0].name +
      "</strong> trägt mit <strong>" +
      euro(sorted[0].value) +
      "</strong> den größten Anteil (" +
      percent((sorted[0].value / total) * 100) +
      "), gefolgt von " +
      sorted[1].name +
      " (" +
      percent((sorted[1].value / total) * 100) +
      ").</p>" +
      kpiBlock([
        { label: "Stärkste Region", value: sorted[0].name },
        { label: "Anteil", value: percent((sorted[0].value / total) * 100) },
        { label: "Regionen", value: String(REGIONS.length) }
      ]) +
      barBlock(
        sorted.map(function (region) {
          return {
            name: region.name,
            value: region.value,
            label: percent((region.value / total) * 100)
          };
        })
      )
    );
  }

  function answerCosts() {
    var total = sum(COST_BLOCKS.map(function (block) { return block.value; }));
    var sorted = COST_BLOCKS.slice().sort(function (a, b) { return b.value - a.value; });
    var topShare = (sorted[0].value / total) * 100;

    return (
      "<p>Der größte Kostenblock ist <strong>" +
      sorted[0].name +
      "</strong> mit <strong>" +
      euro(sorted[0].value) +
      "</strong> (" +
      percent(topShare) +
      "). Zusammen mit " +
      sorted[1].name +
      " sind es " +
      percent(((sorted[0].value + sorted[1].value) / total) * 100) +
      " der Gesamtkosten von " +
      euro(total) +
      ".</p>" +
      kpiBlock([
        { label: "Gesamtkosten", value: euro(total) },
        { label: "Größter Block", value: sorted[0].name },
        { label: "Umsatzrendite", value: percent(((sum(REVENUE) - total) / sum(REVENUE)) * 100) }
      ]) +
      tableBlock(
        ["Kostenart", "Betrag", "Anteil"],
        sorted
          .map(function (block) {
            return [block.name, euro(block.value), percent((block.value / total) * 100)];
          })
          .concat([["Gesamt", euro(total), "100,0\u00a0%"]])
      )
    );
  }

  var ANSWERS = {
    "best-month": answerBestMonth,
    trend: answerTrend,
    region: answerRegion,
    costs: answerCosts
  };

  /* ---------------------------------------------------------
     Header & Navigation
     --------------------------------------------------------- */
  function initHeader() {
    var header = document.querySelector(".site-header");
    if (header) {
      // Rechtliche Seiten haben immer eine dunkle Kopfleiste.
      var isLegalPage = document.body.classList.contains("legal-page");
      if (isLegalPage) {
        header.classList.add("is-scrolled");
      } else {
        var onScroll = function () {
          header.classList.toggle("is-scrolled", window.scrollY > 8);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
      }
    }

    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".nav");
    var menu = document.getElementById("nav-menu");
    if (!toggle || !nav || !menu) return;

    var closeMenu = function () {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Menü öffnen");
    };

    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Menü schließen" : "Menü öffnen");
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", function (event) {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) closeMenu();
    });
  }

  /* ---------------------------------------------------------
     Hero-Diagramm
     --------------------------------------------------------- */
  function initHeroChart() {
    var chart = document.getElementById("hero-chart");
    if (!chart) return;

    var peak = max(REVENUE);
    chart.innerHTML = REVENUE.map(function (value, index) {
      var height = Math.round((value / peak) * 100);
      return (
        '<span style="height:' +
        height +
        '%;animation-delay:' +
        index * 45 +
        'ms" title="' +
        MONTHS[index] +
        ": " +
        euro(value) +
        '"></span>'
      );
    }).join("");
  }

  /* ---------------------------------------------------------
     Interaktive Demo
     --------------------------------------------------------- */
  function initDemo() {
    var log = document.getElementById("demo-log");
    var chips = Array.prototype.slice.call(document.querySelectorAll("[data-question]"));
    if (!log || !chips.length) return;

    var showAnswer = function (key) {
      var build = ANSWERS[key];
      if (!build) return;

      chips.forEach(function (chip) {
        chip.setAttribute("aria-pressed", String(chip.getAttribute("data-question") === key));
      });

      log.innerHTML =
        '<div class="demo-msg demo-msg-user">' +
        escapeHtml(QUESTIONS[key]) +
        "</div>" +
        '<div class="demo-msg demo-msg-ai"><p class="bubble-label">Antwort</p>' +
        build() +
        "</div>";

      var answer = log.querySelector(".demo-msg-ai");
      if (answer) {
        answer.setAttribute("tabindex", "-1");
        answer.focus({ preventScroll: true });
      }
    };

    chips.forEach(function (chip) {
      chip.setAttribute("aria-pressed", "false");
      chip.addEventListener("click", function () {
        showAnswer(chip.getAttribute("data-question"));
      });
    });
  }

  /* ---------------------------------------------------------
     Kontaktformular → mailto
     --------------------------------------------------------- */
  function initContactForm() {
    var form = document.getElementById("contact-form");
    var status = document.getElementById("form-status");
    if (!form || !status) return;

    var setError = function (field, hasError) {
      var wrapper = field.closest(".field") || field.closest(".consent");
      if (wrapper) wrapper.classList.toggle("has-error", hasError);
    };

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = form.elements.namedItem("name");
      var company = form.elements.namedItem("company");
      var email = form.elements.namedItem("email");
      var topic = form.elements.namedItem("topic");
      var details = form.elements.namedItem("details");
      var consent = form.elements.namedItem("consent");

      var invalid = [];

      if (!name.value.trim()) invalid.push(name);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) invalid.push(email);
      if (!topic.value) invalid.push(topic);
      if (!consent.checked) invalid.push(consent);

      [name, company, email, topic, details].forEach(function (field) {
        setError(field, invalid.indexOf(field) !== -1);
      });

      if (invalid.length) {
        status.classList.remove("is-success");
        status.textContent = "Bitte prüfen Sie die markierten Felder und die Einwilligung.";
        invalid[0].focus();
        return;
      }

      var subject = "Anfrage über ExcelAI Hub" + (company.value.trim() ? " – " + company.value.trim() : "");
      var notes = details.value.trim();
      var body = [
        "Name: " + name.value.trim(),
        company.value.trim() ? "Unternehmen: " + company.value.trim() : "",
        "E-Mail: " + email.value.trim(),
        "",
        "Anliegen: " + topic.value.trim(),
        notes ? "" : null,
        notes ? "Ergänzende Informationen:" : null,
        notes,
        "",
        "— gesendet über die ExcelAI Hub Landingpage"
      ].filter(Boolean).join("\n");

      status.classList.add("is-success");
      status.textContent =
        "Ihr E-Mail-Programm wird geöffnet. Falls nicht, schreiben Sie direkt an " + CONTACT_EMAIL + ".";

      window.location.href =
        "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });

    form.addEventListener("input", function (event) {
      if (event.target.matches("input, textarea, select")) setError(event.target, false);
    });

    form.addEventListener("change", function (event) {
      if (event.target.matches("select")) setError(event.target, false);
    });
  }

  /* ---------------------------------------------------------
     Kontaktadresse, Jahr, Reveal-Animation
     --------------------------------------------------------- */
  function initContactLinks() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-contact-mail]"), function (link) {
      link.setAttribute("href", "mailto:" + CONTACT_EMAIL);
    });
  }

  function initYear() {
    var year = new Date().getFullYear();
    Array.prototype.forEach.call(document.querySelectorAll("#year, .js-year"), function (node) {
      node.textContent = String(year);
    });
  }

  function initReveal() {
    var targets = document.querySelectorAll(
      ".section-head, .pain-card, .solution-card, .timeline-item, .stat-card, .quote-card, " +
      ".price-card, .faq details, .split-copy, .split-visual, .demo-panel, .demo-side"
    );

    if (!targets.length) return;

    if (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    Array.prototype.forEach.call(targets, function (target, index) {
      target.classList.add("will-reveal");
      target.style.setProperty("--reveal-delay", (index % 4) * 70 + "ms");
      observer.observe(target);
    });
  }

  /* ---------------------------------------------------------
     Start
     --------------------------------------------------------- */
  function init() {
    initHeader();
    initHeroChart();
    initDemo();
    initContactForm();
    initContactLinks();
    initYear();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
