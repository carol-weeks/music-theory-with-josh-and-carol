// SPDX-License-Identifier: AGPL-3.0-or-later
// Checks every course, lesson, quiz question, sound clip, the matching game,
// the study guide, badges and saved progress.  Run: node tests/test_theory.js
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const WWW = path.join(__dirname, "..", "www");
const FILES = ["sounds.js", "theory.js", "courses1.js", "courses2.js", "courses3.js", "courses4.js", "gallery.js"];
// Run the files the way a browser does: all together, in this context (a separate vm context is very slow).
vm.runInThisContext(FILES.map(f => fs.readFileSync(path.join(WWW, f), "utf8")).join("\n;\n"), { filename: "www" });
const T = vm.runInThisContext("({ GALLERY, courseGallery, galleryFor, galleryQuiz, VERSION, COURSES, SK, allLessons, findLesson, findStage, nextLesson, lessonText, lessonQuiz, stageQuiz, finalExam, earQuestion, EAR_KINDS, listenClip, makeRng, newProgress, fixProgress, recordQuiz, courseStats, courseSummary, nextUp, overall, badgeList, newBadges, matchSets, newMatch, matchPick, studyNotes, scaleClip, chordClip, intervalClip, SCALES, CHORD_TYPES, HELP_TEXT })");
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log("FAIL: " + m); } };

// ---- Content
ok(T.COURSES.length === 13, "13 courses, got " + T.COURSES.length);
const ids = new Set(); let lessons = 0, questions = 0, clips = 0, terms = 0;
const instruments = new Set(T.SK.INSTRUMENT_IDS);
for (const c of T.COURSES) {
  ok(c.stages.length === 3, c.id + " has 3 stages");
  ok(c.about && c.about.length > 20, c.id + " has an about line");
  for (const s of c.stages) {
    ok(s.lessons.length === 3, s.id + " has 3 lessons");
    for (const l of s.lessons) {
      lessons++;
      ok(!ids.has(l.id), "unique id " + l.id); ids.add(l.id);
      ok(l.text.length > 150, l.id + " text long enough");
      ok(l.tip && l.tip.length > 10, l.id + " has a tip");
      ok(l.quiz.length >= 3 || l.ear, l.id + " has questions or listening practice");
      if (c.id !== "ear") ok(l.terms.length >= 3, l.id + " has at least 3 words to know");
      for (const t of l.terms) { terms++; ok(t.length === 2 && t[0] && t[1], l.id + " term " + t); }
      for (const q of l.quiz) {
        questions++;
        ok(typeof q[0] === "string" && /[?.]$/.test(q[0].trim()), l.id + " question ends with ? or .: " + q[0]);
        ok(typeof q[1] === "string" && Array.isArray(q[2]) && q[2].length >= 1, l.id + " answers: " + q[0]);
        const all = [q[1]].concat(q[2]);
        ok(new Set(all).size === all.length, l.id + " answers are different: " + q[0]);
        ok(q[3] && q[3].length > 5, l.id + " explains: " + q[0]);
      }
      for (const li of l.listen) {
        clips++;
        ok(instruments.has(li[1]), l.id + " instrument " + li[1]);
        try { const p = T.SK.parseClip(li[2]); ok(p.beats > 0, "beats"); if (li[4]) ok(li[4].length === p.events.length, l.id + " loudness list matches notes: " + li[0]); }
        catch (e) { ok(false, l.id + " clip " + li[0] + ": " + e.message); }
      }
      for (const k of [].concat(l.ear || [])) ok(T.EAR_KINDS.includes(k), l.id + " ear kind " + k);
      ok(T.lessonText(l).includes(l.tip), l.id + " lesson text has the tip");
    }
  }
}
ok(lessons === 117, "117 lessons, got " + lessons);
console.log(`${T.COURSES.length} courses, ${lessons} lessons, ${questions} written questions, ${terms} words, ${clips} listen examples`);

