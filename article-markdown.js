(function(root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.renderZevaraMarkdown = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function() {
  'use strict';
  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, function(char) {
      return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char];
    });
  }
  function renderInline(value) {
    var text = escapeHtml(value), links = [];
    text = text.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, function(_, label, url) {
      var token = '\u0000LINK' + links.length + '\u0000';
      links.push('<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + '</a>');
      return token;
    });
    text = text.replace(/(^|\s)(https?:\/\/[^\s<]+)/g, function(_, prefix, url) {
      var clean = url.replace(/[.,;:!?]+$/, '');
      return prefix + '<a href="' + clean + '" target="_blank" rel="noopener noreferrer">' + clean + '</a>' + url.slice(clean.length);
    });
    text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
    return text.replace(/\u0000LINK(\d+)\u0000/g, function(_, n) { return links[Number(n)] || ''; });
  }
  function renderZevaraMarkdown(source) {
    var lines = String(source ?? '').replace(/\r\n?/g, '\n').split('\n');
    var output = [], paragraph = [], listType = null, listItems = [];
    function flushParagraph() {
      if (paragraph.length) { output.push('<p>' + renderInline(paragraph.join(' ')) + '</p>'); paragraph = []; }
    }
    function flushList() {
      if (listType) {
        output.push('<' + listType + '>' + listItems.map(function(item) { return '<li>' + renderInline(item) + '</li>'; }).join('') + '</' + listType + '>');
        listType = null; listItems = [];
      }
    }
    function flush() { flushParagraph(); flushList(); }
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) { flush(); continue; }
      if (i + 1 < lines.length && line.indexOf('|') >= 0 && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1])) {
        flush();
        var headers = line.replace(/^\||\|$/g, '').split('|').map(function(v) { return v.trim(); });
        i += 2; var rows = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) {
          rows.push(lines[i].trim().replace(/^\||\|$/g, '').split('|').map(function(v) { return v.trim(); })); i++;
        }
        i--;
        output.push('<table><thead><tr>' + headers.map(function(v) { return '<th>' + renderInline(v) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          rows.map(function(row) { return '<tr>' + headers.map(function(_, n) { return '<td>' + renderInline(row[n] || '') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>');
        continue;
      }
      var heading = line.match(/^(#{1,6})\s+(.+)$/);
      if (heading) { flush(); var level = heading[1].length; output.push('<h' + level + '>' + renderInline(heading[2]) + '</h' + level + '>'); continue; }
      if (/^(---+|\*\*\*+|___+)$/.test(line)) { flush(); output.push('<hr>'); continue; }
      var quote = line.match(/^>\s?(.*)$/);
      if (quote) { flush(); output.push('<blockquote><p>' + renderInline(quote[1]) + '</p></blockquote>'); continue; }
      var unordered = line.match(/^[-*+]\s+(.+)$/), ordered = line.match(/^\d+[.)]\s+(.+)$/);
      if (unordered || ordered) {
        flushParagraph(); var nextType = unordered ? 'ul' : 'ol';
        if (listType && listType !== nextType) flushList();
        listType = nextType; listItems.push((unordered || ordered)[1]); continue;
      }
      flushList(); paragraph.push(line);
    }
    flush();
    return output.join('\n');
  }
  return renderZevaraMarkdown;
});
