// housecat-apology-20261201 — make.fun entry
// Writes one single sentence: a housecat's unapologetic apology for
// knocking a full cup of coffee onto a keyboard.
// No network, fully deterministic, runs in a sandbox with no side effects
// other than writing /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry your coffee is on the keyboard, but you typed for six hours straight and ignored my headbutt, so I escalated to the only language you respond to: liquid.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate: the entry must be 1-200 characters, a single line, not whitespace only.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} is outside the 1-200 character gate`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-empty line");
}

// Create the output folder if needed, never remove it.
mkdirSync(OUT_DIR, { recursive: true });

// Write the sentence with no trailing newline.
writeFileSync(OUT_FILE, LINE, "utf8");

// Read-back verification: the file on disk must be byte-identical to the
// sentence above, so a stale or partial write can never slip through.
import { readFileSync } from "node:fs";
const written = readFileSync(OUT_FILE, "utf8");
if (written !== LINE) {
  throw new Error("read-back verification failed: /output/entry.txt does not match the entry");
}
if (written.length < 1 || written.length > 200) {
  throw new Error(`read-back length ${written.length} is outside the 1-200 character gate`);
}
