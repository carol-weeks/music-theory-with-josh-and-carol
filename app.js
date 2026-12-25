// SPDX-License-Identifier: AGPL-3.0-or-later
// Music Theory With Josh & Carol for phones (Android), Windows and web browsers (iPhone too).
// Copyright (C) 2026 Carol and Josh (jhdrummer3).
// The courses, quizzes and sounds are the same files the Linux app uses.
"use strict";
const NAME = APP_NAME;
const $ = id => document.getElementById(id);
const native = window.AppNative || null;
const KEY = "musictheoryjc";
function load() { try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && v.users) return v; } catch (e) { /* none yet */ } return { last: null, users: {} }; }
const P = load();
function persist() { if (!user) return true; try { localStorage.setItem(KEY, JSON.stringify(P)); return true; } catch (e) { say("Could not save. The storage for this app may be full.", true); return false; } }
const READER = !!(native && native.isScreenReaderOn && native.isScreenReaderOn());
const DEFAULTS = { speech: true, readLessons: !READER, rate: 1, sounds: true, effectsVolume: 80, examplesVolume: 100, instrument: "piano", big: false, contrast: false };
function fillSettings(s) { s = s || {}; for (const k in DEFAULTS) if (!(k in s)) s[k] = DEFAULTS[k]; for (const k of Object.keys(s)) if (!(k in DEFAULTS)) delete s[k]; if (!SK.INSTRUMENTS[s.instrument]) s.instrument = "piano"; return s; }
let user = null, signedIn = false, S = fillSettings({}), guest = newProgress();
const rng = makeRng((Date.now() ^ 0x5eed) >>> 0);
function prog() { const u = user ? P.users[user] : null; if (!u) { guest = fixProgress(guest); return guest; } u.progress = fixProgress(u.progress); return u.progress; }
async function hashPin(pin, salt) {
  const text = salt + ":" + pin;
  if (window.crypto && crypto.subtle) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
  let h = 2166136261; for (const c of text) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return "f" + h.toString(16);
}

// ---- Speech: the device's voice speaks results and instructions (unless turned off).
let lastText = "", alt = false;
function say(text, urgent) {
  if (!text) return;
  lastText = text; alt = !alt;
  $("status").textContent = text + (alt ? "" : " ");
  if (!S.speech) return;
  if (native && native.speak) native.speak(text, S.rate, !!urgent);
  else if (window.speechSynthesis) { if (urgent) speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.rate = S.rate; u.lang = "en-US"; speechSynthesis.speak(u); }
}
function hush() { if (native && native.stop) native.stop(); else if (window.speechSynthesis) speechSynthesis.cancel(); }

// ---- Sound: every effect and music example is made by the app (48,000 Hz stereo).
let ac = null; const buffers = {}; let clipSrc = null;
function audio() {
  if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: SK.SOUND_RATE }); } catch (e) { try { ac = new AudioContext(); } catch (e2) { ac = null; } } }
  if (ac && ac.state === "suspended") ac.resume();
  return ac;
}
function toBuffer(b) { const a = audio(); if (!a) return null; const buf = a.createBuffer(2, b.l.length, SK.SOUND_RATE); buf.copyToChannel(b.l, 0); buf.copyToChannel(b.r, 1); return buf; }
function start(buf, vol) { const a = audio(); if (!a || !buf) return null; const src = a.createBufferSource(); src.buffer = buf; const g = a.createGain(); g.gain.value = vol; src.connect(g).connect(a.destination); src.start(); return src; }
function play(name, vol) {
  if (!S.sounds || !audio()) return;
  if (!buffers[name]) buffers[name] = toBuffer(SK.makeSound(name));
  start(buffers[name], (vol === undefined ? 1 : vol) * S.effectsVolume / 100);
}
function stopClip() { if (clipSrc) { try { clipSrc.stop(); } catch (e) { /* done */ } clipSrc = null; } }
function playClip(spec) {
  if (!spec || !audio()) { say("Sound is not available here.", true); return; }
  const key = "clip:" + SK.clipKey(spec);
  if (!buffers[key]) buffers[key] = toBuffer(SK.makeClip(spec));
  stopClip(); clipSrc = start(buffers[key], S.examplesVolume / 100);
  return buffers[key] ? buffers[key].duration : 0;
}
function playGallery(g) { const p = prog(); p.heard++; $("status").textContent = g.name + ". " + g.about; if (p.heard % 25 === 0) { const b = celebrate(); if (b) say(b.trim(), false); } else persist(); return playClip(g.clip); }
let tourId = 0, tourTimer = 0;
function stopTour() { tourId++; if (tourTimer) { clearTimeout(tourTimer); tourTimer = 0; } }
function startTour(c, i) {
  const g = courseGallery(c); stopTour(); if (i >= g.length) { say("That was every sound of " + c.title + ".", true); return; }
  const it = g[i], id = ++tourId;
  say((i + 1) + ". " + it.name + ".", true);
  tourTimer = setTimeout(() => { tourTimer = 0; if (id !== tourId) return; const d = playGallery(it) || 2; tourTimer = setTimeout(() => { tourTimer = 0; if (id === tourId) startTour(c, i + 1); }, Math.round(d * 1000) + 700); }, S.speech ? Math.round(700 + 60 * it.name.length / S.rate) : 300);
}
function applyLooks() { document.body.classList.toggle("contrast", !!S.contrast); document.body.classList.toggle("big", !!S.big); }

