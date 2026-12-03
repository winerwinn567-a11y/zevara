import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../marketplace/index.html", import.meta.url), "utf8");

test("marketplace clearly identifies its preview status", () => {
  assert.match(html, /Preview only/i);
  assert.match(html, /No payments or purchases are processed/i);
});

test("marketplace supports both approved seller classes", () => {
  assert.match(html, /software companies and authorized vendors/i);
  assert.match(html, /independent creators/i);
});

test("marketplace communicates trust and compliance controls", () => {
  for (const phrase of ["Seller verification", "Original-work rights", "Report a listing", "Refund and dispute policy"]) {
    assert.ok(html.includes(phrase), `Missing compliance control: ${phrase}`);
  }
});

test("no fake purchase flow or payment collection is exposed", () => {
  assert.doesNotMatch(html, /name=["']card(number|_number)|name=["']cvv|stripe\.confirmCardPayment/i);
  assert.match(html, /Transactions are not enabled/i);
});

test("public software listings show a dedicated Visit Official Website link", () => {
  assert.match(html, /id=["']product-list["']/);
  assert.match(html, /\/api\/marketplace\/products/);
  assert.match(html, /Visit Official Website/);
  assert.match(html, /target\s*=\s*["']_blank["']/);
  assert.match(html, /rel\s*=\s*["']noopener noreferrer["']/);
});

test("product cards are rendered from the approved catalog without inventing sample offers", () => {
  assert.match(html, /marketplace-products-status/);
  assert.match(html, /official_website_url/);
  assert.match(html, /textContent/);
});


test("live catalog renders official-site links safely and rejects non-HTTPS destinations", async () => {
  class FakeElement {
    constructor(tag) {
      this.tag = tag;
      this.children = [];
      this.dataset = {};
      this.listeners = {};
      this.hidden = false;
      this.textContent = "";
      this.value = "";
    }
    addEventListener(name, callback) { this.listeners[name] = callback; }
    querySelectorAll() { return []; }
    querySelector() { return null; }
    append(...items) { this.children.push(...items); }
    replaceChildren(...items) { this.children = items; }
    setAttribute() {}
  }

  async function render(officialWebsiteUrl) {
    const ids = ["market-search", "category-grid", "search-button", "product-list", "marketplace-products-status"];
    const elements = Object.fromEntries(ids.map(id => [id, new FakeElement(id)]));
    const document = {
      getElementById: id => elements[id],
      querySelectorAll: () => [],
      createElement: tag => new FakeElement(tag)
    };
    const fetch = async () => ({
      ok: true,
      json: async () => ({
        products: [{
          title: "<img src=x onerror=alert(1)>",
          description: "A verified catalog item.",
          product_type: "software",
          official_website_url: officialWebsiteUrl,
          price_minor: 1200,
          currency: "USD",
          seller: { display_name: "Verified Vendor" }
        }]
      })
    });
    const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
    new Function("document", "fetch", scripts[scripts.length - 1][1])(document, fetch);
    await new Promise(resolve => setImmediate(resolve));
    return elements;
  }

  const safe = await render("https://vendor.example/");
  const card = safe["product-list"].children[0];
  assert.ok(card, "A valid HTTPS listing should render");
  assert.equal(card.children[1].textContent, "<img src=x onerror=alert(1)>");
  const link = card.children.at(-1);
  assert.equal(link.textContent, "Visit Official Website");
  assert.equal(link.href, "https://vendor.example/");
  assert.equal(link.target, "_blank");
  assert.equal(link.rel, "noopener noreferrer");

  const unsafe = await render("javascript:alert(1)");
  assert.equal(unsafe["product-list"].children.length, 0);
});
