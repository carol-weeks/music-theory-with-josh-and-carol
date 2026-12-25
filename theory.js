// SPDX-License-Identifier: AGPL-3.0-or-later
// Music Theory With Josh & Carol: the courses, quizzes, matching game,
// study guide, badges and saved progress. Shared by the Linux app and by the
// phone, Windows and web app. Copyright (C) 2026 Carol and Josh (jhdrummer3).
"use strict";
var VERSION = "1.0.0";
var APP_NAME = "Music Theory With Josh & Carol";

// ---- Building the courses ------------------------------------------------------------------
// The course files (courses1.js ...) call course(), stage() and lesson().
var COURSES = [];
// lesson(title, text, tip, terms, quiz, listen, ear)
//   text: paragraphs split by a blank line.  tip: a tip or fun fact.
//   terms: [[word, meaning], ...]  quiz: [[question, right answer, [wrong answers], why, clip?], ...]
//   listen: [[label, instrument, notes, bpm?], ...]  ear: kind of listening question to add (see EAR).
function lesson(title, text, tip, terms, quiz, listen, ear) { return { title: title, text: text, tip: tip, terms: terms || [], quiz: quiz || [], listen: listen || [], ear: ear || null }; }
function stage(title, lessons) { return { title: title, lessons: lessons }; }
function course(id, title, about, stages) {
  var c = { id: id, title: title, about: about, stages: stages };
  stages.forEach(function (s, si) {
    s.id = id + "-" + (si + 1); s.course = c; s.number = si + 1;
    s.lessons.forEach(function (l, li) { l.id = s.id + "-" + (li + 1); l.stage = s; l.course = c; l.number = li + 1; l.who = (si * 3 + li) % 2 ? "Carol" : "Josh"; });
  });
  COURSES.push(c);
  return c;
}
function findCourse(id) { for (var i = 0; i < COURSES.length; i++) if (COURSES[i].id === id) return COURSES[i]; return null; }
function allLessons() { var out = []; COURSES.forEach(function (c) { c.stages.forEach(function (s) { s.lessons.forEach(function (l) { out.push(l); }); }); }); return out; }
function findLesson(id) { var all = allLessons(); for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i]; return null; }
function findStage(id) { for (var i = 0; i < COURSES.length; i++) for (var j = 0; j < COURSES[i].stages.length; j++) if (COURSES[i].stages[j].id === id) return COURSES[i].stages[j]; return null; }
function nextLesson(l) {
  var all = allLessons(), i = all.indexOf(l);
  return i >= 0 && i + 1 < all.length && all[i + 1].course === l.course ? all[i + 1] : null;
}
// ---- Sound Gallery (gallery.js fills it) ----------------------------------------------------
// Each course has named sounds: { id, name, about, lesson (a lesson id or null), clip }.
var GALLERY = {};
function gallery(courseId, items) {
  GALLERY[courseId] = items.map(function (it) { return { id: courseId + ":" + it[0], name: it[1], about: it[2], lesson: it[3] ? courseId + "-" + it[3] : null, clip: it[4] }; });
}
function courseGallery(c) { return GALLERY[c.id] || []; }
function galleryFor(l) { return courseGallery(l.course).filter(function (g) { return g.lesson === l.id; }); }
// "Which sound is this?" with three other sounds of the same course as the wrong answers.
function galleryQuestion(item, c, rng) {
  var others = shuffle(courseGallery(c).filter(function (g) { return g.name !== item.name; }), rng).slice(0, 3).map(function (g) { return g.name; });
  return { q: "Listen. Which of these is it?", choices: shuffle(others.concat([item.name]), rng), answer: item.name, why: item.name + ". " + item.about, clip: item.clip, ear: true };
}
function galleryQuiz(c, rng, n) { return shuffle(courseGallery(c), rng).slice(0, n || 10).map(function (g) { return galleryQuestion(g, c, rng); }); }

function paragraphs(text) { return String(text).split(/\n\s*\n/).map(function (p) { return p.replace(/\s+/g, " ").trim(); }).filter(Boolean); }
function lessonText(l) {
  return paragraphs(l.text).join("\n\n") + (l.tip ? "\n\n" + (l.who === "Josh" ? "Josh's tip: " : "Carol's fun fact: ") + l.tip : "");
}

