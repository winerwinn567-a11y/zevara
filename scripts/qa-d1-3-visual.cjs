"use strict";

const { chromium } = require("playwright");

const target = process.env.BENITEZH_PREVIEW_URL || "https://benitezh-git-work-d1-3-identity-taxonomy-20261211-winerwinn.vercel.app";
// Keep this QA source tracked with the D1.3 branch so Vercel creates a fresh, publicly reachable preview after project protection changes.
const viewports = [
  { name: "mobile-320", width: 320, height: 740, isMobile: true },
  { name: "mobile-360", width: 360, height: 800, isMobile: true },
  { name: "mobile-390", width: 390, height: 844, isMobile: true },
  { name: "mobile-430", width: 430, height: 932, isMobile: true },
  { name: "desktop-1280", width: 1280, height: 800, isMobile: false }
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const failures = [];
  const results = [];
  try {
    for (const viewport of viewports) {
      const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height }, isMobile: viewport.isMobile, deviceScaleFactor: 1 });
      const pageErrors = [];
      page.on("pageerror", error => pageErrors.push(error.stack || error.message));
      let response;
      for (let attempt = 1; attempt <= 8; attempt++) {
        try {
          response = await page.goto(target, { waitUntil: "domcontentloaded", timeout: 30000 });
          if (response && response.status() < 500) break;
        } catch (error) {
          if (attempt === 8) failures.push(viewport.name + ": navigation failed: " + error.message);
        }
        await page.waitForTimeout(5000);
      }
      if (!response || response.status() !== 200) failures.push(viewport.name + ": expected HTTP 200, got " + (response ? response.status() : "no response"));
      await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(1200);
      const metrics = await page.evaluate(() => {
        const root = document.documentElement;
        const body = document.body;
        const h1 = document.querySelector("h1");
        const nav = document.querySelector("#zevara-pill-nav-elegant, nav[aria-label], [role=" + JSON.stringify("navigation") + "]");
        const navRect = nav ? nav.getBoundingClientRect() : null;
        const visibleNav = Boolean(navRect && navRect.width > 0 && navRect.height > 0 && getComputedStyle(nav).display !== "none");
        return {
          title: document.title,
          h1: h1 ? h1.innerText.trim().slice(0, 120) : null,
          viewportWidth: innerWidth,
          documentWidth: Math.max(root.scrollWidth, body ? body.scrollWidth : 0),
          documentHeight: Math.max(root.scrollHeight, body ? body.scrollHeight : 0),
          horizontalOverflow: Math.max(root.scrollWidth, body ? body.scrollWidth : 0) > innerWidth + 1,
          visibleNav,
          bodyTextLength: body ? body.innerText.trim().length : 0,
          linkCount: document.querySelectorAll("a[href]").length,
          viewportMeta: Boolean(document.querySelector('meta[name="viewport"]'))
        };
      });
      if (!metrics.title.includes("BENITEZH")) failures.push(viewport.name + ": page title does not identify BENITEZH");
      if (!metrics.h1) failures.push(viewport.name + ": missing H1");
      if (metrics.horizontalOverflow) failures.push(viewport.name + ": horizontal overflow (" + metrics.documentWidth + "px > " + metrics.viewportWidth + "px)");
      if (!metrics.visibleNav) failures.push(viewport.name + ": no visible navigation");
      if (!metrics.viewportMeta) failures.push(viewport.name + ": missing responsive viewport metadata");
      if (metrics.linkCount < 3) failures.push(viewport.name + ": too few navigable links (" + metrics.linkCount + ")");
      if (metrics.bodyTextLength < 100) failures.push(viewport.name + ": page content appears unexpectedly empty");
      if (pageErrors.length) failures.push(viewport.name + ": uncaught browser errors: " + pageErrors.join(" | "));
      results.push({ viewport: viewport.name, status: response ? response.status() : null, ...metrics, pageErrors });
      await page.close();
    }
  } finally {
    await browser.close();
  }
  console.log("BENITEZH D1.3 responsive browser QA");
  console.log(JSON.stringify({ target, results, failures }, null, 2));
  if (failures.length) process.exitCode = 1;
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