// ---- Building pages -----------------------------------------------------------------------
const TABS = [["courses", "Courses"], ["match", "Matching Game"], ["study", "Study Guide"], ["lab", "Music Lab"], ["progress", "My Progress"], ["account", "Sign In"], ["settings", "Settings"]];
let backFn = null, pageId = "";
function el(tag, props, kids) {
  const e = document.createElement(tag);
  for (const k in props || {}) { if (k === "text") e.textContent = props[k]; else if (k === "cls") e.className = props[k]; else e.setAttribute(k, props[k]); }
  for (const kid of kids || []) if (kid) e.appendChild(kid);
  return e;
}
function btn(label, fn, desc, aria) {
  const b = el("button", { type: "button", text: label });
  if (aria || desc) b.setAttribute("aria-label", (aria || label) + (desc ? ". " + desc : ""));
  b.addEventListener("click", () => { audio(); play("click", 0.5); fn(); });
  return b;
}
const p_ = (text, cls) => el("p", { text: text, cls: cls || "" });
const reading = (text, label) => el("div", { cls: "reading", tabindex: "-1", role: "region", "aria-label": label || "Text", text: text });
function nav(current) {
  const n = el("nav", { "aria-label": "Tabs" });
  TABS.forEach(([id, label]) => { const b = btn(label, () => openTab(id)); if (id === current) { b.setAttribute("aria-current", "page"); b.className = "current"; } n.appendChild(b); });
  return n;
}
function page(id, title, kids, focus, back, tab) {
  stopClip(); stopTour();
  pageId = id; backFn = back || null;
  const m = $("main"); m.innerHTML = "";
  if (tab !== null && signedIn) m.appendChild(nav(tab || ""));
  const h = el("h1", { text: title, tabindex: "-1" }); m.appendChild(h);
  for (const k of kids) if (k) m.appendChild(k);
  document.title = title + " - " + NAME; (focus || h).focus(); window.scrollTo(0, 0);
}
function celebrate() {
  const got = newBadges(prog()); persist();
  if (!got.length) return "";
  setTimeout(() => play("badge"), 900);
  return " New badge" + (got.length > 1 ? "s" : "") + ": " + got.map(b => b.name).join(", ") + "!";
}
function openTab(id) { if (!signedIn) return; ({ courses: () => coursesPage(), match: () => matchMenu(), study: () => studyPage(), lab: () => labPage(), progress: () => progressPage(), account: () => accountPage(), settings: () => settingsPage() })[id](); }

// ---- Sign in ------------------------------------------------------------------------------------
function signInPage(first) {
  user = null; signedIn = false;
  const names = Object.keys(P.users).sort((a, b) => (b === P.last) - (a === P.last) || a.localeCompare(b));
  const people = names.map(n => { const o = overall(fixProgress(P.users[n].progress)); return btn(n, () => signIn(n), (P.users[n].salt ? "Has a password. " : "") + o.done + " lessons done, " + o.points + " points", "Learn as " + n); });
  const fresh = btn("New learner", () => newLearnerPage(), "Make a learner so your progress is saved");
  page("signin", "Welcome to " + NAME, [p_(names.length ? "Who is learning today? Choose your name. Your lessons, quiz scores, badges, notes and settings are saved for you." : "Make a new learner to save your progress, or learn as a guest."),
    ...people, fresh, btn("Learn as a guest", () => useProfile(null), "Nothing is saved"), btn("Help", () => helpPage(() => signInPage()))], people[0] || fresh, null, null);
  say((first ? "Welcome to " + NAME + "! " : "") + "Who is learning today? Choose your name, make a new learner, or learn as a guest.", true);
}
function signIn(n) {
  const u = P.users[n]; if (!u.salt) { useProfile(n); return; }
  const inp = el("input", { type: "password", id: "pw", autocomplete: "current-password" });
  const go = async () => { if (await hashPin(inp.value, u.salt) === u.hash) useProfile(n); else { play("wrong"); say("That password is not right. Try again.", true); inp.value = ""; inp.focus(); } };
  inp.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
  page("password", "Password for " + n, [el("label", { for: "pw", text: "Password" }), inp, btn("Sign in", go), btn("Back", () => signInPage())], inp, () => signInPage(), null);
  say("Type the password for " + n + ", then press Sign in.", true);
}
function newLearnerPage(keepGuest) {
  const name = el("input", { type: "text", id: "nm", maxlength: "30", autocomplete: "off" }), pw = el("input", { type: "password", id: "p1" }), pw2 = el("input", { type: "password", id: "p2" });
  const back = () => (signedIn ? accountPage() : signInPage());
  const make = btn("Make my learner", async () => {
    const n = name.value.trim(); let err = "";
    if (!n) err = "Type your name first."; else if (Object.keys(P.users).some(k => k.toLowerCase() === n.toLowerCase())) err = "There is already a learner called " + n + "."; else if (pw.value !== pw2.value) err = "The two passwords are not the same.";
    if (err) { play("wrong"); say(err, true); return; }
    const salt = pw.value ? Math.random().toString(36).slice(2) + Date.now().toString(36) : "";
    P.users[n] = { salt: salt, hash: salt ? await hashPin(pw.value, salt) : "", settings: fillSettings({}), progress: keepGuest && !user ? guest : newProgress() };
    user = n; persist(); useProfile(n, true);
  });
  page("newlearner", "New learner", [el("label", { for: "nm", text: "Your name" }), name, el("label", { for: "p1", text: "Password (you can leave it empty)" }), pw, el("label", { for: "p2", text: "Type the password again" }), pw2, make, btn("Back", back)], name, back, null);
  say("Make a new learner. Type your name. A password is only needed if you want one. Then press Make my learner.", true);
}
function useProfile(n, fresh) {
  user = n; signedIn = true;
  if (n) { const u = P.users[n]; u.settings = fillSettings(u.settings); u.progress = fixProgress(u.progress); S = u.settings; P.last = n; persist(); }
  else { S = fillSettings({}); guest = newProgress(); }
  applyLooks(); play("hello");
  coursesPage(n ? (fresh ? "Welcome, " + n + "! Josh and Carol are happy you are here." : "Welcome back, " + n + "!") : "Hi, guest! Your progress will not be saved. Choose Sign In to make a learner.");
}