// ---- Random numbers ------------------------------------------------------------------------
function makeRng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function shuffle(list, rng) { var a = list.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function pick(list, rng) { return list[Math.floor(rng() * list.length)]; }

// ---- Notes, scales and chords (also used by the Music Lab) ---------------------------------------
var NOTE_NAMES = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];
var SPOKEN_NOTE = { "C#": "C sharp", "Eb": "E flat", "F#": "F sharp", "Ab": "A flat", "Bb": "B flat" };
function midiName(m) { return NOTE_NAMES[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1); }
function spokenNote(m) { var n = NOTE_NAMES[((m % 12) + 12) % 12]; return SPOKEN_NOTE[n] || n; }
var SCALES = {
  major: { name: "major scale", steps: [0, 2, 4, 5, 7, 9, 11, 12] },
  minor: { name: "natural minor scale", steps: [0, 2, 3, 5, 7, 8, 10, 12] },
  harmonic: { name: "harmonic minor scale", steps: [0, 2, 3, 5, 7, 8, 11, 12] },
  melodic: { name: "melodic minor scale (going up)", steps: [0, 2, 3, 5, 7, 9, 11, 12] },
  pentatonic: { name: "major pentatonic scale", steps: [0, 2, 4, 7, 9, 12] },
  minorpent: { name: "minor pentatonic scale", steps: [0, 3, 5, 7, 10, 12] },
  blues: { name: "blues scale", steps: [0, 3, 5, 6, 7, 10, 12] },
  chromatic: { name: "chromatic scale", steps: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
  wholetone: { name: "whole tone scale", steps: [0, 2, 4, 6, 8, 10, 12] },
  dorian: { name: "Dorian mode", steps: [0, 2, 3, 5, 7, 9, 10, 12] },
  phrygian: { name: "Phrygian mode", steps: [0, 1, 3, 5, 7, 8, 10, 12] },
  lydian: { name: "Lydian mode", steps: [0, 2, 4, 6, 7, 9, 11, 12] },
  mixolydian: { name: "Mixolydian mode", steps: [0, 2, 4, 5, 7, 9, 10, 12] },
  locrian: { name: "Locrian mode", steps: [0, 1, 3, 5, 6, 8, 10, 12] }
};
var CHORD_TYPES = {
  major: { name: "major triad", steps: [0, 4, 7] }, minor: { name: "minor triad", steps: [0, 3, 7] },
  dim: { name: "diminished triad", steps: [0, 3, 6] }, aug: { name: "augmented triad", steps: [0, 4, 8] },
  sus2: { name: "suspended second (sus2)", steps: [0, 2, 7] }, sus4: { name: "suspended fourth (sus4)", steps: [0, 5, 7] },
  maj7: { name: "major seventh", steps: [0, 4, 7, 11] }, dom7: { name: "dominant seventh", steps: [0, 4, 7, 10] },
  min7: { name: "minor seventh", steps: [0, 3, 7, 10] }, halfdim: { name: "half-diminished seventh", steps: [0, 3, 6, 10] },
  dim7: { name: "diminished seventh", steps: [0, 3, 6, 9] }, add9: { name: "added ninth (add9)", steps: [0, 4, 7, 14] }
};
var INTERVALS = ["unison", "minor second", "major second", "minor third", "major third", "perfect fourth", "tritone", "perfect fifth", "minor sixth", "major sixth", "minor seventh", "major seventh", "octave"];
function notesText(midis, beats) { return midis.map(function (m) { return midiName(m) + (beats ? ":" + beats : ""); }).join(" "); }
function chordText(midis, beats) { return midis.map(midiName).join("+") + ":" + (beats || 3); }
function scaleClip(root, type, inst) { return { inst: inst || "piano", bpm: 160, notes: notesText(SCALES[type].steps.map(function (s) { return root + s; })) + ":2" }; }
function chordClip(root, type, inst, broken) {
  var ms = CHORD_TYPES[type].steps.map(function (s) { return root + s; });
  return { inst: inst || "piano", bpm: 120, notes: (broken ? notesText(ms) + " " : "") + chordText(ms, 3) };
}
function intervalClip(root, semis, inst, together) {
  return { inst: inst || "piano", bpm: 90, notes: together ? chordText([root, root + semis], 3) : midiName(root) + " " + midiName(root + semis) + ":2" };
}

// ---- Listening questions (Ear Training, and listening parts of other quizzes) -------------------------
// Each kind makes a question: { q, choices, answer, why, clip }.
var EAR_INST = ["piano", "flute", "violin", "trumpet", "guitar", "xylophone", "clarinet", "organ", "cello", "harp", "saxophone", "marimba", "banjo", "tuba"];
var EAR = {
  highlow: function (r) {
    var a = 55 + Math.floor(r() * 15), d = (1 + Math.floor(r() * 7)) * (r() < 0.5 ? -1 : 1), hi = d > 0;
    return { q: "Listen to two notes. Is the second note higher or lower than the first?", choices: ["Higher", "Lower"], answer: hi ? "Higher" : "Lower",
      why: "The second note was " + Math.abs(d) + " half step" + (Math.abs(d) > 1 ? "s " : " ") + (hi ? "higher." : "lower."), clip: { inst: "piano", bpm: 80, notes: midiName(a) + ":1.5 " + midiName(a + d) + ":2" } };
  },
  samediff: function (r) {
    var a = 57 + Math.floor(r() * 12), same = r() < 0.45, d = same ? 0 : (r() < 0.5 ? -1 : 1) * (1 + Math.floor(r() * 3));
    return { q: "Listen to two notes. Are they the same or different?", choices: ["The same", "Different"], answer: same ? "The same" : "Different",
      why: same ? "Both notes were " + spokenNote(a) + "." : "The first was " + spokenNote(a) + " and the second was " + spokenNote(a + d) + ".", clip: { inst: "piano", bpm: 80, notes: midiName(a) + ":1.5 " + midiName(a + d) + ":2" } };
  },
  direction: function (r) {
    var kind = pick(["up", "down", "same"], r), a = 60 + Math.floor(r() * 7), ms = [a];
    for (var i = 0; i < 4; i++) ms.push(kind === "same" ? a : ms[i] + (kind === "up" ? 1 : -1) * (1 + Math.floor(r() * 2)));
    var label = { up: "Up", down: "Down", same: "It stays on one note" }[kind];
    return { q: "Listen to the melody. Does it go up, go down, or stay on one note?", choices: ["Up", "Down", "It stays on one note"], answer: label,
      why: "The melody " + { up: "climbed higher with every note.", down: "went lower with every note.", same: "played the same note five times." }[kind], clip: { inst: "flute", bpm: 120, notes: notesText(ms) } };
  },
  int1: function (r) { return intervalQ(r, [1, 2, 3, 4]); },
  int2: function (r) { return intervalQ(r, [5, 7, 9, 12]); },
  intall: function (r) { return intervalQ(r, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]); },
  chord2: function (r) { return chordQ(r, ["major", "minor"]); },
  chord4: function (r) { return chordQ(r, ["major", "minor", "dim", "aug"]); },
  chord7: function (r) { return chordQ(r, ["maj7", "dom7", "min7", "dim7"]); },
  scale2: function (r) { return scaleQ(r, ["major", "minor"]); },
  scale4: function (r) { return scaleQ(r, ["major", "minor", "pentatonic", "chromatic"]); },
  meter: function (r) {
    var n = pick([2, 3, 4], r), bar = ["A"].concat(Array(n - 1).fill("W")).join(" ");
    var label = { 2: "2 beats in each bar (2/4 time)", 3: "3 beats in each bar (3/4 time)", 4: "4 beats in each bar (4/4 time)" };
    return { q: "Listen to the clicks. The loud click is beat one. How many beats are in each bar?", choices: [label[2], label[3], label[4]], answer: label[n],
      why: "The loud click came every " + n + " beats, so each bar has " + n + " beats.", clip: { inst: "piano", bpm: 120, notes: [bar, bar, bar, bar].join(" ") } };
  },
  tempo: function (r) {
    var fast = r() < 0.5, bpm = fast ? 150 + Math.floor(r() * 30) : 56 + Math.floor(r() * 14);
    return { q: "Listen to the beat. Is the tempo fast (like allegro) or slow (like adagio)?", choices: ["Fast, allegro", "Slow, adagio"], answer: fast ? "Fast, allegro" : "Slow, adagio",
      why: "The beat was about " + bpm + " beats a minute. " + (fast ? "That is fast." : "That is slow."), clip: { inst: "piano", bpm: bpm, notes: "K+W W S+W W K+W W S+W W" } };
  },
  dynamics: function (r) {
    var loud = r() < 0.5, m = 60 + Math.floor(r() * 7);
    return { q: "Listen to the melody. Does it get louder (crescendo) or softer (decrescendo)?", choices: ["Louder, a crescendo", "Softer, a decrescendo"], answer: loud ? "Louder, a crescendo" : "Softer, a decrescendo",
      why: loud ? "Each note was stronger than the last: a crescendo." : "Each note was gentler than the last: a decrescendo.", clip: { inst: "piano", bpm: 110, notes: notesText([m, m + 2, m + 4, m + 5, m + 7]), vols: loud ? [0.15, 0.3, 0.5, 0.75, 1] : [1, 0.75, 0.5, 0.3, 0.15] } };
  },
  instrument: function (r) { return instQ(r, EAR_INST); },
  orchestra: function (r) { return instQ(r, ["violin", "cello", "flute", "clarinet", "oboe", "trumpet", "horn", "tuba", "harp", "xylophone"]); },
  world: function (r) { return instQ(r, ["sitar", "koto", "steelpan", "kalimba", "bagpipe", "didgeridoo", "banjo", "accordion"]); }
};
function intervalQ(r, set) {
  var s = pick(set, r), root = 55 + Math.floor(r() * 10), choices = shuffle(set, r).slice(0, Math.min(4, set.length));
  if (choices.indexOf(s) < 0) choices[0] = s;
  choices.sort(function (a, b) { return a - b; });
  return { q: "Listen to two notes, one after the other. What is the interval between them?", choices: choices.map(function (x) { return INTERVALS[x]; }), answer: INTERVALS[s],
    why: "From " + spokenNote(root) + " up to " + spokenNote(root + s) + " is " + s + " half step" + (s > 1 ? "s" : "") + ": a " + INTERVALS[s] + ".", clip: intervalClip(root, s, "piano") };
}
function chordQ(r, set) {
  var t = pick(set, r), root = 55 + Math.floor(r() * 8);
  return { q: "Listen to the chord. What kind of chord is it?", choices: set.map(function (x) { return CHORD_TYPES[x].name; }), answer: CHORD_TYPES[t].name,
    why: "It was a " + CHORD_TYPES[t].name + " built on " + spokenNote(root) + ". " + CHORD_FEEL[t], clip: chordClip(root, t, "piano", true) };
}
var CHORD_FEEL = { major: "Major chords sound bright and happy.", minor: "Minor chords sound darker or sad.", dim: "Diminished chords sound tense and small.", aug: "Augmented chords sound stretched and dreamy, like a question.",
  maj7: "Major sevenths sound soft and jazzy.", dom7: "Dominant sevenths sound bluesy and want to move on.", min7: "Minor sevenths sound mellow and smooth.", dim7: "Diminished sevenths sound spooky, like an old movie villain." };
