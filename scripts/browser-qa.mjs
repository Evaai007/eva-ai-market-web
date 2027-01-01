import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer-core";

const baseUrl = String(process.env.BASE_URL || "").replace(/\/$/, "");
if (!baseUrl) throw new Error("Set BASE_URL to a Cloudflare Preview URL before running browser QA.");
const baseHost = new URL(baseUrl).hostname.toLowerCase();
if (baseHost === "aicloudmarket.shop" || baseHost.endsWith(".aicloudmarket.shop")) {
  throw new Error("Browser QA is restricted to a Cloudflare Preview URL, never the live production domain.");
}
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
      brand: document.querySelector(".brand")?.innerText || "",
      leftRailVisible: getComputedStyle(document.querySelector(".eva-desktop-left") || document.body).display !== "none" && Boolean(document.querySelector(".eva-desktop-left")?.getClientRects().length),
      rightRailVisible: getComputedStyle(document.querySelector(".eva-desktop-right") || document.body).display !== "none" && Boolean(document.querySelector(".eva-desktop-right")?.getClientRects().length)
    };
  });
  assert.ok(metrics.appWidth > 0, "Homepage app shell is visible");
  assert.ok(metrics.documentWidth <= width + 2, `Horizontal overflow at ${width}px: ${metrics.documentWidth}px`);
  if (width >= 1180) {
    assert.ok(metrics.appWidth > 430, "Desktop layout expands beyond the mobile canvas");
    assert.equal(metrics.leftRailVisible, true, "Desktop left navigation rail is visible");
    assert.equal(metrics.rightRailVisible, true, "Desktop wallet and quick-access rail is visible");
  } else {
    assert.equal(metrics.leftRailVisible, false, "Desktop left rail stays hidden on mobile/tablet widths");
    assert.equal(metrics.rightRailVisible, false, "Desktop right rail stays hidden on mobile/tablet widths");
  }
  await page.screenshot({ path: path.join(evidenceDir, `${name}.png`), fullPage: true });
  console.log(`PASS viewport ${width}x${height}: ${JSON.stringify(metrics)}`);
}

