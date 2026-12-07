// N5: no secret key may reach anything the browser downloads.
// Scans the client build output for Supabase secret keys and the env var name.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = [".next/static"];
const patterns = [/sb_secret_[A-Za-z0-9_-]+/, /SUPABASE_SECRET_KEY/];
const hits = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(js|css|html|json|txt|map)$/.test(name)) {
      const text = readFileSync(path, "utf8");
      for (const pattern of patterns) if (pattern.test(text)) hits.push(`${path}: ${pattern}`);
    }
  }
}
roots.forEach(walk);
if (hits.length) { console.error("Secret material found in client bundle:\n" + hits.join("\n")); process.exit(1); }
console.log(`check-bundle: no secret material in ${roots.join(", ")}`);