function scaleQ(r, set) {
  var t = pick(set, r), root = 57 + Math.floor(r() * 7);
  return { q: "Listen to the scale. Which kind of scale is it?", choices: set.map(function (x) { return SCALES[x].name; }), answer: SCALES[t].name,
    why: "It was the " + SCALES[t].name + " starting on " + spokenNote(root) + ".", clip: scaleClip(root, t, "piano") };
}
function instQ(r, set) {
  var t = pick(set, r), choices = shuffle(set.filter(function (x) { return x !== t; }), r).slice(0, 3).concat([t]);
  choices = shuffle(choices, r);
  var I = SK.INSTRUMENTS[t];
  return { q: "Listen. Which instrument does this sound like? (The app's synthesizer plays it.)", choices: choices.map(function (x) { return SK.INSTRUMENTS[x].name; }), answer: I.name,
    why: "That was the app's " + I.name + " sound.", clip: { inst: t, bpm: 100, notes: "C4 E4 G4 C5:2 G4 C4:2" } };
}
var EAR_KINDS = Object.keys(EAR);
function earQuestion(kind, rng) { var q = EAR[kind](rng); q.ear = true; return q; }
// A lesson's listening kind: one name, or a list used in turn.
function earKind(l, i) { return Array.isArray(l.ear) ? l.ear[i % l.ear.length] : l.ear; }

