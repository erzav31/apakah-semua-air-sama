// Apakah semua air sama? — make.fun entry
// Writes one line (1-140 characters, UTF-8, exactly one line)
// to /output/entry.txt. The line: I brew coffee and tea with the
// very same 92-degree water — the coffee turns bitter, the tea stays
// calm, and the water is only passing through.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Saya seduh kopi dan teh dengan air 92 derajat yang sama — kopinya pahit, tehnya tenang, airnya cuma numpang lewat.";

function main(): void {
  // Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
  // not only white space, exactly one line, no trailing newline.
  const line = LINE.trim();
  const words = line.split(/\s+/).filter(Boolean).length;
  if (line.length < 1 || line.length > 140 || line.includes("\n")) {
    throw new Error(`line must be one line of 1-140 characters, got ${line.length}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  // Verify the round-trip: what was written is exactly the gated line.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== line) {
    throw new Error("entry.txt round-trip mismatch");
  }
  console.log(`wrote ${line.length} characters, ${words} words to /output/entry.txt`);
}

main();
