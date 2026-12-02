/* =========================================================
   ExcelAI Hub – Rechtstexte aus der Django-API
   Die Seiten funktionieren ohne API (statische Fassung bleibt stehen).
   ========================================================= */
(function () {
  "use strict";

  var config = window.EXCELAI_CONFIG || {};
  var apiUrl = String(config.legalApiUrl || "").trim();
  var slug = document.body.getAttribute("data-legal-page");
  var container = document.getElementById("legal-content");

  if (!apiUrl || !slug || !container) return;

  var note = document.getElementById("legal-note");
  var controller = new AbortController();
  var timeoutId = window.setTimeout(function () { controller.abort(); }, 6000);

  fetch(apiUrl, {
    headers: { Accept: "application/json" },
    mode: "cors",
    credentials: "omit",
    cache: "no-cache",
    signal: controller.signal
  })
    .then(function (response) {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    })
    .then(function (data) {
      var page = data && data.pages ? data.pages[slug] : null;
      if (!page) return;
      render(page, data.company || {});
    })
    .catch(function () {
      /* Kein Treffer oder API nicht erreichbar: statische Fassung bleibt sichtbar. */
    })
    .then(function () {
      window.clearTimeout(timeoutId);
    });

  function setText(id, value) {
    if (!value) return;
    var node = document.getElementById(id);
    if (node) node.textContent = value;
  }

  function blocks(body) {
    return String(body || "")
      .trim()
      .split(/\n\s*\n/)
      .filter(Boolean)
      .map(function (block) {
        var lines = block
          .split("\n")
          .map(function (line) { return line.trim(); })
          .filter(Boolean);
        var isList = lines.length > 0 && lines.every(function (line) {
          return line.indexOf("- ") === 0;
        });
        if (isList) {
          return {
            type: "list",
            items: lines.map(function (line) { return line.slice(2).trim(); })
          };
        }
        return { type: "paragraph", lines: lines };
      });
  }

  function appendBody(fragment, body) {
    blocks(body).forEach(function (block) {
      if (block.type === "list") {
        var list = document.createElement("ul");
        block.items.forEach(function (item) {
          var li = document.createElement("li");
          appendTextWithLinks(li, item);
          list.appendChild(li);
        });
        fragment.appendChild(list);
        return;
      }

      var paragraph = document.createElement("p");
      block.lines.forEach(function (line, index) {
        if (index > 0) paragraph.appendChild(document.createElement("br"));
        appendTextWithLinks(paragraph, line);
      });
      fragment.appendChild(paragraph);
    });
  }

  // URLs im Text werden zu Links; alles andere bleibt reiner Text (kein HTML aus der API).
  function appendTextWithLinks(parent, text) {
    var pattern = /(https?:\/\/[^\s<>"“”]+)/g;
    var lastIndex = 0;
    var match;

    while ((match = pattern.exec(text)) !== null) {
      var raw = match[1];
      var url = raw.replace(/[.,;:!?)\]]+$/, "");
      var trailing = raw.slice(url.length);

      if (url.length <= "https://".length) continue;

      if (match.index > lastIndex) {
        parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      var link = document.createElement("a");
      link.href = url;
      link.textContent = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      parent.appendChild(link);
      if (trailing) {
        parent.appendChild(document.createTextNode(trailing));
      }
      lastIndex = match.index + raw.length;
    }

    if (lastIndex < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  }

  function updatedLine(iso) {
    var date = new Date(iso);
    if (isNaN(date.getTime())) return null;
    var paragraph = document.createElement("p");
    paragraph.className = "legal-updated";
    paragraph.textContent = "Zuletzt aktualisiert: " + date.toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
    return paragraph;
  }

  function showNote(message) {
    if (!note) return;
    note.innerHTML = "";
    var strong = document.createElement("strong");
    strong.textContent = "Hinweis: ";
    note.appendChild(strong);
    note.appendChild(document.createTextNode(message));
    note.hidden = false;
  }

  function render(page, company) {
    setText("legal-title", page.title);
    setText("legal-subtitle", page.subtitle);
    if (page.title) document.title = page.title + " – ExcelAI Hub";

    var fragment = document.createDocumentFragment();

    if (page.intro) appendBody(fragment, page.intro);

    (page.sections || []).forEach(function (section) {
      var heading = document.createElement("h2");
      heading.textContent = section.heading;
      fragment.appendChild(heading);
      appendBody(fragment, section.body);
    });

    var updated = page.updated_at ? updatedLine(page.updated_at) : null;
    if (updated) fragment.appendChild(updated);

    container.replaceChildren(fragment);

    if (company.is_configured) {
      if (note) note.hidden = true;
    } else {
      showNote(
        "Die Unternehmensdaten sind noch nicht vollständig hinterlegt. " +
        "Ergänzen Sie Firma, Anschrift und E-Mail im Django-Admin unter „Unternehmensdaten“."
      );
    }
  }
})();