// ---- Quizzes -------------------------------------------------------------------------------------
function clipOf(c) { return c ? (c.notes ? c : { inst: c[0], notes: c[1], bpm: c[2], vols: c[3] }) : null; }
// A Listen button of a lesson: [label, instrument, notes, bpm, loudness of each note].
function listenClip(item) { return { inst: item[1], notes: item[2], bpm: item[3], vols: item[4] }; }
function fromData(item, rng) {
  var choices = shuffle([item[1]].concat(item[2]), rng);
  return { q: item[0], choices: choices, answer: item[1], why: item[3] || "", clip: clipOf(item[4]) };
}
// Questions for one lesson: its own questions plus listening questions.
function lessonQuiz(l, rng, earCount) {
  var qs = l.quiz.map(function (it) { return fromData(it, rng); });
  if (l.ear) for (var i = 0; i < (earCount === undefined ? (l.quiz.length ? 2 : 5) : earCount); i++) qs.push(earQuestion(earKind(l, i), rng));
  return shuffle(qs, rng);
}
function stageQuiz(s, rng) {
  var qs = [];
  s.lessons.forEach(function (l) { qs = qs.concat(l.quiz.map(function (it) { return fromData(it, rng); })); if (l.ear) for (var i = 0; i < (l.quiz.length ? 2 : 4); i++) qs.push(earQuestion(earKind(l, Math.floor(rng() * 5)), rng)); });
  qs = shuffle(qs, rng).slice(0, 8);
  var g = shuffle(courseGallery(s.course).filter(function (x) { return x.lesson && x.lesson.indexOf(s.id + "-") === 0; }), rng).slice(0, 2);
  return shuffle(qs.concat(g.map(function (x) { return galleryQuestion(x, s.course, rng); })), rng);
}
function finalExam(c, rng) {
  var qs = [];
  c.stages.forEach(function (s) { s.lessons.forEach(function (l) { qs = qs.concat(l.quiz.map(function (it) { return fromData(it, rng); })); if (l.ear) for (var i = 0; i < (l.quiz.length ? 1 : 2); i++) qs.push(earQuestion(earKind(l, Math.floor(rng() * 5)), rng)); }); });
  qs = shuffle(qs, rng).slice(0, 12);
  return shuffle(qs.concat(galleryQuiz(c, rng, 3)), rng);
}
function stars(right, total) { var p = total ? right / total : 0; return p >= 1 ? 3 : p >= 0.8 ? 2 : p >= 0.6 ? 1 : 0; }
var PASS = 0.6;

