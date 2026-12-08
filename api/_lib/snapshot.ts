import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));


export function loadSnapshot(name: string): Record<string, unknown> | null {
  try {
    const raw = readFileSync(join(here, "data", `${name}.json`), "utf8");
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return null;
  }
}