// ---- Sound Gallery
let gcount = 0;
for (const c of T.COURSES) {
  const g = T.courseGallery(c);
  ok(g.length >= 10, c.id + " gallery has at least 10 sounds: " + g.length);
  ok(new Set(g.map(x => x.name)).size === g.length, c.id + " gallery names are different");
  for (const it of g) {
    gcount++;
    ok(it.about && it.about.length > 3, it.id + " says what to listen for");
    ok(!it.lesson || T.findLesson(it.lesson), it.id + " links to a real lesson: " + it.lesson);
    for (const part of it.clip.parts || [it.clip]) { ok(instruments.has(part.inst), it.id + " instrument " + part.inst); try { T.SK.parseClip(part.notes); } catch (e) { ok(false, it.id + ": " + e.message); } }
    const buf = T.SK.makeClip(it.clip); let pk2 = 0; for (let i = 0; i < buf.l.length; i += 7) pk2 = Math.max(pk2, Math.abs(buf.l[i]), Math.abs(buf.r[i]));
    ok(pk2 > 0.03 && isFinite(pk2), it.id + " makes sound " + pk2);
    ok(buf.l.length / 48000 < 20, it.id + " is shorter than 20 seconds");
  }
  for (const q of T.galleryQuiz(c, T.makeRng(5))) ok(q.choices.length === 4 && q.choices.includes(q.answer) && q.clip, c.id + " gallery question");
}
for (const l of T.allLessons()) ok(l.listen.length + T.galleryFor(l).length >= 1, l.id + " has at least one sound");
const keys = new Set(); for (const c of T.COURSES) for (const it of T.courseGallery(c)) keys.add(T.SK.clipKey(it.clip));
console.log(gcount + " Sound Gallery sounds, " + keys.size + " different clip files");

// ---- Quizzes and listening questions
const rng = T.makeRng(7);
for (const l of T.allLessons()) {
  const q = T.lessonQuiz(l, rng);
  ok(q.length >= 3, l.id + " lesson quiz has questions");
  for (const x of q) ok(x.choices.includes(x.answer) && new Set(x.choices).size === x.choices.length, l.id + " quiz question has its answer once: " + x.q);
}
for (const c of T.COURSES) {
  for (const s of c.stages) { const q = T.stageQuiz(s, rng); ok(q.length >= 6 && q.length <= 10, s.id + " stage quiz size " + q.length); }
  const f = T.finalExam(c, rng); ok(f.length >= 9 && f.length <= 15, c.id + " final size " + f.length);
}
for (const k of T.EAR_KINDS) for (let i = 0; i < 40; i++) {
  const q = T.earQuestion(k, rng);
  ok(q.choices.includes(q.answer) && new Set(q.choices).size === q.choices.length && q.clip && q.ear, "ear " + k + ": " + JSON.stringify(q.choices) + " " + q.answer);
  try { T.SK.parseClip(q.clip.notes); ok(instruments.has(q.clip.inst), "ear inst " + q.clip.inst); } catch (e) { ok(false, "ear clip " + k + ": " + e.message); }
}
// Sound clips really make sound, 48,000 Hz stereo, 24-bit WAV.
const b = T.SK.makeClip({ inst: "violin", notes: "C4 E4 G4:2", bpm: 120 });
let peak = 0; for (let i = 0; i < b.l.length; i++) peak = Math.max(peak, Math.abs(b.l[i]), Math.abs(b.r[i]));
ok(peak > 0.05 && peak < 1, "clip has sound, peak " + peak.toFixed(2));
const wav = T.SK.wavBytes(b), dv = new DataView(wav.buffer);
ok(dv.getUint16(22, true) === 2 && dv.getUint32(24, true) === 48000 && dv.getUint16(34, true) === 24, "WAV is 24-bit 48 kHz stereo");
for (const inst of T.SK.INSTRUMENT_IDS) { const x = T.SK.makeClip({ inst, notes: "C4 G4", bpm: 120 }); let p = 0; for (let i = 0; i < x.l.length; i++) p = Math.max(p, Math.abs(x.l[i])); ok(p > 0.02 && isFinite(p), "instrument makes sound: " + inst + " " + p); }
for (const n of T.SK.SOUND_NAMES) ok(T.SK.makeSound(n).l.length > 1000, "effect " + n);
const soft = T.SK.makeClip({ inst: "piano", notes: "C4", vols: [0.2] }), loud = T.SK.makeClip({ inst: "piano", notes: "C4", vols: [1] });
const pk = x => x.l.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
ok(pk(loud) > pk(soft) * 2, "loudness list works");