// ---- Saved progress --------------------------------------------------------------------------------
function newProgress() { return { lessons: {}, read: {}, stages: {}, finals: {}, match: {}, notes: {}, points: 0, perfect: 0, matchWins: 0, labPlays: 0, gallery: {}, heard: 0, earRight: 0, bestStreak: 0, badges: [], last: null }; }
function fixProgress(p) {
  var d = newProgress(); p = p && typeof p === "object" ? p : {};
  for (var k in d) if (!(k in p) || typeof p[k] !== typeof d[k] || Array.isArray(d[k]) !== Array.isArray(p[k])) p[k] = d[k];
  return p;
}
// Records a quiz. kind: "lesson", "stage" or "final". Returns what to say about it.
function recordQuiz(p, kind, id, right, total) {
  var pct = total ? Math.round(100 * right / total) : 0, store = kind === "lesson" ? p.lessons : kind === "stage" ? p.stages : kind === "gallery" ? p.gallery : p.finals;
  var before = store[id] || 0, better = pct > before;
  if (better) store[id] = pct;
  p.points += right * (kind === "final" ? 3 : kind === "stage" || kind === "gallery" ? 2 : 1);
  if (pct === 100 && total >= 3) p.perfect++;
  p.last = id;
  return { pct: pct, best: Math.max(pct, before), better: better && before > 0, passed: pct >= PASS * 100, stars: stars(right, total) };
}
function lessonDone(p, id) { return (p.lessons[id] || 0) >= PASS * 100; }
function courseStats(p, c) {
  var lessons = 0, done = 0, stagesPassed = 0;
  c.stages.forEach(function (s) { if ((p.stages[s.id] || 0) >= PASS * 100) stagesPassed++; s.lessons.forEach(function (l) { lessons++; if (lessonDone(p, l.id)) done++; }); });
  var final = p.finals[c.id] || 0, parts = lessons + c.stages.length + 1;
  var got = done + stagesPassed + (final >= PASS * 100 ? 1 : 0);
  return { lessons: lessons, done: done, stages: c.stages.length, stagesPassed: stagesPassed, final: final, finished: final >= PASS * 100, percent: Math.round(100 * got / parts) };
}
function courseSummary(p, c) {
  var s = courseStats(p, c);
  return s.percent + " percent: " + s.done + " of " + s.lessons + " lessons, " + s.stagesPassed + " of " + s.stages + " stage quizzes" + (s.finished ? ", final test passed with " + s.final + " percent" : s.final ? ", final test best " + s.final + " percent" : "");
}
// Where to go next: the first lesson not done yet.
function nextUp(p, c) {
  for (var i = 0; i < c.stages.length; i++) { var s = c.stages[i]; for (var j = 0; j < s.lessons.length; j++) if (!lessonDone(p, s.lessons[j].id)) return { lesson: s.lessons[j] }; if ((p.stages[s.id] || 0) < PASS * 100) return { stage: s }; }
  return (p.finals[c.id] || 0) < PASS * 100 ? { final: c } : null;
}
function overall(p) {
  var all = allLessons(), done = all.filter(function (l) { return lessonDone(p, l.id); }).length;
  var finished = COURSES.filter(function (c) { return courseStats(p, c).finished; }).length;
  return { lessons: all.length, done: done, courses: COURSES.length, finished: finished, points: p.points };
}

