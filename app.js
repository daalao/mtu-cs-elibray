// MTU Computer Science e-Library: loads data/courses.json and searches it in the browser.
(function () {
  "use strict";

  var state = { courses: [], level: "all", query: "" };
  var els = {
    input: document.getElementById("q"),
    chips: document.getElementById("chips"),
    status: document.getElementById("status"),
    results: document.getElementById("results"),
    draft: document.getElementById("draft")
  };

  function normalize(text) {
    return String(text).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function haystack(course) {
    var compactCode = course.code.replace(/\s+/g, "");
    return normalize(
      [course.code, compactCode, course.title, course.book.title, course.book.authors,
        course.level + " level " + course.level + "l"].join(" ")
    );
  }

  function matches(course) {
    if (state.level !== "all" && String(course.level) !== state.level) return false;
    var tokens = normalize(state.query).split(" ").filter(Boolean);
    if (!tokens.length) return true;
    var text = course._hay;
    return tokens.every(function (t) { return text.indexOf(t) !== -1; });
  }

  function courseHtml(c) {
    return (
      '<article class="course">' +
        '<div class="info">' +
          '<div class="code">' + escapeHtml(c.code) + "</div>" +
          "<h3>" + escapeHtml(c.title) + "</h3>" +
          '<p class="book"><span class="t">' + escapeHtml(c.book.title) + "</span><br>" +
          '<span class="a">' + escapeHtml(c.book.authors) + "</span></p>" +
        "</div>" +
        '<a class="open" href="' + escapeHtml(c.book.url) + '" target="_blank" rel="noopener noreferrer" ' +
          'aria-label="Open textbook for ' + escapeHtml(c.code) + ' (opens in a new tab)">Open textbook</a>' +
      "</article>"
    );
  }

  function render() {
    var shown = state.courses.filter(matches);
    var html = "";
    [100, 200, 300, 400].forEach(function (level) {
      var group = shown.filter(function (c) { return c.level === level; });
      if (!group.length) return;
      html += '<section class="level"><h2>' + level + " Level</h2>" + group.map(courseHtml).join("") + "</section>";
    });

    if (!shown.length) {
      html = '<div class="empty"><p>No course or textbook matches “' + escapeHtml(state.query) +
        "”. Try a course code such as CSC 202, a title word such as algorithms, or an author name.</p></div>";
    }
    els.results.innerHTML = html;
    els.status.textContent = shown.length + " of " + state.courses.length + " courses shown";
  }

  function setLevel(level) {
    state.level = level;
    Array.prototype.forEach.call(els.chips.querySelectorAll("button"), function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.level === level));
    });
    render();
  }

  function init(data) {
    state.courses = data.courses.map(function (c) {
      c._hay = haystack(c);
      return c;
    });
    if (data.meta && data.meta.status === "draft") {
      els.draft.hidden = false;
      els.draft.textContent = data.meta.note;
    }
    render();
  }

  els.input.addEventListener("input", function () {
    state.query = els.input.value;
    render();
  });
  els.chips.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-level]");
    if (btn) setLevel(btn.dataset.level);
  });

  fetch("data/courses.json")
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(init)
    .catch(function () {
      els.status.textContent = "";
      els.results.innerHTML =
        '<div class="empty"><p>The course list could not be loaded. If you opened this file directly, ' +
        "start a local server instead: run <code>python3 -m http.server</code> in this folder and open " +
        "<code>http://localhost:8000</code>.</p></div>";
    });
})();
