import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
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
for (const url of routes) {
  const html = readFileSync("out" + url + "index.html", "utf8");
  assert.equal(html.match(/<h1\b/g)?.length, 1, url);
  assert.ok(html.includes('dir="rtl"'));
  const links = [...html.matchAll(/(?:href|src)="(\/[^"]+)"/g)];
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