// ---- Badges ------------------------------------------------------------------------------------------
function badgeList() {
  var list = [
    { id: "first", name: "First Note", about: "Finish your first lesson.", test: function (p, o) { return o.done >= 1; } },
    { id: "ten", name: "Getting in Tune", about: "Finish 10 lessons.", test: function (p, o) { return o.done >= 10; } },
    { id: "fifty", name: "Half Way Harmony", about: "Finish 50 lessons.", test: function (p, o) { return o.done >= 50; } },
    { id: "all", name: "Music Theory Master", about: "Finish every lesson in every course.", test: function (p, o) { return o.done >= o.lessons; } },
    { id: "perfect", name: "Perfect Pitch", about: "Get every question right in a quiz.", test: function (p) { return p.perfect >= 1; } },
    { id: "perfect10", name: "Ten Perfect Quizzes", about: "Get every question right in 10 quizzes.", test: function (p) { return p.perfect >= 10; } },
    { id: "streak5", name: "On a Roll", about: "Answer 5 questions in a row right.", test: function (p) { return p.bestStreak >= 5; } },
    { id: "streak15", name: "Encore! Encore!", about: "Answer 15 questions in a row right.", test: function (p) { return p.bestStreak >= 15; } },
    { id: "match", name: "Perfect Pair", about: "Win a matching game.", test: function (p) { return p.matchWins >= 1; } },
    { id: "match10", name: "Matching Maestro", about: "Win 10 matching games.", test: function (p) { return p.matchWins >= 10; } },
    { id: "ear", name: "Golden Ears", about: "Answer 25 listening questions right.", test: function (p) { return p.earRight >= 25; } },
    { id: "detective", name: "Sound Detective", about: "Score 80 percent or more in the Name That Sound quiz of 3 courses.", test: function (p) { return Object.keys(p.gallery).filter(function (k) { return p.gallery[k] >= 80; }).length >= 3; } },
    { id: "listener", name: "Big Listener", about: "Play 100 sounds in the Sound Galleries.", test: function (p) { return p.heard >= 100; } },
    { id: "lab", name: "Lab Explorer", about: "Play 20 sounds in the Music Lab.", test: function (p) { return p.labPlays >= 20; } },
    { id: "notes", name: "Note Taker", about: "Write your own note in the Study Guide.", test: function (p) { return Object.keys(p.notes).some(function (k) { return p.notes[k]; }); } },
    { id: "points500", name: "500 Points", about: "Earn 500 points.", test: function (p) { return p.points >= 500; } }
  ];
  COURSES.forEach(function (c) { list.push({ id: "course-" + c.id, name: c.title + " Graduate", about: "Pass the final test of " + c.title + ".", test: function (p) { return (p.finals[c.id] || 0) >= PASS * 100; } }); });
  return list;
}
// Adds badges just earned; returns them.
function newBadges(p) {
  var o = overall(p), got = [];
  badgeList().forEach(function (b) { if (p.badges.indexOf(b.id) < 0 && b.test(p, o)) { p.badges.push(b.id); got.push(b); } });
  return got;
}

