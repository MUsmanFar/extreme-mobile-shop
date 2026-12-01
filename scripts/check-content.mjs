import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import ts from "typescript";

// Evaluate the real data modules under isolated build-time configurations.
function models(env) {
  const modules = { "iphone-models.json": { default: JSON.parse(readFileSync(new URL("../src/data/iphone-models.json", import.meta.url), "utf8")) } };
  for (const name of ["business", "devices"]) {
    const source = readFileSync(
      new URL("../src/data/" + name + ".ts", import.meta.url),
      "utf8",
    );
    const js = ts.transpileModule(source, {
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.CommonJS,
      },
    }).outputText;
    const exports = {};
    vm.runInNewContext(js, {
      exports,
      process: { env },
      require: (id) => modules[id.split("/").at(-1)],
    });
    modules[name] = exports;
  }
  return modules;
}
const demo = models({ NEXT_PUBLIC_SITE_MODE: "presentation" });
const live = models({ NEXT_PUBLIC_SITE_MODE: "production" });
const noContact = models({
  NEXT_PUBLIC_BUSINESS_PHONE: "",
  NEXT_PUBLIC_BUSINESS_WHATSAPP: "invalid",
});
assert.equal(demo.business.presentationMode, true);
assert.equal(live.business.presentationMode, false);
const featured = ["iphone-18-pro", "iphone-18-pro-max", "iphone-duo"];
const phones = demo.devices.catalogueForMode().filter((d) => d.category === "iPhone");
assert.equal(phones.length, 30);
assert.equal(new Set(phones.map((d) => d.slug)).size, 30);
assert.deepEqual([12, 13, 14, 15, 16, 17, 18].map((n) => phones.filter((d) => d.family === n).length), [4, 5, 4, 4, 5, 5, 3]);
for (const model of phones) {
  assert.ok(model.story && model.colors.length && model.storage.length && model.source);
  for (const view of model.gallery) assert.ok(readFileSync(new URL("../public"+view.src, import.meta.url)).length > 500);
}
assert.deepEqual(
  Array.from(demo.devices.catalogueForMode().slice(0, 3), (device) => device.slug),
  featured,
);
for (const slug of featured) {
  const device = demo.devices.getDevice(slug);
  assert.equal(device.gallery.length, 3);
  assert.equal(live.devices.getDevice(slug), undefined);
}
assert.ok(live.devices.catalogueForMode().every((d) => !d.sample));
assert.equal(live.devices.getDevice("iphone-15-pro"), undefined);
assert.equal(
  live.business.milestones.filter((m) => m.status === "presentation").length,
  0,
);
assert.equal(live.business.business.exchangeAvailable, false);
assert.equal(live.business.locations.length, 1);
assert.equal(noContact.business.business.phone, null);
assert.equal(noContact.business.whatsappUrl("draft"), null);
const message = "Test & compare\nStorage: 256 GB";
assert.equal(
  new URL(demo.business.whatsappUrl(message)).searchParams.get("text"),
  message,
);
console.log(
  "Content modes, sample exclusion, location visibility, service gating, contact fallback and enquiry encoding passed.",
);
