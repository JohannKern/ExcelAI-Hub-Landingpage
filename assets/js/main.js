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
     Sprachumschaltung
     i18n.js liefert die Übersetzungen. Fehlt die Datei (z. B. auf den
     rechtlichen Seiten), bleiben die deutschen Texte aktiv.
     --------------------------------------------------------- */
  var I18N = window.EXCELAI_I18N || null;

  function currentLang() {
    return I18N ? I18N.getLang() : "de";
  }

  function t(key, fallback) {
    return I18N ? I18N.t(key) : fallback;
  }

  function tf(key, fallback, vars) {
    var value = t(key, fallback);
    return value.replace(/\{(\w+)\}/g, function (match, name) {
      return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match;
    });
  }

  var MONTH_KEYS = [
    "month.jan", "month.feb", "month.mar", "month.apr", "month.may", "month.jun",
    "month.jul", "month.aug", "month.sep", "month.oct", "month.nov", "month.dec"
  ];
  var MONTH_FALLBACKS = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];

  /* ---------------------------------------------------------
     Beispieldaten der Demo (bewusst klein und nachvollziehbar)
     --------------------------------------------------------- */
  var REVENUE = [48200, 51100, 46700, 53400, 58900, 61200, 49800, 47600, 55300, 60100, 64800, 71200];
  var COSTS = [39800, 40200, 39100, 41800, 43600, 44200, 40100, 39600, 42300, 43100, 44900, 46200];

  var REGIONS = [
    { key: "region.north", fallback: "Nord", value: 227200 },
    { key: "region.south", fallback: "Süd", value: 174000 },
    { key: "region.west", fallback: "West", value: 153700 },
    { key: "region.east", fallback: "Ost", value: 113400 }
  ];

  var COST_BLOCKS = [
    { key: "cost.personnel", fallback: "Personal", value: 212100 },
    { key: "cost.materials", fallback: "Material", value: 141300 },
    { key: "cost.rent", fallback: "Miete", value: 60600 },
    { key: "cost.marketing", fallback: "Marketing", value: 45400 },
    { key: "cost.other", fallback: "Sonstiges", value: 45500 }
  ];

  var QUESTION_KEYS = {
    "best-month": "demo.q.bestMonth",
    trend: "demo.q.trend",
    region: "demo.q.region",
    costs: "demo.q.costs"
  };

  var QUESTION_FALLBACKS = {
    "best-month": "Welcher Monat war am stärksten?",
    trend: "Wie hat sich der Umsatz entwickelt?",
    region: "Welche Region trägt am meisten bei?",
    costs: "Wo liegen die größten Kosten?"
  };

  /* ---------------------------------------------------------
     Helfer
     --------------------------------------------------------- */
  var formatters = { lang: null, euro: null, percent: null };

  function getFormatters() {
    var lang = currentLang();
    if (formatters.lang !== lang) {
      var locale = lang === "de" ? "de-DE" : "en-GB";
      formatters.lang = lang;
      formatters.euro = new Intl.NumberFormat(locale, {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0
      });
      formatters.percent = new Intl.NumberFormat(locale, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
      });
    }
    return formatters;
  }

  function euro(value) {
    return getFormatters().euro.format(value);
  }

  function percent(value) {
    return getFormatters().percent.format(value) + (currentLang() === "de" ? "\u00a0%" : "%");
  }

  function monthName(index) {
    return t(MONTH_KEYS[index], MONTH_FALLBACKS[index]);
  }

  function monthNames() {
    return MONTH_KEYS.map(function (key, index) {
      return monthName(index);
    });
  }

  function regionName(region) {
    return t(region.key, region.fallback);
  }

  function costName(block) {
    return t(block.key, block.fallback);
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
      "<p>" +
      tf(
        "answer.bestMonth",
        "Der stärkste Monat war <strong>{month}</strong> mit <strong>{value}</strong> Umsatz – {delta} über dem Monatsdurchschnitt.",
        {
          month: monthName(bestIndex),
          value: euro(REVENUE[bestIndex]),
          delta: percent(delta)
        }
      ) +
      "</p>" +
      kpiBlock([
        {
          label: t("answer.bestMonth.kpi1", "Bester Monat"),
          value: monthName(bestIndex) + " · " + euro(REVENUE[bestIndex])
        },
        { label: t("answer.bestMonth.kpi2", "Durchschnitt"), value: euro(Math.round(average)) },
        {
          label: t("answer.bestMonth.kpi3", "Schwächster Monat"),
          value: monthName(worstIndex) + " · " + euro(REVENUE[worstIndex])
        }
      ]) +
      barBlock([
        { name: monthName(bestIndex), value: REVENUE[bestIndex], label: euro(REVENUE[bestIndex]) },
        { name: monthName(10), value: REVENUE[10], label: euro(REVENUE[10]) },
        { name: monthName(9), value: REVENUE[9], label: euro(REVENUE[9]) },
        { name: monthName(worstIndex), value: REVENUE[worstIndex], label: euro(REVENUE[worstIndex]) }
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
      "<p>" +
      tf(
        "answer.trend",
        "Der Umsatz stieg von <strong>{first}</strong> im Januar auf <strong>{last}</strong> im Dezember: <strong>+{growth}</strong>. Das zweite Halbjahr liegt {halfGrowth} über dem ersten.",
        {
          first: euro(first),
          last: euro(last),
          growth: percent(growth),
          halfGrowth: percent(halfGrowth)
        }
      ) +
      "</p>" +
      kpiBlock([
        { label: t("answer.trend.kpi1", "Jahresumsatz"), value: euro(total) },
        { label: t("answer.trend.kpi2", "Wachstum Jan–Dez"), value: "+" + percent(growth) },
        { label: t("answer.trend.kpi3", "2. Halbjahr"), value: euro(secondHalf) }
      ]) +
      barBlock(
        monthNames().map(function (month, index) {
          return { name: month, value: REVENUE[index], label: euro(REVENUE[index]) };
        })
      )
    );
  }

  function answerRegion() {
    var total = sum(REGIONS.map(function (region) { return region.value; }));
    var sorted = REGIONS.slice().sort(function (a, b) { return b.value - a.value; });

    return (
      "<p>" +
      tf(
        "answer.region",
        "<strong>{top}</strong> trägt mit <strong>{value}</strong> den größten Anteil ({share}), gefolgt von {second} ({secondShare}).",
        {
          top: regionName(sorted[0]),
          value: euro(sorted[0].value),
          share: percent((sorted[0].value / total) * 100),
          second: regionName(sorted[1]),
          secondShare: percent((sorted[1].value / total) * 100)
        }
      ) +
      "</p>" +
      kpiBlock([
        { label: t("answer.region.kpi1", "Stärkste Region"), value: regionName(sorted[0]) },
        { label: t("answer.region.kpi2", "Anteil"), value: percent((sorted[0].value / total) * 100) },
        { label: t("answer.region.kpi3", "Regionen"), value: String(REGIONS.length) }
      ]) +
      barBlock(
        sorted.map(function (region) {
          return {
            name: regionName(region),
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
      "<p>" +
      tf(
        "answer.costs",
        "Der größte Kostenblock ist <strong>{top}</strong> mit <strong>{value}</strong> ({share}). Zusammen mit {second} sind es {combined} der Gesamtkosten von {total}.",
        {
          top: costName(sorted[0]),
          value: euro(sorted[0].value),
          share: percent(topShare),
          second: costName(sorted[1]),
          combined: percent(((sorted[0].value + sorted[1].value) / total) * 100),
          total: euro(total)
        }
      ) +
      "</p>" +
      kpiBlock([
        { label: t("answer.costs.kpi1", "Gesamtkosten"), value: euro(total) },
        { label: t("answer.costs.kpi2", "Größter Block"), value: costName(sorted[0]) },
        {
          label: t("answer.costs.kpi3", "Umsatzrendite"),
          value: percent(((sum(REVENUE) - total) / sum(REVENUE)) * 100)
        }
      ]) +
      tableBlock(
        [
          t("answer.table.type", "Kostenart"),
          t("answer.table.amount", "Betrag"),
          t("answer.table.share", "Anteil")
        ],
        sorted
          .map(function (block) {
            return [costName(block), euro(block.value), percent((block.value / total) * 100)];
          })
          .concat([[t("answer.table.total", "Gesamt"), euro(total), percent(100)]])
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
      toggle.setAttribute("aria-label", t("nav.openMenu", "Menü öffnen"));
    };

    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen
        ? t("nav.closeMenu", "Menü schließen")
        : t("nav.openMenu", "Menü öffnen"));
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

    if (I18N) {
      I18N.onChange(function () {
        var isOpen = nav.classList.contains("is-open");
        toggle.setAttribute("aria-label", isOpen
          ? t("nav.closeMenu", "Menü schließen")
          : t("nav.openMenu", "Menü öffnen"));
      });
    }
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
        escapeHtml(monthName(index)) +
        ": " +
        escapeHtml(euro(value)) +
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

    var lastKey = null;

    var showAnswer = function (key, moveFocus) {
      var build = ANSWERS[key];
      if (!build) return;

      lastKey = key;

      chips.forEach(function (chip) {
        chip.setAttribute("aria-pressed", String(chip.getAttribute("data-question") === key));
      });

      log.innerHTML =
        '<div class="demo-msg demo-msg-user">' +
        escapeHtml(t(QUESTION_KEYS[key], QUESTION_FALLBACKS[key])) +
        "</div>" +
        '<div class="demo-msg demo-msg-ai"><p class="bubble-label">' +
        escapeHtml(t("common.answer", "Antwort")) +
        "</p>" +
        build() +
        "</div>";

      var answer = log.querySelector(".demo-msg-ai");
      if (answer && moveFocus) {
        answer.setAttribute("tabindex", "-1");
        answer.focus({ preventScroll: true });
      }
    };

    chips.forEach(function (chip) {
      chip.setAttribute("aria-pressed", "false");
      chip.addEventListener("click", function () {
        showAnswer(chip.getAttribute("data-question"), true);
      });
    });

    if (I18N) {
      I18N.onChange(function () {
        if (lastKey) showAnswer(lastKey, false);
      });
    }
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
        status.textContent = t(
          "contact.error",
          "Bitte prüfen Sie die markierten Felder und die Einwilligung."
        );
        invalid[0].focus();
        return;
      }

      var topicOption = topic.options[topic.selectedIndex];
      var topicText = topicOption ? topicOption.textContent.trim() : topic.value.trim();
      var subject = t("contact.mailSubject", "Anfrage über ExcelAI Hub") +
        (company.value.trim() ? " – " + company.value.trim() : "");
      var notes = details.value.trim();
      var body = [
        t("contact.mailName", "Name") + ": " + name.value.trim(),
        company.value.trim() ? t("contact.mailCompany", "Unternehmen") + ": " + company.value.trim() : "",
        t("contact.mailEmail", "E-Mail") + ": " + email.value.trim(),
        "",
        t("contact.mailTopic", "Anliegen") + ": " + topicText,
        notes ? "" : null,
        notes ? t("contact.mailNotes", "Ergänzende Informationen") + ":" : null,
        notes,
        "",
        t("contact.mailFooter", "— gesendet über die ExcelAI Hub Landingpage")
      ].filter(Boolean).join("\n");

      status.classList.add("is-success");
      status.textContent = tf(
        "contact.success",
        "Ihr E-Mail-Programm wird geöffnet. Falls nicht, schreiben Sie direkt an {email}.",
        { email: CONTACT_EMAIL }
      );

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
      ".price-card, .faq details, .split-copy, .split-visual, .demo-panel, .demo-side, " +
      ".difference-panel, .phase-card, .terms-box"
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
     Besucherzählung (optional, cookielos)
     Der GoatCounter-Code steht in assets/js/config.js. Ohne Eintrag wird
     kein externes Skript geladen; lokal und in Dateien zählt nichts mit.
     --------------------------------------------------------- */
  function initAnalytics() {
    var code = String(CONFIG.goatcounterCode || "").replace(/[^a-z0-9-]/gi, "");
    if (!code) return;
    if (location.protocol !== "http:" && location.protocol !== "https:") return;
    if (/^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/i.test(location.hostname)) return;

    var script = document.createElement("script");
    script.async = true;
    script.src = "https://gc.zgo.at/count.js";
    script.setAttribute("data-goatcounter", "https://" + code + ".goatcounter.com/count");
    document.head.appendChild(script);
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
    initAnalytics();

    if (I18N) {
      I18N.onChange(function () {
        initHeroChart();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