// ---- Matching game ------------------------------------------------------------------------------------
// Sets: each course's words, "everything", and sound sets (match a sound to its name).
var SOUND_SETS = {
  "sound-intervals": { title: "Sounds: intervals", make: function (r) { return shuffle([1, 2, 3, 4, 5, 7, 9, 12], r).slice(0, 6).map(function (s) { return { a: "Play sound", clip: intervalClip(60, s, "piano"), b: INTERVALS[s] }; }); } },
  "sound-chords": { title: "Sounds: chords", make: function (r) { return shuffle(["major", "minor", "dim", "aug", "dom7", "maj7", "sus4"], r).slice(0, 6).map(function (t) { return { a: "Play sound", clip: chordClip(60, t, "piano", true), b: CHORD_TYPES[t].name }; }); } },
  "sound-scales": { title: "Sounds: scales", make: function (r) { return shuffle(["major", "minor", "pentatonic", "blues", "chromatic", "wholetone", "harmonic"], r).slice(0, 6).map(function (t) { return { a: "Play sound", clip: scaleClip(60, t, "piano"), b: SCALES[t].name }; }); } },
  "sound-instruments": { title: "Sounds: instruments", make: function (r) { return shuffle(EAR_INST.concat(["sitar", "steelpan", "bagpipe", "koto"]), r).slice(0, 6).map(function (t) { return { a: "Play sound", clip: { inst: t, bpm: 100, notes: "C4 E4 G4 C5:2" }, b: SK.INSTRUMENTS[t].name }; }); } }
};
function matchSets() {
  var out = [{ id: "all", title: "Words from every course" }];
  COURSES.forEach(function (c) { if (termsFor("course-" + c.id).length >= 6) out.push({ id: "course-" + c.id, title: "Words: " + c.title }); });
  Object.keys(SOUND_SETS).forEach(function (k) { out.push({ id: k, title: SOUND_SETS[k].title }); });
  COURSES.forEach(function (c) { if (courseGallery(c).length >= 6) out.push({ id: "gallery-" + c.id, title: "Sounds: " + c.title }); });
  return out;
}
function termsFor(setId) {
  var out = [];
  COURSES.forEach(function (c) { if (setId === "all" || setId === "course-" + c.id) c.stages.forEach(function (s) { s.lessons.forEach(function (l) { l.terms.forEach(function (t) { out.push({ a: t[0], b: t[1] }); }); }); }); });
  return out;
}
function newMatch(setId, rng, size) {
  size = size || 6;
  var gc = setId.indexOf("gallery-") === 0 ? findCourse(setId.slice(8)) : null;
  var pairs = gc ? shuffle(courseGallery(gc), rng).map(function (g) { return { a: "Play sound", clip: g.clip, b: g.name }; }) : SOUND_SETS[setId] ? SOUND_SETS[setId].make(rng) : shuffle(termsFor(setId), rng);
  var sound = !!SOUND_SETS[setId] || !!gc, seen = {};
  pairs = pairs.filter(function (p) { var a = "a:" + p.a, b = "b:" + p.b; if ((!sound && seen[a]) || seen[b]) return false; seen[a] = seen[b] = 1; return true; }).slice(0, size);
  pairs.forEach(function (p, i) { p.n = i; });
  var left = shuffle(pairs, rng).map(function (p, i) { return { pair: p.n, label: sound ? "Sound " + (i + 1) : p.a, clip: p.clip || null }; });
  var right = shuffle(pairs, rng).map(function (p) { return { pair: p.n, label: p.b }; });
  return { set: setId, sound: sound, left: left, right: right, chosen: null, matched: {}, misses: 0, moves: 0, done: false, total: pairs.length, started: Date.now() };
}
// side "left" or "right"; i = index. Returns { say, sound, clip }.
function matchPick(m, side, i) {
  var card = m[side][i];
  if (!card || m.matched[card.pair] !== undefined) return { say: "That one is already matched.", sound: "miss" };
  if (!m.chosen || m.chosen.side === side) {
    m.chosen = { side: side, i: i };
    return { say: card.label + " chosen. Now choose its match in the other list.", sound: "flip", clip: card.clip };
  }
  var other = m[m.chosen.side][m.chosen.i], L = side === "left" ? card : other, R = side === "left" ? other : card;
  m.moves++; m.chosen = null;
  if (L.pair === R.pair) {
    m.matched[L.pair] = true;
    var left = m.total - Object.keys(m.matched).length;
    if (!left) { m.done = true; return { say: "Match! " + L.label + " goes with " + R.label + ". You matched them all with " + m.misses + " miss" + (m.misses === 1 ? "" : "es") + "!", sound: "fanfare" }; }
    return { say: "Match! " + (m.sound ? "That sound is " : L.label + " means ") + R.label + ". " + left + " left.", sound: "match" };
  }
  m.misses++;
  return { say: "Not a match. Try again.", sound: "miss" };
}
function matchScore(m) { return Math.max(0, 100 - m.misses * 10); }

