(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.BENITEZHDataStudio = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function parseCSV(input) {
    const source = String(input == null ? "" : input).replace(/^\uFEFF/, "");
    if (!source.trim()) throw new Error("The CSV file is empty.");
    const rows = [];
    let row = [], cell = "", quoted = false;
    for (let i = 0; i < source.length; i += 1) {
      const char = source[i];
      if (quoted) {
        if (char === '"' && source[i + 1] === '"') { cell += '"'; i += 1; }
        else if (char === '"') quoted = false;
        else cell += char;
      } else if (char === '"' && cell.length === 0) quoted = true;
      else if (char === ",") { row.push(cell); cell = ""; }
      else if (char === "\n" || char === "\r") {
        row.push(cell); cell = "";
        if (row.some(value => value.trim() !== "")) rows.push(row);
        row = [];
        if (char === "\r" && source[i + 1] === "\n") i += 1;
      } else cell += char;
    }
    if (quoted) throw new Error("The CSV contains an unclosed quoted field.");
    row.push(cell);
    if (row.some(value => value.trim() !== "")) rows.push(row);
    if (rows.length < 2) throw new Error("Add a header row and at least one data row.");
    const rawHeaders = rows.shift().map((value, index) => value.trim() || "Column " + (index + 1));
    const seen = new Map();
    const headers = rawHeaders.map(header => {
      const count = (seen.get(header) || 0) + 1;
      seen.set(header, count);
      return count === 1 ? header : header + " (" + count + ")";
    });
    const records = rows.map(values => {
      const record = {};
      headers.forEach((header, index) => { record[header] = (values[index] == null ? "" : values[index]).trim(); });
      return record;
    }).filter(record => Object.values(record).some(value => value !== ""));
    if (!records.length) throw new Error("No usable data rows were found.");
    return { headers, rows: records };
  }

  function numericValue(value) {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    const normalized = String(value == null ? "" : value).trim().replace(/[$€£¥,%\s]/g, "").replace(/,/g, "");
    if (!normalized || !/^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(normalized)) return null;
    const number = Number(normalized);
    return Number.isFinite(number) ? number : null;
  }

  function inferColumns(headers, rows) {
    return headers.map(header => {
      const values = rows.map(row => row[header]).filter(value => value !== "");
      const numericCount = values.filter(value => numericValue(value) !== null).length;
      return { name: header, type: values.length && numericCount / values.length >= 0.8 ? "number" : "text" };
    });
  }

  function aggregateRows(rows, labelField, valueField, limit) {
    if (!Array.isArray(rows) || !rows.length) return [];
    const totals = new Map();
    rows.forEach(row => {
      const label = String(row[labelField] == null || row[labelField] === "" ? "Unspecified" : row[labelField]);
      const value = numericValue(row[valueField]);
      if (value === null) return;
      totals.set(label, (totals.get(label) || 0) + value);
    });
    return Array.from(totals, ([label, value]) => ({ label, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, Math.max(1, Math.min(100, Number(limit) || 12)));
  }

  function summarize(rows, valueField) {
    const values = rows.map(row => numericValue(row[valueField])).filter(value => value !== null);
    if (!values.length) return { count: rows.length, total: null, average: null, maximum: null };
    const total = values.reduce((sum, value) => sum + value, 0);
    return { count: rows.length, total, average: total / values.length, maximum: Math.max(...values) };
  }

  function filterRows(rows, search, field) {
    const query = String(search || "").trim().toLowerCase();
    if (!query) return rows.slice();
    return rows.filter(row => (field ? [row[field]] : Object.values(row))
      .some(value => String(value == null ? "" : value).toLowerCase().includes(query)));
  }

  function toCSV(headers, rows) {
    const quote = value => {
      const text = String(value == null ? "" : value);
      return /[",\r\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
    };
    return [headers.map(quote).join(","), ...rows.map(row => headers.map(header => quote(row[header])).join(","))].join("\r\n");
  }

  return { parseCSV, numericValue, inferColumns, aggregateRows, summarize, filterRows, toCSV };
});
