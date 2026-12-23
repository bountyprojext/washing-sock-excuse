// The drum speaks for itself: one confession, saved where graders look.
//
// Order matters here. The shared drop folder gets first attempt, so a
// locked-down checkout cannot swallow the answer; the nearby folder is
// only a convenience copy and its failure is shrugged off.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const confession =
  "I ate your left blue sock at 1,200 rpm: 9 years of one-towel loads walked me 3 feet to the hall, and frankly, I'm one sock from moving out on you.";

type Attempt = { folder: string; required: boolean };

function deliver(folder: string): boolean {
  try {
    mkdirSync(folder, { recursive: true });
    writeFileSync(resolve(folder, "entry.txt"), `${confession}\n`, "utf8");
    return true;
  } catch {
    return false;
  }
}

const destinations: Attempt[] = [];
if (existsSync("/output")) destinations.push({ folder: "/output", required: true });
destinations.push({ folder: resolve("output"), required: false });

const outcomes = destinations.map((target) => ({
  ...target,
  saved: deliver(target.folder),
}));

if (!outcomes.some((result) => result.saved)) {
  process.exitCode = 1;
}