// ---- Study guide ---------------------------------------------------------------------------------------
function studyNotes(l, p) {
  var lines = [l.title + " (" + l.course.title + ", stage " + l.stage.number + ": " + l.stage.title + ")"];
  if (l.terms.length) { lines.push("Words to know:"); l.terms.forEach(function (t) { lines.push("- " + t[0] + ": " + t[1]); }); }
  if (l.tip) lines.push((l.who === "Josh" ? "Josh's tip: " : "Carol's fun fact: ") + l.tip);
  if (l.quiz.length) { lines.push("Questions to remember:"); l.quiz.forEach(function (q) { lines.push("- " + q[0] + " Answer: " + q[1] + "." + (q[3] ? " " + q[3] : "")); }); }
  var gs = galleryFor(l); if (gs.length) { lines.push("Sounds to know (in the Sound Gallery):"); gs.forEach(function (g) { lines.push("- " + g.name + ": " + g.about); }); }
  if (l.ear) lines.push("Listening practice: " + [].concat(l.ear).filter(function (k, i, a) { return a.indexOf(k) === i; }).map(function (k) { return EAR_ABOUT[k]; }).join(" Also: "));
  if (p && p.notes[l.id]) lines.push("My notes: " + p.notes[l.id]);
  return lines.join("\n");
}
var EAR_ABOUT = { highlow: "is the second note higher or lower?", samediff: "are two notes the same or different?", direction: "does a melody go up, down or stay the same?", int1: "seconds and thirds.", int2: "fourths, fifths, sixths and octaves.",
  intall: "every interval up to an octave.", chord2: "major or minor chords.", chord4: "major, minor, diminished and augmented chords.", chord7: "seventh chords.", scale2: "major or minor scales.", scale4: "major, minor, pentatonic and chromatic scales.",
  meter: "2, 3 or 4 beats in a bar.", tempo: "fast or slow tempo.", dynamics: "crescendo or decrescendo.", instrument: "naming instruments by their sound.", orchestra: "orchestra instruments by their sound.", world: "world instruments by their sound." };

// ---- Help ------------------------------------------------------------------------------------------------
var HELP_TEXT = "Welcome to " + APP_NAME + ", version " + VERSION + ".\n\n" +
  "Learn music theory, every kind of music and every kind of instrument, with Josh and Carol. Copyright (C) 2026 Carol and Josh (jhdrummer3). Free software under the GNU AGPL, version 3 or later.\n\n" +
  "THE TABS. Courses: " + "13 courses, each with 3 stages. Every stage has 3 lessons, a quiz for each lesson, and a stage quiz. Each course ends with a final test. Every course also has a Sound Gallery: named sounds of its instruments or kinds of music, a Play all with names tour, and a Name That Sound quiz. Matching Game: match music words to their meanings, or sounds to their names. Study Guide: notes for every lesson, the words to know, and the answers to remember. You can add your own notes. Music Lab: play notes, scales, chords and intervals on many instruments. My Progress: your points, badges and how far you are in each course. Sign In: make a learner so your progress is saved. Settings and Help.\n\n" +
  "LESSONS. Read the lesson, or press Read aloud. Press the Listen buttons to hear the examples. Then take the lesson quiz. Get at least 60 percent to finish the lesson. Your study notes are ready right after.\n\n" +
  "QUIZZES. Choose an answer. You hear if it was right, and why. Some questions have a Play the sound button: listen first, then answer. Three right in a row gives a sparkle. 60 percent passes, 80 percent gets 2 stars, 100 percent gets 3 stars.\n\n" +
  "SOUND GALLERY. Open a course and choose Sound Gallery. Each button plays one sound and says what to listen for. Play all with names says each name, then plays its sound; press Escape or Stop to end it. Name That Sound plays 10 sounds; you choose what each one is.\n\n" +
  "MATCHING GAME. Choose an item in the first list, then its match in the second list. For sound sets, choosing a sound plays it.\n\n" +
  "KEYS. Tab and the arrow keys move. Enter or Space chooses. Escape goes back. F1 is help. F2 turns the voice on or off. F3 turns sound effects on or off. F5 repeats what was said last. Control with 1 to 7 opens a tab: 1 Courses, 2 Matching Game, 3 Study Guide, 4 Music Lab, 5 My Progress, 6 Sign In, 7 Settings. In the Music Lab piano, the keys A W S E D F T G Y H U J K play the notes from C to the next C, and Z and X move down or up an octave.\n\n" +
  "SAVING. When you are signed in, everything saves by itself after every quiz, match and note. A guest's progress is not saved.\n\n" +
  "SOUNDS. Every sound is made by the app's own synthesizer, 24-bit, 48,000 Hz, stereo. The instruments sound like the real ones, so you can learn how they differ, but a real instrument has even more color.";
