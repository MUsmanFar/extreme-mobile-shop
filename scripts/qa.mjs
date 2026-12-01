import assert from "node:assert/strict";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const base = process.env.QA_BASE_URL || "http://127.0.0.1:3000";
const directory = path.resolve("qa/screenshots");
mkdirSync(directory, { recursive: true });
const executablePath = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((file) => file && existsSync(file));
const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ["--disable-background-networking"],
});
const results = [],
  errors = [],
  metrics = [];
const forbidden = [];
async function test(name, fn) {
  try {
    await fn();
    results.push({ name, pass: true });
    console.log("PASS", name);
  } catch (error) {
    results.push({ name, pass: false, error: String(error) });
    console.error("FAIL", name, String(error));
  }
}
async function prepare(width, height, reduce = false) {
  const touch = width < 700 || (width < 960 && width > height);
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    reducedMotion: reduce ? "reduce" : "no-preference",
    isMobile: touch,
    hasTouch: touch,
  });
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (
      ["http:", "https:"].includes(url.protocol) &&
      url.origin !== new URL(base).origin
    ) {
      forbidden.push(url.hostname);
      return route.abort();
    }
    return route.continue();
  });
  await ctx.addInitScript(() => {
    window.__qaVitals = { cls: 0, lcp: 0, inp: 0 };
    for (const [type, handle] of [
      [
        "layout-shift",
        (e) => {
          if (!e.hadRecentInput) window.__qaVitals.cls += e.value;
        },
      ],
      [
        "largest-contentful-paint",
        (e) => {
          window.__qaVitals.lcp = e.startTime;
        },
      ],
      [
        "event",
        (e) => {
          if (e.interactionId)
            window.__qaVitals.inp = Math.max(window.__qaVitals.inp, e.duration);
        },
      ],
    ]) {
      try {
        new PerformanceObserver((list) =>
          list.getEntries().forEach(handle),
        ).observe({ type, buffered: true, durationThreshold: 16 });
      } catch {}
    }
  });
  const page = await ctx.newPage();
  if (reduce) {
    await page.addInitScript(() => {
      const getContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        if (/webgl/i.test(type)) return null;
        return getContext.call(this, type, ...args);
      };
    });
  }
  page.setDefaultTimeout(12000);
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("404"))
      errors.push(m.text());
  });
  return { page, ctx };
}
async function visit(page, route) {
  const r = await page.goto(base + route, {
    waitUntil: "networkidle",
    timeout: 90000,
  });
  assert.equal(r?.status(), 200);
  await page.evaluate(() => document.fonts.ready);
}
async function screenshot(page, name) {
  await page.screenshot({
    path: path.join(directory, name + ".png"),
    animations: "allow",
  });
}
async function noOverflow(page) {
  const widths = await page.evaluate(() => [
    document.documentElement.clientWidth,
    document.documentElement.scrollWidth,
  ]);
  assert.ok(
    widths[1] <= widths[0] + 1,
    "horizontal overflow " + widths.join("/"),
  );
}
async function settledScroll(page, selector) {
  await page
    .locator(selector)
    .first()
    .evaluate((el) =>
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 75,
        behavior: "instant",
      }),
    );
  await page.waitForTimeout(450);
}
async function loaded(page) {
  await page.waitForFunction(
    () =>
      Array.from(document.images)
        .filter((img) => {
          const b = img.getBoundingClientRect();
          return b.width && b.height && b.bottom > 0 && b.top < innerHeight && b.right > 0 && b.left < innerWidth;
        })
        .every((img) => img.complete && img.naturalWidth > 0),
    {},
    { timeout: 30000 },
  );
}
try {
  for (const [w, h] of [
    [1440, 900],
    [390, 844],
    [1920, 1080],
    [1024, 768],
    [768, 1024],
    [430, 932],
    [375, 812],
  ]) {
    await test("Responsive homepage " + w, async () => {
      const { ctx, page } = await prepare(w, h);
      try {
        await visit(page, "/");
        await loaded(page);
        await noOverflow(page);
        await screenshot(page, "hero-" + w);
        const hero = page.getByRole("heading", { level: 1 });
        assert.match(await hero.innerText(), /Extreme\s*Mobiles/i);
        await page.getByRole("button", { name: "View Display" }).click();
        assert.equal(
          await page
            .getByRole("button", { name: "View Display" })
            .getAttribute("aria-pressed"),
          "true",
        );
        await page.waitForTimeout(200);
        metrics.push({
          width: w,
          ...(await page.evaluate(() => window.__qaVitals)),
        });
        if (w === 1440 || w === 390) {
          const finder = page.locator("#finder");
          assert.equal(await finder.locator(".product-card").count(),33);
          await finder.getByRole("searchbox").fill("iPhone 12 mini");
          assert.equal(await finder.locator(".product-card").count(),1);
          await finder.getByRole("searchbox").fill("");
          assert.equal(await finder.locator(".product-card").count(),33);
          const portrait = page.locator("#story .owner-mat img");
          await portrait.locator("xpath=ancestor::figure").evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
          await portrait.evaluate(image=>image.decode());
          assert.ok(await portrait.evaluate(image=>image.naturalWidth >= 278));
          await page.waitForFunction(()=>{
            const cap=document.querySelector("#story figcaption"), b=cap.getBoundingClientRect();
            return cap.contains(document.elementFromPoint(b.left+b.width/2,b.top+b.height/2));
          });
          await screenshot(page,"owner-story-"+w);
          const studio = page.locator("#iphone-studio");
          assert.ok(await studio.evaluate(el=>el.offsetHeight / innerHeight > 4.3));
          await studio.evaluate((el) => {
            const stage = el.firstElementChild;
            const travel = el.offsetHeight - stage.offsetHeight;
            window.scrollTo(
              0,
              scrollY + el.getBoundingClientRect().top + travel * 0.83,
            );
          });
          await studio
            .getByRole("link", { name: "Explore iPhone Duo" })
            .waitFor();
          await studio.getByRole("button", { name: "Camera close-up" }).click();
          await studio.getByRole("button", { name: "Turn device" }).click();
          const frontImage = studio.locator('img[alt*="front"]');
          await frontImage.waitFor();
          await frontImage.evaluate((image) => image.decode());
          await studio.locator(".studio-pin").evaluate(async (stage) => {
            await Promise.allSettled(stage.getAnimations({ subtree: true }).filter(
              (animation) => animation.effect?.getComputedTiming().endTime !== Infinity,
            ).map((animation) => animation.finished));
          });
          await screenshot(page, "iphone-duo-" + w);
          await studio
            .getByRole("button", { name: "iPhone 18 Pro Max", exact: true })
            .click();
          await studio
            .getByRole("link", { name: "Explore iPhone 18 Pro Max" })
            .waitFor();
          await studio
            .getByRole("button", { name: "iPhone 18 Pro", exact: true })
            .click();
          await studio
            .getByRole("link", { name: "Explore iPhone 18 Pro", exact: true })
            .waitFor();
          await studio.getByRole("button", { name: "iPhone Duo", exact: true }).click();
          await studio.getByRole("link", { name: "Explore iPhone Duo" }).waitFor();
          await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
          await page.waitForTimeout(600);
        }
        if (w === 1440 || w === 390) {
          const gallery = page.locator("#collection");
          for (const progress of w === 1440 ? [0.15, 0.8, 0.35] : []) {
            await gallery.evaluate((section, fraction) => {
              const strip = section.querySelector(".rail");
              scrollTo({ top: scrollY + section.getBoundingClientRect().top + fraction * (strip.scrollWidth-strip.clientWidth), behavior: "instant" });
            }, progress);
            await page.waitForFunction((target) => {
              const strip = document.querySelector("#collection .rail");
              const stage = document.querySelector("#collection .collection-sticky");
              return Math.abs(strip.scrollLeft / (strip.scrollWidth-strip.clientWidth) - target) < .025 && Math.abs(stage.getBoundingClientRect().top) < 2;
            }, progress);
          }
          if (w === 390) {
            const strip = gallery.locator(".rail");
            await strip.evaluate(el => el.scrollIntoView({block: "center", behavior: "instant"}));
            assert.ok(!(await gallery.evaluate(el => el.classList.contains("is-pinned"))));
            const pageTop = await page.evaluate(() => scrollY);
            const before = await strip.evaluate((el) => el.scrollLeft);
            const box = await strip.boundingBox();
            const client = await page.context().newCDPSession(page);
            const y = Math.round(box.y + box.height / 2);
            await client.send("Input.dispatchTouchEvent", {type:"touchStart", touchPoints:[{x:285,y}]});
            for (const x of [265,230,190,145,95]) {
              await client.send("Input.dispatchTouchEvent", {type:"touchMove", touchPoints:[{x,y}]});
            }
            await client.send("Input.dispatchTouchEvent", {type:"touchEnd", touchPoints:[]});
            await client.detach();
            await page.waitForFunction((value) => document.querySelector("#collection .rail").scrollLeft > value + 75, before);
            assert.ok(Math.abs(await page.evaluate(() => scrollY) - pageTop) < 3, "Horizontal swipe moved the page vertically");
          }
          await gallery.getByRole("button", {name:"Box-packed",exact:true}).click();
          await page.waitForFunction(() => document.querySelector("#collection .gallery-index button:last-child").getAttribute("aria-pressed") === "true");
          await page.locator("#iphone-library .family-nav button").last().click();
          await page.locator(".model-links").getByRole("link",{name:"iPhone 12 mini",exact:true}).waitFor();
          await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
          await page.waitForTimeout(600);
        }
        if (w === 1440) {
          await page.getByRole("button", { name: "View Finish" }).click();
          await page.waitForSelector(".arrival.motion-active");
          const length = await page
            .locator(".arrival")
            .evaluate((el) => el.offsetHeight - innerHeight);
          await page.evaluate((y) => scrollTo(0, y), length);
          await page.waitForTimeout(550);
          await page.waitForFunction(() => document.querySelector(".scene-controls [aria-label='View Display']").getAttribute("aria-pressed") === "true");
          await page.locator(".campaign .scene-2 img").evaluate(image => image.decode());
          await screenshot(page, "campaign-display");
          await page.evaluate(() => scrollTo({top:0, behavior:"instant"}));
          await page.waitForFunction(() => document.querySelector(".scene-controls [aria-label='View Optics']").getAttribute("aria-pressed") === "true");
          await page.getByRole("link", {name:"Our showroom", exact:true}).click();
          await page.waitForURL("**/#showroom");
          for (const [sel, name] of [
            ["#showroom", "showroom"],
            ["#counter", "hotspots"],
            [".device-stage", "signature-device"],
            ["#collection", "collection"],
            ["#finder", "catalogue"],
            [".wholesale", "wholesale"],
            [".community", "community"],
            ["#visit", "location"],
            [".closing", "closing"],
          ]) {
            await settledScroll(page, sel);
            await loaded(page);
            await screenshot(page, name);
          }
          await settledScroll(page, "#counter");
          await page
            .getByRole("button", { name: "Tablet display", exact: true })
            .click();
          await page
            .getByRole("button", { name: "Explore Wholesale trading" })
            .click();
          assert.match(
            await page.locator(".counter-info h3").innerText(),
            /Wholesale/,
          );
          await settledScroll(page, "#collection");
          const left = await page
            .locator(".rail")
            .evaluate((e) => e.scrollLeft);
          await page.getByRole("button", { name: "Next collection" }).click();
          await page.waitForTimeout(850);
          assert.ok(
            (await page.locator(".rail").evaluate((e) => e.scrollLeft)) > left,
          );
        }
        if (w === 390) {
          await page
            .getByRole("button", { name: "Open navigation menu" })
            .click();
          await page
            .locator(".menu-dialog")
            .getByRole("link", { name: "Mobiles", exact: true })
            .click();
          await page.waitForURL("**/mobiles");
          await page
            .getByRole("button", { name: "Filters", exact: true })
            .click();
          await page.locator("#drawer-brand").selectOption("Samsung");
          await page
            .locator(".filter-dialog")
            .getByRole("button", { name: /Show .* devices/ })
            .click();
          assert.equal(await page.locator(".product-card").count(), 1);
          await noOverflow(page);
          await screenshot(page, "mobile-catalogue");
        }
      } finally {
        await ctx.close();
      }
    });
  }
  await test("Footer boundary, touchscreen sections and themed controls", async () => {
    for (const [width, height] of [[320,568],[390,844],[844,390],[1440,900]]) {
      const {ctx,page} = await prepare(width,height);
      try {
        await visit(page,"/");
        const footer = page.getByRole("contentinfo");
        await footer.evaluate(el => window.scrollTo({top: scrollY + el.getBoundingClientRect().top - innerHeight / 3, behavior: "instant"}));
        await page.waitForFunction(() => !document.querySelector(".float-actions"));
        const bounds = await footer.evaluate(el => ({
          top: el.getBoundingClientRect().top,
          closingBottom: document.querySelector(".closing").getBoundingClientRect().bottom,
          scrollbar: getComputedStyle(document.documentElement).scrollbarWidth,
        }));
        assert.ok(Math.abs(bounds.top - bounds.closingBottom) < 2, "Closing section covers the footer");
        assert.equal(bounds.scrollbar,"none");
        await footer.locator(".footer-horizon img").evaluate(image => image.decode());
        const wordmark = footer.getByRole("link",{name:"Extreme Mobiles home"});
        assert.equal(await wordmark.innerText(), "Extreme Mobiles");
        for (const target of [wordmark, footer.getByRole("link",{name:"Back to top"})]) {
          await target.evaluate(el => el.scrollIntoView({block:"center",behavior:"instant"}));
          assert.ok(await target.evaluate(el => {
            const r = el.getBoundingClientRect();
            return el.contains(document.elementFromPoint(r.left + r.width/2,r.top + r.height/2));
          }), "Footer link is obscured");
        }
        if (width === 390 || width === 1440) {
          await footer.evaluate(el => el.scrollIntoView({block:"start",behavior:"instant"}));
          await screenshot(page,"footer-"+width);
        }
        if (width < 960) {
          assert.ok(await page.locator(".chapter-sheet").evaluateAll(els => els.every(el => getComputedStyle(el).position !== "sticky")));
          await noOverflow(page);
        }
        await visit(page,"/compare");
        const select = page.getByLabel("Choose device to compare");
        await select.focus();
        await page.keyboard.press("Enter");
        if (width === 390) await screenshot(page,"comparison-picker-mobile");
        await page.getByRole("option",{name:"iPhone 12 mini",exact:true}).click();
        assert.match(await page.locator(".compare-toolbar").innerText(),/1 of 3/);
        await noOverflow(page);
      } finally { await ctx.close(); }
    }
  });
  await test("Small phone and landscape campaign controls", async () => {
    for (const [width,height] of [[320,568],[844,390]]) {
      const {ctx,page} = await prepare(width,height);
      try {
        await visit(page,"/");
        await noOverflow(page);
        await page.getByRole("button",{name:"View Finish"}).click();
        await page.locator(".campaign .scene-1 img").evaluate(image=>image.decode());
        await page.locator(".campaign .scene-1[data-visible=true]").waitFor();
        assert.equal(await page.locator("#finder .product-card").count(),33);
        await page.getByRole("link",{name:"Find your phone",exact:true}).click();
        await page.waitForURL("**/#finder");
        await noOverflow(page);
        await visit(page,"/about");
        await noOverflow(page);
        await page.locator("#story .owner-mat img").scrollIntoViewIfNeeded();
        await page.locator("#story .owner-mat img").evaluate(image=>image.decode());
      } finally {await ctx.close();}
    }
  });
  const { ctx, page } = await prepare(1440, 900, true);
  await test("Reduced motion, keyboard, header search", async () => {
    await visit(page, "/");
    assert.equal(await page.locator(".motion-active").count(), 0);
    await page.keyboard.press("Tab");
    assert.equal(await page.locator(":focus").innerText(), "Skip to content");
    await page.getByRole("button", { name: "Search devices" }).click();
    await page.keyboard.press("Escape");
    assert.ok(!(await page.locator(".search-dialog").isVisible()));
    await page.getByRole("button", { name: "Search devices" }).click();
    await page.getByLabel("Model or brand", { exact: true }).fill("Pixel");
    await page
      .locator(".search-dialog")
      .getByRole("button", { name: "Search", exact: true })
      .click();
    await page.waitForURL("**/mobiles?q=Pixel");
    assert.equal(await page.locator(".product-card").count(), 1);
    await page
      .getByRole("button", { name: "Reset filters", exact: true })
      .click();
  });
  await test("Catalogue filters, empty state, sort and comparison limit", async () => {
    await visit(page, "/mobiles");
    const all = await page.locator(".product-card").count();
    assert.ok(all >= 4);
    for (const [id, value] of [
      ["brand", "Apple"],
      ["category", "iPhone"],
      ["storage", "1 TB"],
      ["condition", "Pre-owned"],
      ["pta", "Non-PTA"],
    ])
      await page.locator("#page-" + id).selectOption(value);
    const matched = page.locator(".product-card");
    assert.ok(await matched.count() > 1);
    await matched.filter({ has: page.getByRole("heading", { name: "iPhone 15 Pro", exact: true }) }).waitFor();
    await page.locator("#page-generation").selectOption("iPhone 13");
    assert.ok((await matched.locator("h3").allTextContents()).every(name => name.startsWith("iPhone 13")));

    await page
      .getByRole("searchbox", { name: "Search by model or brand" })
      .fill("NoSuchHandset");
    await page.getByRole("heading", { name: "No matching devices" }).waitFor();
    await page.getByRole("button", { name: "Clear all filters" }).click();
    await page.getByLabel("Sort devices").selectOption("name");
    assert.match(
      await page.locator(".product-card h3").first().innerText(),
      /Galaxy/i,
    );
    for (let i = 0; i < 3; i++)
      await page
        .locator(".product-card")
        .nth(i)
        .getByRole("button", { name: "Compare", exact: true })
        .click();
    assert.ok(
      await page
        .locator(".product-card")
        .nth(3)
        .getByRole("button", { name: "Comparison full" })
        .isDisabled(),
    );
    await visit(page, "/compare");
    assert.equal(await page.locator("thead th").count(), 4);
    await screenshot(page, "compare");
    await page
      .getByRole("button", { name: /Remove / })
      .first()
      .click();
    await page.reload();
    await page.getByText(/^2 of 3 selected/).waitFor();
    assert.equal(await page.locator("thead th").count(), 3);
  });
  await test("Product options, encoded WhatsApp draft, call and zoom", async () => {
    await visit(page, "/mobiles/iphone-15-pro");
    await page.getByLabel("Storage", { exact: true }).selectOption("256 GB");
    await page
      .getByLabel("Colour", { exact: true })
      .selectOption("Blue Titanium");
    await page
      .getByLabel("Condition", { exact: true })
      .selectOption("Pre-owned");
    await page
      .getByLabel("PTA status", { exact: true })
      .selectOption("Non-PTA");
    const href = await page
      .getByRole("link", { name: "Enquire on WhatsApp" })
      .getAttribute("href");
    const u = new URL(href);
    assert.equal(u.hostname, "wa.me");
    assert.match(u.pathname, /^\/\d+$/);
    for (const term of [
      "iPhone 15 Pro",
      "256 GB",
      "Blue Titanium",
      "Pre-owned",
      "Non-PTA",
    ])
      assert.ok(u.searchParams.get("text").includes(term));
    assert.match(
      await page
        .getByRole("link", { name: "Call", exact: true })
        .getAttribute("href"),
      /^tel:\+/,
    );
    await page.getByRole("button", { name: "Zoom product image" }).click();
    await page.getByRole("button", { name: "Next image" }).click();
    await page.keyboard.press("Escape");
    await screenshot(page, "device-detail");
  });
  await test("Wholesale draft validation, edit and exchange preview", async () => {
    await visit(page, "/wholesale");
    await page.getByRole("button", { name: "Prepare enquiry" }).click();
    assert.equal(await page.locator(".draft-result").count(), 0);
    for (const [label, value] of [
      ["Business name", "Test & Co."],
      ["Contact person", "Demo buyer"],
      ["Required phone models", "iPhone 15 & Pixel 8"],
      ["Estimated quantity", "5"],
      ["City", "Lahore"],
    ])
      await page.getByLabel(label, { exact: true }).fill(value);
    await page.getByRole("button", { name: "Prepare enquiry" }).click();
    const link = await page
      .getByRole("link", { name: "Open in WhatsApp" })
      .getAttribute("href");
    assert.match(
      new URL(link).searchParams.get("text"),
      /Required phone models: iPhone 15 & Pixel 8/,
    );
    await page.getByLabel("Estimated quantity").fill("8");
    assert.equal(await page.locator(".draft-result").count(), 0);
    await visit(page, "/");
    await page.locator(".exchange summary").click();
    const ex = page.locator(".exchange");
    await ex.getByLabel("Brand", { exact: true }).fill("Apple");
    await ex.getByLabel("Model", { exact: true }).fill("iPhone");
    await ex.getByLabel("Storage", { exact: true }).fill("128 GB");
    await ex.getByLabel("Condition", { exact: true }).selectOption("Good");
    await ex.getByLabel("PTA status").selectOption("Unknown");
    await ex.getByRole("button", { name: "Prepare sample enquiry" }).click();
    assert.ok(await ex.getByLabel("Enquiry message").isVisible());
    assert.equal(
      await ex.getByRole("link", { name: "Open in WhatsApp" }).count(),
      0,
    );
  });
  await test("Compact page layouts and comparison overflow", async () => {
    for (const width of [375, 768]) {
      await page.setViewportSize({ width, height: 850 });
      for (const route of [
        "/compare",
        "/wholesale",
        "/mobiles/iphone-15-pro",
        "/about",
        "/locations",
        "/blog",
        "/contact",
      ]) {
        await visit(page, route);
        await noOverflow(page);
      }
    }
    await page.setViewportSize({ width: 1440, height: 900 });
  });
  await test("Routes, internal links, images, noindex, metadata and 404", async () => {
    const xml = await (await page.request.get(base + "/sitemap.xml")).text();
    const urls = Array.from(
      xml.matchAll(/<loc>(.*?)<\/loc>/g),
      (m) => new URL(m[1]).pathname,
    );
    const hasCanonical = urls.length > 0;
    const guide = await page.request.get(base + "/llms.txt");
    assert.equal(guide.status(), 200);
    assert.match(guide.headers()["content-type"], /text\/plain/);
    const guideText = await guide.text();
    assert.match(guideText, /^# Extreme Mobiles/);
    if (!hasCanonical) {
      for (const match of guideText.matchAll(/^-[^\n]+\]\((\/[^)]*)\)$/gm)) urls.push(match[1]);
    }
    assert.ok(urls.length >= 18);
    const internal = new Set(),
      anchors = new Map();
    for (const url of urls) {
      await visit(page, url);
      assert.equal(await page.locator("h1").count(), 1);
      assert.match(
        await page.locator('meta[name="robots"]').getAttribute("content"),
        /noindex/,
      );
      assert.equal(await page.locator('link[rel="canonical"]').count(), hasCanonical ? 1 : 0);
      await noOverflow(page);
      for (const href of await page
        .locator("a[href]")
        .evaluateAll((els) => els.map((e) => e.href))) {
        const u = new URL(href);
        if (u.origin === new URL(base).origin) {
          internal.add(u.pathname);
          if (u.hash) {
            const key = u.pathname;
            anchors.set(key, [...(anchors.get(key) ?? []), u.hash]);
          }
        }
      }
    }
    for (const url of internal)
      assert.equal((await page.request.get(base + url)).status(), 200, url);
    for (const [url, hashes] of anchors) {
      await visit(page, url);
      for (const hash of new Set(hashes))
        assert.equal(await page.locator(hash).count(), 1, url + hash);
    }
    const unknown = await page.goto(base + "/missing-showroom-page");
    assert.equal(unknown.status(), 404);
    assert.match(await page.locator("h1").innerText(), /showroom/i);
    assert.match(
      await (await page.request.get(base + "/robots.txt")).text(),
      /Disallow: \//,
    );
  });
  await ctx.close();
  await test("No runtime errors or external requests", async () => {
    assert.deepEqual([...new Set(errors)], []);
    assert.deepEqual([...new Set(forbidden)], []);
  });
} finally {
  await browser.close();
  writeFileSync(
    "qa/results.json",
    JSON.stringify(
      {
        results,
        metrics,
        errors: [...new Set(errors)],
        externalRequests: [...new Set(forbidden)],
      },
      null,
      2,
    ),
  );
}
if (results.some((r) => !r.pass)) process.exitCode = 1;
