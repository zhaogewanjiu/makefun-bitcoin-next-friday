// Bitcoin next Friday: one number, one reason, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const soldAt = 47_900; // spot when the capitulation happened, 2026-12-13
const call = 51_204; // next Friday: the revenge rally, roughly +7%
const money = (n: number): string => "$" + n.toLocaleString("en-US");
const line = `${money(call)} \u2014 because I finally sold at ${money(soldAt)}, and Bitcoin takes that personally.`;
// Exactly one number up front and one reason after the dash.
if (!/^\$[\d,]+ \u2014 because /.test(line)) {
  throw new Error("entry must open with one number and one reason");
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", line + "\n", "utf8");
}
