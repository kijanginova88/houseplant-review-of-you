import { mkdirSync, writeFileSync } from "node:fs";

// One-line performance review a houseplant would write about its caretaker:
// watering, light and neglect, in the plant's own voice. The line below is
// 159 characters: inside the gate's 1-199 character window, written verbatim
// to /output/entry.txt with no trailing newline, so every run produces the
// exact same bytes.
const LINE =
  "My caretaker waters me like a rumor, moves me toward the light like an afterthought, and calls my brown tips 'character'. Verdict: alive, barely, out of spite.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