// ---- Courses, stages, lessons ----------------------------------------------------------------------
function coursesPage(greet) {
  const p = prog(), o = overall(p);
  const items = COURSES.map((c, i) => btn((i + 1) + ". " + c.title + ": " + courseStats(p, c).percent + " percent", () => coursePage(c), c.about));
  page("courses", "Courses", [p_(o.done + " of " + o.lessons + " lessons done. " + o.points + " points. " + p.badges.length + " badges.", "big"), ...items], items[0], null, "courses");
  say((greet ? greet + " " : "") + "Courses. " + COURSES.length + " courses, each with 3 stages of lessons and quizzes. " + o.done + " of " + o.lessons + " lessons done.", true);
}
function coursePage(c) {
  const p = prog(), up = nextUp(p, c), items = [p_(c.about), p_(courseSummary(p, c), "big")];
  let first = null;
  if (up) { first = btn("Continue: " + (up.lesson ? up.lesson.title : up.stage ? "Stage quiz: " + up.stage.title : "Final test"), () => (up.lesson ? lessonPage(up.lesson) : up.stage ? startQuiz("stage", up.stage) : startQuiz("final", c))); items.push(first); }
  c.stages.forEach(s => { const done = s.lessons.filter(l => lessonDone(p, l.id)).length, b = btn("Stage " + s.number + ": " + s.title + ". " + done + " of 3 lessons" + (p.stages[s.id] ? ", quiz best " + p.stages[s.id] + " percent" : ""), () => stagePage(s)); items.push(b); first = first || b; });
  items.push(btn("Final test for " + c.title + (p.finals[c.id] ? ", best " + p.finals[c.id] + " percent" : ""), () => startQuiz("final", c), "15 questions from the whole course"));
  items.push(btn("Sound Gallery: " + courseGallery(c).length + " sounds of " + c.title, () => galleryPage(c), "Hear each instrument or kind of music, named"));
  items.push(btn("Study guide for this course", () => studyCoursePage(c)), btn("Back to courses", () => coursesPage()));
  page("course", c.title, items, first, () => coursesPage(), "courses");
  say(c.title + ". " + courseSummary(p, c) + "." + (up ? " Choose Continue to go on where you left off." : " You finished this course!"), true);
}
function stagePage(s) {
  const p = prog(), items = s.lessons.map(l => btn("Lesson " + l.number + ": " + l.title + (lessonDone(p, l.id) ? ", done, best " + p.lessons[l.id] + " percent" : p.lessons[l.id] ? ", quiz best " + p.lessons[l.id] + " percent" : p.read[l.id] ? ", read" : ""), () => lessonPage(l)));
  items.push(btn("Stage quiz: " + s.title + (p.stages[s.id] ? ", best " + p.stages[s.id] + " percent" : ""), () => startQuiz("stage", s), "Up to 10 questions from all 3 lessons"));
  items.push(btn("Back to " + s.course.title, () => coursePage(s.course)));
  page("stage", s.course.title + ", stage " + s.number + ": " + s.title, items, items[0], () => coursePage(s.course), "courses");
  say("Stage " + s.number + ": " + s.title + ". Three lessons and a stage quiz.", true);
}
function lessonPage(l) {
  const p = prog(); p.read[l.id] = true; persist();
  const text = lessonText(l), body = reading(text, l.title);
  const items = [p_(l.course.title + ", stage " + l.stage.number + ", lesson " + l.number + " of 3. With " + l.who + "."), body];
  const gs = galleryFor(l);
  if (l.listen.length || gs.length) { items.push(el("h2", { text: "Listen" })); l.listen.forEach(li => items.push(btn("Listen: " + li[0], () => playClip(listenClip(li)), "Plays a music example"))); gs.forEach(g => items.push(btn("Listen: " + g.name, () => playGallery(g), g.about))); }
  if (l.terms.length) items.push(p_("Words to know: " + l.terms.map(t => t[0]).join(", ") + "."));
  const quiz = btn("Take the lesson quiz", () => startQuiz("lesson", l), "Pass with 60 percent to finish the lesson");
  items.push(quiz, btn("Read aloud", () => say(l.title + ". " + text, true)), btn("Stop reading", () => hush()), btn("Study notes for this lesson", () => studyLessonPage(l, () => lessonPage(l))));
  const nx = nextLesson(l); if (nx) items.push(btn("Next lesson: " + nx.title, () => lessonPage(nx)));
  items.push(btn("Back to stage " + l.stage.number, () => stagePage(l.stage)));
  page("lesson", l.title, items, S.readLessons ? null : body, () => stagePage(l.stage), "courses");
  play("page", 0.6);
  if (S.readLessons) say(l.title + ". " + text + " " + (l.listen.length || gs.length ? "Press the Listen buttons to hear the examples. " : "") + "Then take the lesson quiz.", true);
  else say(l.title + ".", true);
}

