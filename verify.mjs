import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
import { topics, requestDetails } from "./app/guidance.js";
import { slugs } from "./app/content.js";
const keys = new Set(),
  destinations = new Set();
for (const topic of topics) {
  for (const [key, , slug, message] of topic.needs) {
    assert.ok(!keys.has(key) && message && slugs.includes(slug));
    keys.add(key);
    destinations.add(slug);
    assert.equal(requestDetails(slug, key), message);
    assert.equal(requestDetails("unknown", key), "");
    assert.equal(requestDetails(slug, "unknown"), "");
  }
}
assert.deepEqual(destinations, new Set(slugs));
console.log("Verified " + keys.size + " guided request paths.");
const routes = [
  "/",
  "/services/",
  "/contact/",
  "/studio/",
  "/about/",
  "/faq/",
  ...["filters", "stations", "cooling", "parts", "maintenance"].map(
    (s) => "/services/" + s + "/",
  ),
];
const mark = readFileSync("public/mark-dark.svg", "base64");
for (const url of routes) {
  const html = readFileSync("out" + url + "index.html", "utf8");
  assert.equal(html.match(/<h1\b/g)?.length, 1, url);
  assert.ok(html.includes('dir="rtl"'));
  assert.ok(!html.includes("للأعلى"), url + " still shows the footer shortcut");
  if (url === "/contact/") {
    assert.ok(!html.includes("<select"));
    assert.match(
      html,
      /<button[^>]*id="service-picker"[^>]*aria-haspopup="dialog"/,
    );
  }
  if (url === "/") {
    const player = html.match(/<video[^>]*>/)?.[0];
    assert.ok(
      player &&
        !player.includes("controls") &&
        player.toLowerCase().includes("playsinline"),
    );
    assert.ok(
      html.includes('type="range"') &&
        html.includes('aria-label="موضع الفيديو"'),
    );
    assert.ok(html.includes('src="/ac-repair.webp"'));
    const film = readFileSync("out/ac-repair.mp4");
    assert.equal(film.toString("ascii", 4, 8), "ftyp");
    assert.ok(
      film.indexOf("moov") > 0 && film.indexOf("moov") < film.indexOf("mdat"),
    );
    assert.ok(readFileSync("out/ac-repair.vtt", "utf8").startsWith("WEBVTT"));
  }
  const loader = html.indexOf('class="pageSkeleton"');
  assert.ok(
    loader >= 0 && loader < html.indexOf("<main"),
    url + " missing early loading screen",
  );
  assert.ok(
    html.slice(loader, html.indexOf("<main")).includes(mark),
    url + " missing inline logo",
  );
  const links = [...html.matchAll(/(?:href|src|poster)="(\/[^"]+)"/g)];
  for (const [, link] of links) {
    const path = link.split("?")[0];
    assert.ok(
      existsSync("out" + path + (path.endsWith("/") ? "index.html" : "")),
      url + " missing " + path,
    );
  }
  const nav = html.match(/<nav\b.*?<\/nav>/s)?.[0];
  assert.ok(nav && !nav.includes('href="#'), url);
  if (url.startsWith("/services/") && url != "/services/")
    assert.ok(html.includes("/contact/?service=" + url.split("/")[2]));
}
console.log(
  "Verified " +
    routes.length +
    " pages, navigation, local assets and service inquiry links.",
);
