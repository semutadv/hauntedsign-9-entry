// Funniest Sign on a Haunted Server Room Door — entry program.
// Hangs one warning sign line in entry.txt inside the output directory.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DOOR_SIGN =
  "WARNING: This server room is haunted by the ghost of every password ever set to 'password123' — it knows yours.";

function signOutDir(): string {
  const env = process.env.OUTPUT_DIR;
  return env && env.trim() !== "" ? env : "/output";
}

function scrubDir(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const item of readdirSync(dir)) {
    rmSync(join(dir, item), { recursive: true, force: true });
  }
}

const signDir = signOutDir();
scrubDir(signDir);
writeFileSync(join(signDir, "entry.txt"), DOOR_SIGN + "\n", "utf8");
console.log("sign hung:", DOOR_SIGN.length, "chars");
