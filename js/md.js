// Small Markdown renderer for the setup page. It supports only what content/setup.md uses:
// headings, paragraphs, lists, task lists, tables, blockquotes, rules, and inline bold, italic, code and https links.
// Everything is escaped first, so content cannot inject markup.
(function (root) {
  "use strict";

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  function inline(s) {
    var out = esc(s);
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    // Absolute https links and in-site #/ links become anchors. Anything else stays as text.
    out = out.replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2" rel="noopener">$1</a>');
  // In-site links such as (#/cost) stay inside the app.
  out = out.replace(/\[([^\]]+)\]\((#\/[a-z0-9\/-]*)\)/g, '<a href="$2">$1</a>');
    return out;
  }

  function slug(s) {
    return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
  }

  function cells(line) {
    return line.replace(/^\s*\|/, "").replace(/\|\s*$/, "").split("|").map(function (c) { return c.trim(); });
  }

  // opts.firstH1: the first "#" is the page title (h1); later "#" become h2, "##" h3, "###" h4.
  function render(src, opts) {
    opts = opts || {};
    var lines = String(src).replace(/\r\n?/g, "\n").split("\n");
    var html = [], i = 0, seenH1 = false, taskIndex = 0, used = {}, lastLevel = 0, offset = 0;

    function uid(text) {
      var base = slug(text), id = base, n = 2;
      while (used[id]) id = base + "-" + n++;
      used[id] = 1;
      return id;
    }

    while (i < lines.length) {
      var line = lines[i];
      if (!line.trim()) { i++; continue; }

      var h = opts.noHeadings ? null : /^(#{1,3})\s+(.*)$/.exec(line);
      if (h) {
        var level = h[1].length;
        // The first "#" is the page title. Its "##" and "###" keep their level. Each later "#" starts a new
        // section at h2, and the headings under it sit one level below their marker.
        if (level === 1 && seenH1) offset = 1;
        var n = (level === 1 && !seenH1) ? 1 : level + offset;
        // A heading never skips a level: after an h1, a "##" becomes h2, not h3.
        n = Math.min(n, lastLevel + 1);
        if (n === 1) seenH1 = true;
        lastLevel = n;
        var tag = "h" + n;
        html.push("<" + tag + ' id="' + uid(h[2]) + '">' + inline(h[2]) + "</" + tag + ">");
        i++; continue;
      }

      if (/^---+\s*$/.test(line)) { html.push('<hr class="md-rule">'); i++; continue; }

      if (/^>/.test(line)) {
        var q = [];
        while (i < lines.length && /^>/.test(lines[i])) { q.push(lines[i].replace(/^>\s?/, "")); i++; }
        html.push('<blockquote class="callout safety">' + q.join(" ").split(/\s{2,}|\n/).map(inline).join("<br>") + "</blockquote>");
        continue;
      }

      if (/^\s*\|/.test(line) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
        var head = cells(line);
        i += 2;
        var rows = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) { rows.push(cells(lines[i])); i++; }
        html.push('<div class="md-table" tabindex="0" role="region" aria-label="Table: ' + esc(head[0] || 'data') + ' and ' + (head.length - 1) + ' more columns, scrollable"><table><thead><tr>' + head.map(function (c) { return '<th scope="col">' + (c.trim() ? inline(c) : '<span class="sr-only">Item</span>') + "</th>"; }).join("") + "</tr></thead><tbody>" +
          rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + inline(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>");
        continue;
      }

      if (/^\s*- \[[ xX]\] /.test(line)) {
        var tasks = [];
        while (i < lines.length && /^\s*- \[[ xX]\] /.test(lines[i])) {
          tasks.push(lines[i].replace(/^\s*- \[[ xX]\] /, ""));
          i++;
        }
        html.push('<ul class="md-tasks">' + tasks.map(function (t) {
          return '<li><label class="opt"><input type="checkbox" class="md-task" data-i="' + (taskIndex++) + '"> <span>' + inline(t) + "</span></label></li>";
        }).join("") + "</ul>");
        continue;
      }

      if (/^\s*- /.test(line)) {
        var ul = [];
        while (i < lines.length && /^\s*- /.test(lines[i])) { ul.push(lines[i].replace(/^\s*- /, "")); i++; }
        html.push("<ul>" + ul.map(function (t) { return "<li>" + inline(t) + "</li>"; }).join("") + "</ul>");
        continue;
      }

      if (/^\s*\d+\. /.test(line)) {
        var ol = [];
        while (i < lines.length && /^\s*\d+\. /.test(lines[i])) { ol.push(lines[i].replace(/^\s*\d+\. /, "")); i++; }
        html.push("<ol>" + ol.map(function (t) { return "<li>" + inline(t) + "</li>"; }).join("") + "</ol>");
        continue;
      }

      var para = [];
      while (i < lines.length && lines[i].trim() && !(opts.noHeadings ? /^(---+\s*$|>|\s*\||\s*- |\s*\d+\. )/ : /^(#{1,3}\s|---+\s*$|>|\s*\||\s*- |\s*\d+\. )/).test(lines[i])) { para.push(lines[i]); i++; }
      html.push("<p>" + inline(para.join(" ")) + "</p>");
    }
    return { html: html.join("\n"), tasks: taskIndex };
  }

  root.ZDMarkdown = { render: render, inline: inline };
})(typeof window !== "undefined" ? window : globalThis);
