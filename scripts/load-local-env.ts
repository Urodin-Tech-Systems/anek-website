import fs from "fs";
import path from "path";

/**
 * Minimal .env.local loader for the standalone tsx scripts (seed,
 * create-admin, ensure-local-test-users). tsx does not reliably load
 * .env.local on every platform, and the Next.js server loads it natively,
 * so these scripts load it explicitly. Existing environment variables
 * always win. Import this FIRST in a script, before payload.config.
 */
const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  for (const rawLine of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key && process.env[key] === undefined) process.env[key] = value;
  }
}
export {};