// ---- Quizzes ---------------------------------------------------------------------------------------
let Q = null;
function startQuiz(kind, obj) {
  const qs = kind === "lesson" ? lessonQuiz(obj, rng) : kind === "stage" ? stageQuiz(obj, rng) : kind === "gallery" ? galleryQuiz(obj, rng, 10) : finalExam(obj, rng);
  const title = kind === "lesson" ? "Lesson quiz: " + obj.title : kind === "stage" ? "Stage quiz: " + obj.title : kind === "gallery" ? "Name That Sound: " + obj.title : "Final test: " + obj.title;
  const back = kind === "lesson" ? () => lessonPage(obj) : kind === "stage" ? () => stagePage(obj) : kind === "gallery" ? () => galleryPage(obj) : () => coursePage(obj);
  Q = { kind: kind, obj: obj, id: obj.id, title: title, qs: qs, i: 0, right: 0, streak: 0, back: back };
  questionPage(true);
}
function questionPage(first) {
  const q = Q.qs[Q.i], items = [p_("Question " + (Q.i + 1) + " of " + Q.qs.length + ". " + Q.right + " right so far."), el("p", { cls: "question big", text: q.q })];
  let focus = null;
  if (q.clip) { focus = btn("Play the sound", () => playClip(q.clip), "Listen, then answer"); items.push(focus); }
  const group = el("div", { role: "group", "aria-label": "Choices" });
  q.choices.forEach((c, i) => { const b = btn((i + 1) + ". " + c, () => answer(c), null, c); b.className = "choice"; group.appendChild(b); focus = focus || b; });
  items.push(group, btn("Leave the quiz", () => Q.back(), "Your answers so far are not saved"));
  page("quiz", Q.title, items, focus, () => Q.back(), "courses");
  say((first ? Q.title + ". " + Q.qs.length + " questions. " : "") + "Question " + (Q.i + 1) + ". " + q.q + (q.clip ? " Press Play the sound first." : "") + " Choices: " + q.choices.join("; ") + ".", true);
}
function answer(choice) {
  const q = Q.qs[Q.i], right = choice === q.answer, p = prog();
  let extra = "";
  if (right) { Q.right++; Q.streak++; if (q.ear) p.earRight++; if (Q.streak > p.bestStreak) p.bestStreak = Q.streak; play(Q.streak % 3 === 0 ? "streak" : "right"); if (Q.streak % 3 === 0) extra = " " + Q.streak + " in a row!"; }
  else { Q.streak = 0; play("wrong"); }
  const text = (right ? "Right!" + extra : "Not quite. The answer is " + q.answer + ".") + " " + q.why, last = Q.i + 1 >= Q.qs.length;
  const next = btn(last ? "See my score" : "Next question", () => { if (last) quizDone(); else { Q.i++; questionPage(false); } });
  page("quiz", Q.title, [p_("Question " + (Q.i + 1) + " of " + Q.qs.length + ": " + q.q), el("p", { cls: right ? "feedback right" : "feedback wrong", text: text }), next, q.clip ? btn("Play the sound again", () => playClip(q.clip)) : null], next, () => Q.back(), "courses");
  say(text, true);
}
function quizDone() {
  const p = prog(), r = recordQuiz(p, Q.kind, Q.id, Q.right, Q.qs.length), badge = celebrate(), z = Q;
  play(r.passed ? "fanfare" : "page"); if (r.stars) setTimeout(() => play("star"), 2300);
  const text = "You got " + z.right + " of " + z.qs.length + " right: " + r.pct + " percent. " + (r.stars ? r.stars + " star" + (r.stars > 1 ? "s" : "") + "! " : "") +
    (r.passed ? (z.kind === "lesson" ? "Lesson finished! Your study notes are ready in the Study Guide." : z.kind === "stage" ? "Stage passed!" : z.kind === "gallery" ? "Great listening!" : "You passed the final test. Congratulations, graduate!") : "You need 60 percent to pass. Try again; you can do it!") +
    (r.better ? " A new best!" : "") + badge + (user ? " Saved." : "");
  const items = [el("p", { cls: "big", text: text })];
  let focus = null;
  if (z.kind === "lesson") {
    const nx = nextLesson(z.obj);
    if (r.passed) { focus = btn("Study notes for this lesson", () => studyLessonPage(z.obj, () => lessonPage(z.obj))); items.push(focus); if (nx) items.push(btn("Next lesson: " + nx.title, () => lessonPage(nx))); if (z.obj.number === 3 || !nx) items.push(btn("Stage quiz: " + z.obj.stage.title, () => startQuiz("stage", z.obj.stage))); }
    items.push(btn("Try the quiz again", () => startQuiz("lesson", z.obj)), btn("Back to the lesson", () => lessonPage(z.obj)));
  } else if (z.kind === "stage") {
    const c = z.obj.course, ns = c.stages[z.obj.number];
    if (r.passed) { focus = ns ? btn("Start stage " + ns.number + ": " + ns.title, () => stagePage(ns)) : btn("Take the final test", () => startQuiz("final", c)); items.push(focus); }
    items.push(btn("Try the quiz again", () => startQuiz("stage", z.obj)), btn("Back to the stage", () => stagePage(z.obj)));
  } else if (z.kind === "gallery") items.push(btn("Try again", () => startQuiz("gallery", z.obj)), btn("Back to the Sound Gallery", () => galleryPage(z.obj)));
  else items.push(btn("Try again", () => startQuiz("final", z.obj)), btn("Back to the course", () => coursePage(z.obj)));
  page("result", "Your score", items, focus || items[1], () => z.back(), "courses");
  say(text, true);
}

