import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const designsDir = dirname(fileURLToPath(import.meta.url));
const designs = readdirSync(designsDir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
const args = process.argv.slice(2);
const force = args.includes("--force");
const renamed = { modern: "rhea", classic: "phoebe" };
const [requested, docsDir = join(designsDir, "..", "docs")] = args.filter((arg) => arg !== "--force");
const name = renamed[requested] ?? requested;

if (!designs.includes(name)) {
  console.error(`Usage: node designs/apply.mjs <${designs.join("|")}> [docs-dir] [--force]`);
  process.exit(1);
}

const read = (path) => (existsSync(path) ? readFileSync(path, "utf8") : null);
const isObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);

const retiredModernStylesheets = new Set([
  "635b18a34cfc29e0e1c4690c23d8d7c908f35913b1729a84110d56620ecb5256",
  "0e09d5c6559d4b5fb4e65e5acc0f6cf9cd1dd2a57771288734671b597d9c0751",
  "20cca27d4091fcf364f4f388779848f89f97abdc5d57fb4f108d311f8647698f",
  "84ae509e0f6227bdc94cde2b32430ec6a730fa560276478879d8caf7e976be04",
]);

const themePath = join(docsDir, "public", "theme.css");
const currentTheme = read(themePath);
function isKitStylesheet(css) {
  return retiredModernStylesheets.has(createHash("sha256").update(css).digest("hex"))
    || designs.some((design) => read(join(designsDir, design, "theme.css")) === css);
}

if (currentTheme !== null && !force && !isKitStylesheet(currentTheme)) {
  console.error(`${themePath} has changes that no design contains. Commit or copy them, then run again with --force to replace them.`);
  process.exit(1);
}

function merge(target, patch) {
  for (const [key, value] of Object.entries(patch)) {
    if (value === null) {
      delete target[key];
    } else if (isObject(value)) {
      const child = merge(isObject(target[key]) ? target[key] : {}, value);
      if (Object.keys(child).length === 0) delete target[key];
      else target[key] = child;
    } else {
      target[key] = value;
    }
  }
  return target;
}

const configPath = join(docsDir, "docs.json");
const settings = JSON.parse(readFileSync(join(designsDir, name, "settings.json"), "utf8"));
const config = merge(JSON.parse(readFileSync(configPath, "utf8")), settings);
writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`);

const theme = read(join(designsDir, name, "theme.css"));
if (theme === null) {
  rmSync(themePath, { force: true });
} else {
  mkdirSync(dirname(themePath), { recursive: true });
  writeFileSync(themePath, theme);
}

console.log(`Applied the ${name} design to ${docsDir}.`);
