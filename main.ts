// A late excuse with a small, vivid scene.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Sorry I'm late: my neighbor's cat sat on my keys like it was reviewing my life choices, and honestly, it had notes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