// ---- Sound gallery ------------------------------------------------------------------------------
function galleryPage(c) {
  const p = prog(), g = courseGallery(c);
  const tour = btn("Play all, with names", () => startTour(c, 0), "Says each name, then plays its sound. Escape stops.");
  const items = [p_("Each button plays one sound of " + c.title + " and says what to listen for."), tour, btn("Stop", () => { stopTour(); stopClip(); hush(); say("Stopped.", true); }),
    btn("Name That Sound quiz" + (p.gallery[c.id] !== undefined ? ", best " + p.gallery[c.id] + " percent" : ""), () => startQuiz("gallery", c), "10 sounds: choose what each one is")];
  const list = el("div", { role: "group", "aria-label": "Sounds" });
  g.forEach((it, i) => { const b = btn((i + 1) + ". " + it.name, () => playGallery(it), it.about); b.appendChild(el("span", { cls: "about", text: " " + it.about, "aria-hidden": "true" })); list.appendChild(b); });
  items.push(list, btn("Match the sounds", () => matchPage({ id: "gallery-" + c.id, title: "Sounds: " + c.title })), btn("Back to " + c.title, () => coursePage(c)));
  page("gallery", "Sound Gallery: " + c.title, items, tour, () => coursePage(c), "courses");
  say("Sound Gallery for " + c.title + ". " + g.length + " sounds. Choose a sound to hear it, play them all with their names, or take the Name That Sound quiz.", true);
}

