(function (root, factory) {
  const renderMarkdown = factory();
  if (typeof module === "object" && module.exports) module.exports = renderMarkdown;
  if (root) root.zevaraRenderMarkdown = renderMarkdown;
})(typeof window !== "undefined" ? window : globalThis, function () {
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function isLikelyAffiliateUrl(value) {
    try {
      const url = new URL(String(value || "").replace(/&amp;/g, "&"));
      if (url.protocol !== "https:") return false;
      const host = url.hostname.toLowerCase();
      if (host === "try.activecampaign.com" || host === "try.getresponsetoday.com") return true;
      if (host === "systeme.io" && url.searchParams.has("sa")) return true;
      const affiliateParams = ["sa", "aff", "aff_id", "affiliate", "affiliate_id", "partner_id", "irclickid", "clickid", "via"];
      if (affiliateParams.some((name) => url.searchParams.has(name))) return true;
      if (/affiliate|partner|referral/i.test(url.pathname) && url.pathname !== "/") return true;
      return /^(affiliate|partner)$/i.test(url.searchParams.get("utm_medium") || "");
    } catch {
      return false;
    }
  }

  function renderInline(value, affiliateUrls) {
    let text = escapeHtml(value);
    const makeLink = (href, label) => {
      const normalizedHref = href.replace(/&amp;/g, "&");
      const isExternal = /^https?:\\/\\//i.test(normalizedHref);
      let isAffiliate = false;
      try {
        const parsedUrl = new URL(normalizedHref, "https://zevara.invalid");
        isAffiliate = isExternal && affiliateUrls.has(parsedUrl.href);
      } catch {}
      isAffiliate = isAffiliate || isLikelyAffiliateUrl(normalizedHref);
      const visibleLabel = isAffiliate && !/\\[Ad\\]\\s*$/i.test(label) ? label + " [Ad]" : label;
      const rel = isAffiliate ? "nofollow sponsored noopener noreferrer" : "noopener noreferrer";
      const target = isExternal ? ' target="_blank"' : "";
      return '<a href="' + href + '"' + target + (isExternal ? ' rel="' + rel + '"' : "") + '>' + visibleLabel + "</a>";
    };
    const code = [];
    text = text.replace(/`([^`]+)`/g, (_, body) => {
      const token = `\u0000CODE${code.length}\u0000`;
      code.push(`<code>${body}</code>`);
      return token;
    });
    text = text.replace(/\\[([^\\]]+)\\]\\(((?:https?:\\/\\/|\\/(?!\\/))[^\\s)]+)\\)/g,
      (_, label, href) => makeLink(href, label));
    text = text.replace(/(^|[\s(])((?:https?):\/\/[^\s<]+)/g,
      (_, prefix, href) => prefix + makeLink(href, href));
    text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    text = text.replace(/~~(.+?)~~/g, "<del>$1</del>");
    text = text.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>");
    text = text.replace(/\u0000CODE(\d+)\u0000/g, (_, index) => code[Number(index)] || "");
    return text;
  }

  function isTableSeparator(line) {
    return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
  }

  function splitTableRow(line) {
    return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
  }

  function renderMarkdown(markdown, options) {
    const affiliateUrls = new Set();
    const declaredAffiliateUrls = Array.isArray(options?.affiliateUrls) ? options.affiliateUrls : [];
    declaredAffiliateUrls.forEach((value) => {
      try {
        const url = new URL(String(value || ""));
        if (url.protocol === "https:") affiliateUrls.add(url.href);
      } catch {}
    });
    const lines = String(markdown || "").replace(/\r\n?/g, "\n").split("\n");
    const output = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i += 1; continue; }

      if (/^\s*```/.test(line)) {
        const language = line.trim().slice(3).trim();
        i += 1;
        const codeLines = [];
        while (i < lines.length && !/^\s*```/.test(lines[i])) codeLines.push(lines[i++]);
        if (i < lines.length) i += 1;
        const languageClass = /^[a-z0-9_-]+$/i.test(language) ? ` class="language-${language}"` : "";
        output.push(`<pre><code${languageClass}>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
        continue;
      }

      if (i + 1 < lines.length && line.includes("|") && isTableSeparator(lines[i + 1])) {
        const headers = splitTableRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].includes("|") && lines[i].trim()) rows.push(splitTableRow(lines[i++]));
        output.push('<div class="article-table-wrap"><table><thead><tr>' +
          headers.map((cell) => `<th>${renderInline(cell, affiliateUrls)}</th>`).join("") +
          "</tr></thead><tbody>" +
          rows.map((row) => "<tr>" + headers.map((_, index) => `<td>${renderInline(row[index] || "", affiliateUrls)}</td>`).join("") + "</tr>").join("") +
          "</tbody></table></div>");
        continue;
      }

      const heading = line.match(/^\s*(#{1,6})\s+(.+?)\s*#*\s*$/);
      if (heading) {
        const level = heading[1].length;
        output.push(`<h${level}>${renderInline(heading[2], affiliateUrls)}</h${level}>`);
        i += 1;
        continue;
      }

      if (/^\s*(---+|\*\s*\*\s*\*|___+)\s*$/.test(line)) {
        output.push("<hr>");
        i += 1;
        continue;
      }

      if (/^\s*>/.test(line)) {
        const quote = [];
        while (i < lines.length && /^\s*>/.test(lines[i])) quote.push(lines[i++].replace(/^\s*>\s?/, ""));
        output.push(`<blockquote><p>${renderInline(quote.join(" "), affiliateUrls)}</p></blockquote>`);
        continue;
      }

      const unordered = line.match(/^\s*[-*+]\s+(.+)/);
      const ordered = line.match(/^\s*\d+[.)]\s+(.+)/);
      if (unordered || ordered) {
        const isOrdered = Boolean(ordered);
        const tag = isOrdered ? "ol" : "ul";
        const pattern = isOrdered ? /^\s*\d+[.)]\s+(.+)/ : /^\s*[-*+]\s+(.+)/;
        const items = [];
        while (i < lines.length) {
          const match = lines[i].match(pattern);
          if (!match) break;
          items.push(`<li>${renderInline(match[1], affiliateUrls)}</li>`);
          i += 1;
        }
        output.push(`<${tag}>${items.join("")}</${tag}>`);
        continue;
      }

      const paragraph = [];
      while (i < lines.length && lines[i].trim()) {
        if (paragraph.length && (/^\s*(#{1,6}\s|```|>|[-*+]\s+|\d+[.)]\s+)/.test(lines[i]) ||
          (i + 1 < lines.length && lines[i].includes("|") && isTableSeparator(lines[i + 1])))) break;
        paragraph.push(lines[i]);
        i += 1;
      }
      if (paragraph.length) output.push(`<p>${renderInline(paragraph.join(" "), affiliateUrls)}</p>`);
    }

    return output.join("\n");
  }

  return renderMarkdown;
});
