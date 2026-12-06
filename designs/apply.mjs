import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const designsDir = dirname(fileURLToPath(import.meta.url));
const designs = readdirSync(designsDir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
const args = process.argv.slice(2);
const force = args.includes("--force");
const [name, docsDir = join(designsDir, "..", "docs")] = args.filter((arg) => arg !== "--force");

if (!designs.includes(name)) {
  console.error(`Usage: node designs/apply.mjs <${designs.join("|")}> [docs-dir] [--force]`);
  process.exit(1);
}

const read = (path) => (existsSync(path) ? readFileSync(path, "utf8") : null);
const isObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);

const themePath = join(docsDir, "public", "theme.css");
const currentTheme = read(themePath);
if (currentTheme !== null && !force && !designs.some((design) => read(join(designsDir, design, "theme.css")) === currentTheme)) {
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