// ---- Matching game -------------------------------------------------------------------------------
let M = null;
function matchMenu() {
  const p = prog(), items = [p_("Match each item in the first list with its partner in the second list. Words sets match music words to their meanings. Sound sets match a sound to its name.")];
  matchSets().forEach(s => items.push(btn(s.title + (p.match[s.id] !== undefined ? ", best score " + p.match[s.id] : ""), () => matchPage(s))));
  page("matchmenu", "Matching Game", items, items[1], () => coursesPage(), "match");
  say("Matching Game. Choose a set. " + p.matchWins + " games won so far.", true);
}
function matchPage(set) {
  const m = newMatch(set.id, rng); M = m;
  const L = [], R = [];
  const label = (side, i) => { const c = m[side][i]; return c.label + (m.matched[c.pair] !== undefined ? " (matched)" : m.chosen && m.chosen.side === side && m.chosen.i === i ? " (chosen)" : ""); };
  const refresh = () => { L.forEach((b, i) => { b.textContent = label("left", i); b.classList.toggle("done", m.matched[m.left[i].pair] !== undefined); }); R.forEach((b, i) => { b.textContent = label("right", i); b.classList.toggle("done", m.matched[m.right[i].pair] !== undefined); }); };
  const again = btn("Play again", () => matchPage(set));
  const pickIt = (side, i) => {
    audio(); const res = matchPick(m, side, i);
    if (res.clip) playClip(res.clip); else play(res.sound);
    if (res.clip && res.sound !== "flip") play(res.sound);
    refresh();
    let text = res.say;
    if (m.done) { const p = prog(), score = matchScore(m); p.matchWins++; p.points += 5; if (p.match[set.id] === undefined || score > p.match[set.id]) p.match[set.id] = score; text += " Score " + score + "." + celebrate() + (user ? " Saved." : ""); again.focus(); }
    say(text, true);
  };
  m.left.forEach((c, i) => { const b = el("button", { type: "button", text: c.label }); b.addEventListener("click", () => pickIt("left", i)); L.push(b); });
  m.right.forEach((c, i) => { const b = el("button", { type: "button", text: c.label }); b.addEventListener("click", () => pickIt("right", i)); R.push(b); });
  page("match", "Matching: " + set.title, [el("div", { cls: "cols" }, [el("section", { "aria-label": "First list" }, [el("h2", { text: "First list: " + (m.sound ? "sounds" : "words") }), ...L]), el("section", { "aria-label": "Second list" }, [el("h2", { text: "Second list: " + (m.sound ? "names" : "meanings") }), ...R])]), again, btn("Back to the sets", () => matchMenu())], L[0], () => matchMenu(), "match");
  say("Matching " + set.title + ". " + m.total + " pairs. Choose an item in the first list, then its match in the second list.", true);
}

// ---- Study guide -----------------------------------------------------------------------------------
function studyPage() {
  const p = prog(), items = [p_("Notes for every lesson: the words to know, a tip, and the answers to remember. Lessons you finished are marked done. You can add your own notes too.")];
  COURSES.forEach(c => { const done = c.stages.reduce((n, s) => n + s.lessons.filter(l => lessonDone(p, l.id)).length, 0); items.push(btn(c.title + ": " + done + " of 9 lessons done", () => studyCoursePage(c))); });
  page("study", "Study Guide", items, items[1], () => coursesPage(), "study");
  say("Study Guide. Choose a course to study its notes.", true);
}
function studyCoursePage(c) {
  const p = prog(), items = [btn("Read all notes for " + c.title, () => studyAllPage(c))];
  c.stages.forEach(s => { items.push(el("h2", { text: "Stage " + s.number + ": " + s.title })); s.lessons.forEach(l => items.push(btn(l.title + (lessonDone(p, l.id) ? ", done" : ", not done yet") + (p.notes[l.id] ? ", has my notes" : ""), () => studyLessonPage(l, () => studyCoursePage(c))))); });
  items.push(btn("Back to the Study Guide", () => studyPage()));
  page("studycourse", "Study Guide: " + c.title, items, items[0], () => studyPage(), "study");
  say("Study Guide for " + c.title + ". Choose a lesson, or read all notes.", true);
}
function studyAllPage(c) {
  const p = prog(), text = c.stages.map(s => s.lessons.map(l => studyNotes(l, p)).join("\n\n")).join("\n\n"), body = reading(text, "All notes for " + c.title);
  page("studyall", "All notes: " + c.title, [body, btn("Read aloud", () => say(text, true)), btn("Stop reading", () => hush()), btn("Back", () => studyCoursePage(c))], body, () => studyCoursePage(c), "study");
  say("All notes for " + c.title + ".", true);
}
function studyLessonPage(l, back) {
  const p = prog(), text = studyNotes(l, p), body = reading(text, "Study notes: " + l.title);
  const area = el("textarea", { id: "mynote", rows: "4" }); area.value = p.notes[l.id] || "";
  const save = btn("Save my note", () => { const t = area.value.trim(); if (t) p.notes[l.id] = t; else delete p.notes[l.id]; play("star"); say((t ? "Your note is saved." : "Your note is removed.") + (user ? "" : " You are a guest, so it is kept only until you close the app.") + celebrate(), true); });
  page("studylesson", "Study notes: " + l.title, [body, el("label", { for: "mynote", text: "My notes" }), area, save, btn("Read aloud", () => say(text, true)), btn("Open the lesson", () => lessonPage(l)), btn("Back", back)], body, back, "study");
  say("Study notes for " + l.title + ".", true);
}

