import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const has = (needle, why) => {
  if (!html.includes(needle)) {
    console.error("FAIL: missing " + JSON.stringify(needle) + " - " + why);
    process.exit(1);
  }
};
has('id="btn-start"', "start button");
has('id="btn-pause"', "pause button");
has('id="btn-reset"', "reset button");
has('id="display"', "time display");
has('id="sessions"', "session counter");
has("setInterval", "one second countdown tick");
has("pomodoro-sessions", "localStorage key for the counter");
has("localStorage.getItem", "counter is read back on load");
has("localStorage.setItem", "counter is saved");
has("addEventListener", "buttons are wired up");
console.log("PASS: all timer checks found in index.html");
