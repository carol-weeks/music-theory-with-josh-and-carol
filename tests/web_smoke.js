// SPDX-License-Identifier: AGPL-3.0-or-later
// Tests the phone, Windows and web app on a hidden display: electron tests/web_smoke.js
// (MT_URL: test the page from a web address). Speech is a list; sound is muted.
const { app, BrowserWindow } = require("electron");
const fs = require("fs"), os = require("os"), path = require("path");
app.commandLine.appendSwitch("mute-audio");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "mtjc-")));
app.whenReady().then(async () => {
  const win = new BrowserWindow({ width: 420, height: 860, show: false });
  const errors = [];
  win.webContents.on("console-message", (e, level, message) => { const m = e.message || message, l = e.level !== undefined ? e.level : level; if (l === "error" || l === 3 || l === "warning" || l === 2) errors.push(m); });
  let out;
  try {
    if (process.env.MT_URL) await win.loadURL(process.env.MT_URL); else await win.loadFile(path.join(__dirname, "..", "www", "index.html"));
    out = await win.webContents.executeJavaScript(`(async () => {
      const tick = ms => new Promise(r => setTimeout(r, ms));
      const btns = () => [...document.querySelectorAll("#main button")];
      const go = t => { const b = btns().find(b => b.textContent === t) || btns().find(b => b.textContent.startsWith(t)); if (!b) throw new Error("no button " + t + " on " + document.title + ": " + btns().map(b => b.textContent).join(" | ")); b.click(); };
      const ok = (c, m) => { if (!c) throw new Error(m); };
      const said = []; window.speechSynthesis.speak = u => said.push(u.text); window.speechSynthesis.cancel = () => {};
      const saved = () => JSON.parse(localStorage.getItem("musictheoryjc"));
      go("New learner"); const ins = document.querySelectorAll("#main input"); ins[0].value = "Sam"; ins[1].value = ins[2].value = "pw1"; go("Make my learner"); await tick(300);
      ok(document.title.startsWith("Courses"), "signed in: " + document.title);
      ok(document.querySelector("nav button[aria-current=page]").textContent === "Courses", "Courses tab is current");
      go("Sign In"); go("Switch learner"); go("Sam"); document.querySelector("#main input").value = "nope"; go("Sign in"); await tick(200); ok(document.title.startsWith("Password"), "wrong password refused");
      document.querySelector("#main input").value = "pw1"; go("Sign in"); await tick(200);
      go("1. Music Basics"); go("Continue: What is sound?"); ok(document.title.startsWith("What is sound?"), "lesson open");
      ok(document.querySelector(".reading").textContent.includes("vibration"), "lesson text shown");
      go("Listen: Same note"); go("Take the lesson quiz");
      while (Q && pageId === "quiz") { const q = Q.qs[Q.i]; go(q.choices.indexOf(q.answer) + 1 + ". "); const n = btns().find(b => b.textContent === "Next question" || b.textContent === "See my score"); n.click(); }
      ok(document.title.startsWith("Your score"), "score page");
      ok(saved().users.Sam.progress.lessons["basics-1-1"] === 100, "lesson saved");
      ok(saved().users.Sam.progress.badges.indexOf("first") >= 0, "badge saved");
      go("Study notes for this lesson"); ok(document.querySelector(".reading").textContent.includes("Words to know"), "study notes");
      document.querySelector("#mynote").value = "Sound is vibration"; go("Save my note"); ok(saved().users.Sam.progress.notes["basics-1-1"] === "Sound is vibration", "note saved");
      go("Matching Game"); go("Sounds: chords");
      for (let i = 0; i < M.left.length; i++) { const L = [...document.querySelectorAll(".cols section")[0].querySelectorAll("button")], R = [...document.querySelectorAll(".cols section")[1].querySelectorAll("button")]; L[i].click(); R[M.right.findIndex(r => r.pair === M.left[i].pair)].click(); }
      ok(M.done && saved().users.Sam.progress.matchWins === 1, "match won and saved");
      go("Music Lab"); go("Play the chord"); const piano = document.querySelector(".piano"); piano.querySelector("button").focus(); piano.dispatchEvent(new KeyboardEvent("keydown", { key: "g", bubbles: true }));
      ok(saved().users.Sam.progress.labPlays === 2, "lab plays saved");
      go("Courses"); go("13. Ear Training"); go("Final test"); ok(Q.qs.every(q => q.clip), "ear final has sounds"); go("Play the sound"); go("Leave the quiz");
      go("Courses"); go("8. Instruments"); go("Sound Gallery"); ok(document.title.startsWith("Sound Gallery"), "gallery open");
      go("Play all, with names"); await tick(2600); ok(tourTimer, "tour running");
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); ok(!tourTimer && document.title.startsWith("Sound Gallery"), "escape stops the tour and stays");
      go("1. Violin"); ok(saved().users.Sam.progress.heard >= 2, "gallery plays counted");
      go("Name That Sound quiz"); ok(Q.qs.length === 10, "name that sound has 10");
      while (Q && pageId === "quiz") { const q = Q.qs[Q.i]; go(q.choices.indexOf(q.answer) + 1 + ". "); btns().find(b => b.textContent === "Next question" || b.textContent === "See my score").click(); }
      ok(saved().users.Sam.progress.gallery.orchestra === 100, "gallery score saved");
      go("Back to the Sound Gallery"); go("Match the sounds"); ok(M.sound && M.total === 6, "gallery matching");
      go("Courses"); go("12. Popular"); go("Stage 1"); go("Lesson 3"); ok(btns().some(b => b.textContent === "Listen: New Orleans jazz"), "lesson has gallery sounds");
      go("My Progress"); ok(document.body.textContent.includes("Badges earned"), "progress");
      go("Settings"); const c = document.querySelector("#s_contrast"); c.checked = true; c.dispatchEvent(new Event("change")); ok(document.body.classList.contains("contrast"), "contrast on");
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); ok(document.title.startsWith("Courses"), "escape goes back");
      go("Study Guide"); go("Music Basics"); go("Read all notes"); ok(document.querySelector(".reading").textContent.includes("My notes: Sound is vibration"), "all notes with my note");
      return "OK: lesson, quiz, badge, note, matching, lab, ear test, settings; " + said.length + " messages spoken";
    })()`);
  } catch (e) { out = "FAIL " + e.message; }
  console.log(out);
  if (errors.length) console.log("Console problems:\n" + errors.join("\n"));
  app.exit(out.startsWith("OK") && !errors.length ? 0 : 1);
});