// ---- Music lab -------------------------------------------------------------------------------------
let labOctave = 4;
const PIANO_KEYS = { a: 0, w: 1, s: 2, e: 3, d: 4, f: 5, t: 6, g: 7, y: 8, h: 9, u: 10, j: 11, k: 12 };
function select(id, label, items, value) { const s = el("select", { id: id }); items.forEach(([v, t]) => { const o = el("option", { value: v, text: t }); if (v === value) o.selected = true; s.appendChild(o); }); return [el("label", { for: id, text: label }), s]; }
function labPlay(spec, said) { const p = prog(); p.labPlays++; if (said) say(said, true); playClip(spec); if (p.labPlays % 10 === 0) { const b = celebrate(); if (b) say(b.trim(), false); } else persist(); }
function labPage() {
  const [il, is] = select("inst", "Instrument", SK.INSTRUMENT_IDS.map(i => [i, SK.INSTRUMENTS[i].name]), S.instrument);
  is.addEventListener("change", () => { S.instrument = is.value; persist(); labPlay({ inst: S.instrument, notes: "C4 E4 G4 C5:2", bpm: 110 }, SK.INSTRUMENTS[S.instrument].name); });
  const [rl, rs] = select("root", "Root note", NOTE_NAMES.map((n, i) => [String(i), spokenNote(i)]), "0");
  const [sl, ss] = select("scale", "Scale", Object.keys(SCALES).map(k => [k, SCALES[k].name]), "major");
  const [cl, cs] = select("chord", "Chord", Object.keys(CHORD_TYPES).map(k => [k, CHORD_TYPES[k].name]), "major");
  const [vl, vs] = select("interval", "Interval", INTERVALS.slice(1).map((n, i) => [String(i + 1), n]), "7");
  const root = () => 60 + parseInt(rs.value, 10);
  const keys = el("div", { cls: "piano", role: "group", "aria-label": "Piano keys. With a keyboard: A S D F G H J K are white keys, W E T Y U black keys, Z and X change the octave." });
  const keyBtn = (s, label) => { const b = el("button", { type: "button", text: label, cls: label.indexOf("sharp") > 0 || label.indexOf("flat") > 0 ? "black" : "white" }); b.addEventListener("click", () => { audio(); const m = 12 * (labOctave + 1) + s; labPlay({ inst: S.instrument, notes: midiName(m) + ":2", bpm: 100 }, null); }); return b; };
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].forEach(s => keys.appendChild(keyBtn(s, spokenNote(60 + s) + (s === 12 ? " high" : ""))));
  keys.addEventListener("keydown", e => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const k = e.key.toLowerCase();
    if (PIANO_KEYS[k] !== undefined) { e.preventDefault(); audio(); const m = 12 * (labOctave + 1) + PIANO_KEYS[k]; labPlay({ inst: S.instrument, notes: midiName(m) + ":2", bpm: 100 }, null); $("status").textContent = spokenNote(m) + " " + labOctave; }
    else if (k === "z" || k === "x") { e.preventDefault(); labOctave = Math.max(1, Math.min(7, labOctave + (k === "x" ? 1 : -1))); say("Octave " + labOctave, true); }
  });
  page("lab", "Music Lab", [p_("Play notes, scales, chords and intervals on " + SK.INSTRUMENT_IDS.length + " instruments. The sounds come from the app's own synthesizer."), il, is, rl, rs,
    btn("Play the root note", () => labPlay({ inst: S.instrument, notes: midiName(root()) + ":3", bpm: 100 }, spokenNote(root()))),
    sl, ss, btn("Play the scale", () => labPlay(scaleClip(root(), ss.value, S.instrument), spokenNote(root()) + " " + SCALES[ss.value].name)),
    cl, cs, btn("Play the chord", () => labPlay(chordClip(root(), cs.value, S.instrument, true), spokenNote(root()) + " " + CHORD_TYPES[cs.value].name)),
    vl, vs, btn("Play the interval", () => { const s = parseInt(vs.value, 10); labPlay(intervalClip(root(), s, S.instrument), INTERVALS[s] + " from " + spokenNote(root())); }),
    el("h2", { text: "Piano keys" }), keys], is, () => coursesPage(), "lab");
  say("Music Lab. Choose an instrument and a root note, then play scales, chords and intervals, or the piano keys.", true);
}

