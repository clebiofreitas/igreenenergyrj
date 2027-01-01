import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

// Build a clean source copy so exporting never replaces the preview's output.
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const work = mkdtempSync(join(tmpdir(), "igreen-hostinger-"));
for (const entry of ["src", "public", "package.json", "tsconfig.json", "vite.config.ts"]) {
  cpSync(join(root, entry), join(work, entry), { recursive: true });
}
symlinkSync(join(root, "node_modules"), join(work, "node_modules"), "dir");
const result = spawnSync(join(root, "node_modules/.bin/vite"), ["build"], {
  cwd: work,
  env: { ...process.env, HOSTINGER_STATIC: "1" },
  stdio: "inherit",
});
if (result.error || result.status !== 0) {
  throw result.error ?? new Error(`Static build failed (${result.status}); files retained at ${work}`);
}
const client = join(work, "dist/client");
if (!existsSync(join(client, "index.html"))) throw new Error("Missing prerendered index.html");
const html = readFileSync(join(client, "index.html"), "utf8");
if (!html.includes("conecta pessoas") || !html.includes("ecossistema")) {
  throw new Error("Static HTML does not contain the portal content");
}
if (readdirSync(join(client, "images/conexoes")).filter(name => name.endsWith(".webp")).length !== 11) {
  throw new Error("Expected eleven connection images");
}
if (!existsSync(join(client, "images/institucional/sede.webp"))) {
  throw new Error("Missing headquarters image");
}
// Only browser files go to public_html, never server code or source files.
const destination = resolve(process.env["HOSTINGER_OUTPUT"] ?? join(root, "dist/hostinger"));
if (destination === root || root.startsWith(`${destination}/`) || destination === work) {
  throw new Error("Unsafe output destination");
}
rmSync(destination, { recursive: true, force: true });
cpSync(client, destination, { recursive: true });
rmSync(join(destination, "_headers"), { force: true }); // Cloudflare-only metadata, not Apache configuration.
console.log(`Hostinger static package ready: ${destination}`);