import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer-core";

const baseUrl = (process.env.BASE_URL || "https://aicloudmarket.shop").replace(/\/$/, "");
const accountId = process.env.CF_ACCOUNT_ID;
const apiToken = process.env.CF_API_TOKEN;

if (!accountId || !apiToken) {
  throw new Error("Set CF_ACCOUNT_ID and CF_API_TOKEN (Browser Run API token) before running browser QA.");
}

const endpoint = `wss://api.cloudflare.com/client/v4/accounts/${accountId}/browser-run/devtools/browser?keep_alive=600000`;
const browser = await puppeteer.connect({
  browserWSEndpoint: endpoint,
  headers: { Authorization: `Bearer ${apiToken}` }
});

const evidenceDir = path.resolve("test-results");
await fs.mkdir(evidenceDir, { recursive: true });
const failures = [];
const pageErrors = [];

async function checkViewport(page, width, height, name) {
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  const response = await page.goto(baseUrl + "/", { waitUntil: "domcontentloaded", timeout: 60000 });
  assert.equal(response?.status(), 200, `Homepage returned HTTP ${response?.status()}`);
  await page.waitForSelector("#homeProducts", { timeout: 15000 });
  await new Promise(resolve => setTimeout(resolve, 900));
  const metrics = await page.evaluate(() => {
    const app = document.querySelector(".app");
    return {
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      appWidth: app?.getBoundingClientRect().width || 0,
      title: document.title,
      brand: document.querySelector(".brand")?.innerText || ""
    };
  });
  assert.ok(metrics.appWidth > 0, "Homepage app shell is visible");
  assert.ok(metrics.documentWidth <= width + 2, `Horizontal overflow at ${width}px: ${metrics.documentWidth}px`);
  if (width >= 1024) assert.ok(metrics.appWidth > 430, "Desktop layout expands beyond the mobile canvas");
  await page.screenshot({ path: path.join(evidenceDir, `${name}.png`), fullPage: true });
  console.log(`PASS viewport ${width}x${height}: ${JSON.stringify(metrics)}`);
}

try {
  const page = await browser.newPage();
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error") pageErrors.push(message.text());
  });

  await checkViewport(page, 390, 844, "home-390");
  await checkViewport(page, 414, 896, "home-414");
  await checkViewport(page, 430, 932, "home-430");
  await checkViewport(page, 1440, 1000, "home-desktop");

  const store = await page.evaluate(async () => {
    const response = await fetch("/api/store", { cache: "no-store" });
    const body = await response.json();
    return { status: response.status, count: Array.isArray(body.products) ? body.products.length : 0 };
  });
  assert.equal(store.status, 200, "Public catalog API responds successfully");
  assert.ok(store.count > 0, "Public catalog contains real products");
  console.log(`PASS public catalog: ${store.count} products`);

  const routes = [
    ["/products.html", "Products"],
    ["/categories.html", "Categories"],
    ["/login.html", "Login"],
    ["/cart.html", "Cart"],
    ["/checkout.html", "Checkout"],
    ["/orders.html", "Orders"],
    ["/profile.html", "Profile"]
  ];
  for (const [route, label] of routes) {
    const response = await page.goto(baseUrl + route, { waitUntil: "domcontentloaded", timeout: 60000 });
    assert.ok(response && response.status() < 400, `${label} route returned HTTP ${response?.status()}`);
    console.log(`PASS route ${route}: HTTP ${response.status()}`);
  }

  await page.goto(baseUrl + "/login.html", { waitUntil: "domcontentloaded" });
  const authFields = await page.evaluate(() => ({
    email: Boolean(document.querySelector('input[type="email"], input[name="email"]')),
    password: Boolean(document.querySelector('input[type="password"]'))
  }));
  assert.ok(authFields.email && authFields.password, "Login page exposes email and password fields");
  console.log("PASS login form fields");

  if (pageErrors.length) {
    failures.push(...pageErrors.map(error => "Browser console/page error: " + error));
  }
} catch (error) {
  failures.push(error.stack || error.message || String(error));
  try {
    const pages = await browser.pages();
    if (pages[0]) await pages[0].screenshot({ path: path.join(evidenceDir, "failure.png"), fullPage: true });
  } catch {}
} finally {
  await browser.close().catch(() => {});
}

if (failures.length) {
  console.error(failures.join("\n\n"));
  process.exitCode = 1;
} else {
  console.log("Browser QA passed. No purchase, deposit, account mutation, or production deployment was performed.");
}