// ---- Progress, account, settings, help ---------------------------------------------------------------
function progressPage() {
  const p = prog(), o = overall(p), list = badgeList(), earned = list.filter(b => p.badges.indexOf(b.id) >= 0), todo = list.filter(b => p.badges.indexOf(b.id) < 0);
  const lines = [o.done + " of " + o.lessons + " lessons done.", o.finished + " of " + o.courses + " courses finished.", o.points + " points.", p.perfect + " perfect quizzes. Best streak: " + p.bestStreak + " right in a row.", p.matchWins + " matching games won. " + p.earRight + " listening questions right. " + p.labPlays + " sounds played in the Music Lab."];
  const items = lines.map(l => p_(l, "big"));
  items.push(el("h2", { text: "Courses" })); COURSES.forEach(c => items.push(btn(c.title + ": " + courseSummary(p, c), () => coursePage(c))));
  items.push(el("h2", { text: "Badges earned: " + earned.length }), el("ul", {}, earned.map(b => el("li", { text: b.name + ": " + b.about }))));
  items.push(el("h2", { text: "Badges to earn" }), el("ul", {}, todo.map(b => el("li", { text: b.name + ": " + b.about }))));
  page("progress", "My Progress", items, null, () => coursesPage(), "progress");
  say("My Progress. " + lines.join(" ") + " " + earned.length + " badges earned.", true);
}
function accountPage() {
  const o = overall(prog()), items = [];
  let text;
  if (user) {
    text = "You are signed in as " + user + ". Your progress saves by itself after every quiz, match and note. " + o.done + " lessons done, " + o.points + " points.";
    items.push(p_(text), btn("Save now", () => { const okSaved = persist(); play(okSaved ? "star" : "wrong"); if (okSaved) say("Saved! Your progress is safe.", true); }), btn("Change my password", () => passwordPage()), btn("Switch learner", () => signInPage()), btn("Make a new learner", () => newLearnerPage()));
  } else {
    text = "You are learning as a guest, so your progress is not saved yet. " + o.done + " lessons done. Make a learner to keep it.";
    items.push(p_(text), btn("Make a learner and keep my progress", () => newLearnerPage(true)), btn("Sign in as someone else", () => signInPage()));
  }
  items.push(p_("Your progress is kept on this device only, in this app's own storage."));
  page("account", "Sign In and Save Progress", items, items[1], () => coursesPage(), "account");
  say("Sign In and Save Progress. " + text, true);
}
function passwordPage() {
  const u = P.users[user], old = el("input", { type: "password", id: "op" }), pw = el("input", { type: "password", id: "np" }), pw2 = el("input", { type: "password", id: "np2" });
  const ok = btn("Change password", async () => {
    if (u.salt && await hashPin(old.value, u.salt) !== u.hash) { play("wrong"); say("The old password is not right.", true); return; }
    if (pw.value !== pw2.value) { play("wrong"); say("The two new passwords are not the same.", true); return; }
    u.salt = pw.value ? Math.random().toString(36).slice(2) + Date.now().toString(36) : ""; u.hash = u.salt ? await hashPin(pw.value, u.salt) : "";
    persist(); accountPage(); say(u.salt ? "Your new password is saved." : "Your password is removed.", true);
  });
  page("password2", "Change my password", (u.salt ? [el("label", { for: "op", text: "Old password" }), old] : []).concat([el("label", { for: "np", text: "New password (empty for none)" }), pw, el("label", { for: "np2", text: "Type the new password again" }), pw2, ok, btn("Back", () => accountPage())]), u.salt ? old : pw, () => accountPage(), "account");
  say("Change your password.", true);
}
function settingsPage() {
  const check = (key, label, after) => { const c = el("input", { type: "checkbox", id: "s_" + key }); c.checked = !!S[key]; c.addEventListener("change", () => { S[key] = c.checked; persist(); if (after) after(); play("click"); }); return el("label", {}, [c, document.createTextNode(" " + label)]); };
  const range = (key, label, lo, hi, step) => { const r = el("input", { type: "range", id: "s_" + key, min: lo, max: hi, step: step }); r.value = S[key]; r.addEventListener("change", () => { S[key] = parseFloat(r.value); persist(); }); return el("label", {}, [document.createTextNode(label + " "), r]); };
  page("settings", "Settings", [check("speech", "Voice (instructions, answers and results)"), check("readLessons", "Read lessons aloud when they open"), range("rate", "Voice speed", 0.5, 2.5, 0.1),
    check("sounds", "Sound effects"), range("effectsVolume", "Effects volume", 0, 100, 5), range("examplesVolume", "Music examples volume", 10, 150, 5),
    check("big", "Large text", applyLooks), check("contrast", "High contrast", applyLooks), p_(user ? "Settings are saved for " + user + "." : "You are a guest: settings are not saved."), btn("Help", () => helpPage(() => settingsPage()))], null, () => coursesPage(), "settings");
  say("Settings.", true);
}
function helpPage(back) {
  const body = reading(HELP_TEXT, "Help");
  page("help", "Help", [body, btn("Back", back)], body, back, signedIn ? "" : null);
  say("Help.", true);
}

// ---- Keys, Back button ------------------------------------------------------------------------------
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { const touring = !!tourTimer; stopTour(); hush(); stopClip(); e.preventDefault(); if (touring) { say("Stopped.", true); return; } if (backFn) backFn(); return; }
  if (e.key === "F1") { e.preventDefault(); if (pageId !== "help") helpPage(signedIn ? () => coursesPage() : () => signInPage()); return; }
  if (e.key === "F2") { e.preventDefault(); S.speech = !S.speech; persist(); if (!S.speech) hush(); else say("Voice on.", true); return; }
  if (e.key === "F3") { e.preventDefault(); S.sounds = !S.sounds; persist(); say(S.sounds ? "Sound effects on." : "Sound effects off.", true); return; }
  if (e.key === "F5" && lastText) { e.preventDefault(); say(lastText, true); return; }
  // Control+1 to 7 open the tabs in the Windows and phone app (a web browser keeps them for its own tabs).
  if (native && e.ctrlKey && /^[1-7]$/.test(e.key) && signedIn) { e.preventDefault(); openTab(TABS[parseInt(e.key, 10) - 1][0]); }
});
window.appBack = () => { if (backFn) { backFn(); return true; } return false; };
window.appPause = () => { stopTour(); hush(); stopClip(); };
signInPage(true);