try {
  const page = await browser.newPage();
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("console", message => {
    const source = message.location()?.url || "";
    if (message.type() === "error" && source.startsWith(baseUrl)) {
      pageErrors.push(message.text());
    }
  });
  page.on("requestfailed", request => {
    try {
      if (new URL(request.url()).origin === new URL(baseUrl).origin) {
        pageErrors.push("First-party request failed: " + request.url() + " (" + (request.failure()?.errorText || "unknown") + ")");
      }
    } catch {}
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

  const health = await page.evaluate(async () => {
    const response = await fetch("/api/health", { cache: "no-store" });
    const body = await response.json();
    return { status: response.status, ok: body.ok, checks: body.checks, integrations: body.integrations };
  });
  assert.equal(health.status, 200, "Core service health endpoint responds successfully");
  assert.equal(health.ok, true, "Core storefront and Supabase health checks pass");
  assert.equal(health.checks?.supabaseReachable, true, "Supabase is reachable");
  assert.equal(health.checks?.storeTableReachable, true, "Store catalog table is reachable");
  console.log("PASS core service health; optional integration readiness is reported separately");

  const publicConfig = await page.evaluate(async () => {
    const response = await fetch("/api/config", { cache: "no-store" });
    const body = await response.json();
    return { status: response.status, hasUrl: Boolean(body.url), hasAnonKey: Boolean(body.anonKey), body };
  });
  assert.equal(publicConfig.status, 200, "Public frontend configuration endpoint responds");
  assert.ok(publicConfig.hasUrl && publicConfig.hasAnonKey, "Public Supabase URL and anon key are configured");
  for (const key of ["serviceRoleKey", "service_role_key", "SUPABASE_SERVICE_ROLE_KEY", "SUPABASE_SECRET_KEY"]) {
    assert.equal(Object.prototype.hasOwnProperty.call(publicConfig.body, key), false, "Private backend secret is never exposed in /api/config");
  }
  console.log("PASS public configuration contains no service-role secret");

  const routes = [
    ["/products.html", "Products"],
    ["/categories.html", "Categories"],
    ["/cloud-config.html", "Cloud configuration"],
    ["/checkout.html", "Checkout"],
    ["/dashboard.html", "Customer dashboard"],
    ["/order-success.html", "Order success"],
    ["/login.html", "Login"],
    ["/cart.html", "Cart"],
    ["/orders.html", "Orders"],
    ["/profile.html", "Profile"],
    ["/deposit.html", "Deposit"],
    ["/deposit-history.html", "Deposit history"],
    ["/favorites.html", "Favorites"],
    ["/notifications.html", "Notifications"],
    ["/my-products.html", "My products"],
    ["/support.html", "Support"],
    ["/api-docs.html", "API docs"],
    ["/forgot-password.html", "Forgot password"],
    ["/signup.html", "Signup"],
    ["/reset-password.html", "Reset password"]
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

  await page.goto(baseUrl + "/signup.html", { waitUntil: "domcontentloaded" });
  const signupFields = await page.evaluate(() => ({
    email: Boolean(document.querySelector('input[type="email"]')),
    password: Boolean(document.querySelector('input[type="password"]')),
    submit: Boolean(document.querySelector('#form button[type="submit"]'))
  }));
  assert.ok(signupFields.email && signupFields.password && signupFields.submit, "Signup form exposes email, password, and submit controls");
  console.log("PASS signup form fields; no account was created");

  const directProduct = await page.evaluate(async () => {
    const response = await fetch("/api/store", { cache: "no-store" });
    const body = await response.json();
    const products = Array.isArray(body.products) ? body.products : [];
    return products.find(p =>
      String(p.purchase_mode || "balance").toLowerCase() === "balance" &&
      (p.unlimited_stock === true || Number(p.stock) > 0) &&
      !/(aws|cloud|gcp|azure|vps|gpu)/i.test(String(p.name || "") + " " + String(p.category || ""))
    ) || null;
  });
  assert.ok(directProduct, "Catalog has at least one in-stock, directly purchasable non-cloud product");
  await page.goto(baseUrl + "/product.html?id=" + encodeURIComponent(directProduct.id), { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#buyNow", { timeout: 15000 });
  await page.waitForFunction(() => {
    const name = document.querySelector("#pName")?.textContent || "";
    return name && !/Loading product/i.test(name);
  }, { timeout: 15000 });
  const detailCartButton = await page.$("#addToCart");
  assert.ok(detailCartButton, "Product detail exposes an Add to Cart action");
  await page.click("#addToCart");
  const detailCartSaved = await page.evaluate(id => {
    const items = JSON.parse(localStorage.getItem("eva-cart-v1") || "[]");
    return Array.isArray(items) && items.some(item => String(item.id) === String(id));
  }, directProduct.id);
  assert.ok(detailCartSaved, "Product detail Add to Cart persists the selected live product");
  const detailBuyEnabled = await page.$eval("#buyNow", button => !button.disabled);
  assert.ok(detailBuyEnabled, "In-stock product detail has an enabled Buy Now action");
  await page.click("#buyNow");
  assert.ok(new URL(page.url()).pathname === "/checkout.html", "Buy Now opens checkout");
  await page.waitForFunction(() => {
    const name = document.querySelector("#coName")?.textContent || "";
    return name && !/Loading product/i.test(name);
  }, { timeout: 15000 });
  const checkoutReady = await page.evaluate(() => ({
    product: document.querySelector("#coName")?.textContent || "",
    payDisabled: document.querySelector("#payNow")?.disabled
  }));
  assert.ok(checkoutReady.product, "Checkout displays the selected live product");
  assert.equal(checkoutReady.payDisabled, true, "Checkout requires terms acceptance before payment");
  console.log("PASS product detail → checkout; payment was not submitted");

  await page.goto(baseUrl + "/products.html", { waitUntil: "domcontentloaded" });
  await page.waitForSelector(".cart-add", { timeout: 15000 });
  const cartProductId = await page.$eval(".cart-add", button => button.dataset.cartId);
  await page.click(".cart-add");
  const cartSaved = await page.evaluate(id => {
    const items = JSON.parse(localStorage.getItem("eva-cart-v1") || "[]");
    return Array.isArray(items) && items.some(item => String(item.id) === String(id));
  }, cartProductId);
  assert.ok(cartSaved, "Add to Cart persists the selected live product");
  await page.goto(baseUrl + "/cart.html", { waitUntil: "domcontentloaded" });
  await page.waitForSelector(".item .buy", { timeout: 10000 });
  console.log("PASS catalog → cart; no purchase was submitted");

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