// ---- Progress, badges
const p = T.fixProgress(null);
ok(T.overall(p).done === 0, "new progress empty");
const l1 = T.COURSES[0].stages[0].lessons[0];
let r = T.recordQuiz(p, "lesson", l1.id, 3, 3);
ok(r.passed && r.stars === 3 && p.lessons[l1.id] === 100 && p.perfect === 1, "lesson recorded");
r = T.recordQuiz(p, "lesson", l1.id, 1, 3); ok(p.lessons[l1.id] === 100 && !r.passed, "best kept");
let got = T.newBadges(p).map(x => x.id);
ok(got.includes("first") && got.includes("perfect"), "badges first and perfect: " + got);
ok(T.newBadges(p).length === 0, "badges not given twice");
ok(T.nextUp(p, T.COURSES[0]).lesson === T.COURSES[0].stages[0].lessons[1], "next up is lesson 2");
for (const s of T.COURSES[0].stages) { T.recordQuiz(p, "stage", s.id, 9, 10); for (const l of s.lessons) T.recordQuiz(p, "lesson", l.id, 3, 3); }
T.recordQuiz(p, "final", "basics", 12, 15);
const st = T.courseStats(p, T.COURSES[0]);
ok(st.finished && st.percent === 100, "course finished: " + T.courseSummary(p, T.COURSES[0]));
ok(T.newBadges(p).some(x => x.id === "course-basics"), "graduate badge");
ok(T.nextUp(p, T.COURSES[0]) === null, "nothing left in basics");
const broken = T.fixProgress({ lessons: "bad", points: "x", badges: {} });
ok(typeof broken.lessons === "object" && broken.points === 0 && Array.isArray(broken.badges), "broken progress repaired");
ok(T.nextLesson(T.COURSES[0].stages[2].lessons[2]) === null, "no next lesson across courses");

// ---- Matching game
const sets = T.matchSets();
ok(sets.length >= 28, "match sets " + sets.length);
for (const s of sets) {
  const m = T.newMatch(s.id, T.makeRng(3));
  ok(m.total === 6, s.id + " has 6 pairs");
  let guard = 0, first = true;
  while (!m.done && guard++ < 100) {
    const i = m.left.findIndex(c => m.matched[c.pair] === undefined);
    if (first) { const wrong = m.right.findIndex(c => c.pair !== m.left[i].pair); T.matchPick(m, "left", i); T.matchPick(m, "right", wrong); first = false; continue; }
    const res = T.matchPick(m, "left", i); if (s.id.startsWith("sound") || s.id.startsWith("gallery")) ok(res.clip, "sound card plays");
    T.matchPick(m, "right", m.right.findIndex(c => c.pair === m.left[i].pair));
  }
  ok(m.done && m.misses === 1, s.id + " solved with 1 miss");
}

// ---- Study guide
const notes = T.studyNotes(l1, { notes: { [l1.id]: "Hum to feel it" } });
ok(notes.includes("Words to know") && notes.includes("Answer: A vibration") && notes.includes("My notes: Hum to feel it"), "study notes");
ok(T.studyNotes(T.COURSES[12].stages[0].lessons[0]).includes("Listening practice"), "ear study notes");
ok(T.HELP_TEXT.includes("Carol and Josh (jhdrummer3)"), "help has the license line");

console.log(fails ? fails + " FAILED" : "ALL OK");
process.exit(fails ? 1 : 0);
