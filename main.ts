// routers-alibi: the router explains where it was, written to /output/entry.txt
// Revised: pointed the finger at the microwave instead of the smart TV.
import { mkdirSync, writeFileSync } from "node:fs";

const alibi =
  "I was mid-reboot when the Wi-Fi died, officer — check the microwave. It runs on my frequency and has been framing me for years.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", alibi, "utf8");
console.log("entry written:", alibi.length, "chars");
