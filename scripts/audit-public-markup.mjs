// CRT public-page semantic HTML smoke tests. Run against a local production build.
const base = process.env.CRT_TEST_BASE || "http://127.0.0.1:3000";
const paths = [
  "/", "/training",
  "/training/software-development",
  "/training/cyber-security",
  "/training/data-science-ai",
  "/training/data-analytics",
  "/training/database-administration",
  "/training/mobile-development",
];
let failures = 0;
for (const path of paths) {
  const response = await fetch(base + path);
  const html = await response.text();
  const errors = [];
  const count = (expression) => [...html.matchAll(expression)].length;
  if (response.status !== 200) errors.push(`HTTP ${response.status}`);
  if (count(/<main\\b/g) !== 1) errors.push("expected one main landmark");
  if (count(/<h1\\b/g) !== 1) errors.push("expected one H1");
  if (!/<title[ >]/.test(html)) errors.push("missing HTML title");
  if (!/<meta[^>]+name="description"/.test(html)) errors.push("missing description");
  if (!/<link[^>]+rel="canonical"/.test(html)) errors.push("missing canonical");
  if (/<a[^>]+href="#"/.test(html)) errors.push("placeholder anchor href=#");
  for (const match of html.matchAll(/aria-labelledby="([^"]+)"/g)) {
    for (const id of match[1].split(/\\s+/)) {
      if (!html.includes(`id="${id}"`)) errors.push(`aria-labelledby references missing ID: ${id}`);
    }
  }
  const summary = errors.length ? `FAIL: ${errors.join("; ")}` : "PASS";
  console.log(`${path}: ${summary}`);
  failures += errors.length;
}
if (failures) {
  console.error(`CRT semantic markup smoke test: ${failures} violation(s)`);
  process.exitCode = 1;
} else {
  console.log("CRT semantic markup smoke test passed all eight routes.");
}
