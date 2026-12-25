// SPDX-License-Identifier: AGPL-3.0-or-later
// Music Theory With Josh & Carol: every sound is made here, by a small
// synthesizer, at 48,000 samples a second in stereo. The Linux app saves them
// as 24-bit WAV files; the phone, Windows and web app plays them with Web Audio.
// The instruments are made by the synthesizer too: they sound LIKE the real
// instruments, close enough to learn how each one is different.
// Copyright (C) 2026 Carol and Josh (jhdrummer3).
"use strict";
function SonaSoundKit() {
var SOUND_RATE = 48000;
function sbuf(sec) { var n = Math.max(1, Math.ceil(sec * SOUND_RATE)); return { l: new Float32Array(n), r: new Float32Array(n) }; }
function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
var WAVES = {
  square: function (x) { return x < 0.5 ? 0.55 : -0.55; },
  pulse: function (x) { return x < 0.25 ? 0.55 : -0.55; },
  tri: function (x) { return 4 * Math.abs(x - 0.5) - 1; },
  saw: function (x) { return 2 * x - 1; },
  sine: function (x) { return Math.sin(6.2832 * x); }
};
function tone(b, t0, dur, f0, f1, kind, vol, pan, env, vib) {
  var R = SOUND_RATE, s0 = Math.floor(t0 * R), n = Math.min(Math.floor(dur * R), b.l.length - s0);
  if (n <= 0) return;
  var w = WAVES[kind] || WAVES.sine, L = b.l, Rr = b.r;
  var gl = vol * Math.min(1, 1 - (pan || 0)), gr = vol * Math.min(1, 1 + (pan || 0));
  var full = Math.floor(dur * R);
  var att = env === "pad" ? Math.min(0.25, dur / 3) * R : 0.004 * R, rel = Math.min(0.06, dur / 4) * R;
  var decay = env === "pluck" ? Math.exp(-5 / full) : 1, df = (f1 - f0) / full / R;
  var ph = 0, e2 = 1, f = f0 / R, vm = 1;
  for (var i = 0; i < n; i++) {
    if (vib && (i & 31) === 0) vm = 1 + vib * Math.sin(2 * Math.PI * 5.5 * i / R);
    ph += f * vm; if (ph >= 1) ph -= 1;
    f += df;
    var e = e2; e2 *= decay;
    if (i < att) e *= i / att;
    if (i > full - rel) e *= (full - i) / rel;
    var v = w(ph) * e, k = s0 + i;
    L[k] += v * gl; Rr[k] += v * gr;
  }
}
function noise(b, t0, dur, vol, pan, bright, decay) {
  var R = SOUND_RATE, s0 = Math.floor(t0 * R), n = Math.floor(dur * R);
  var last = 0, seed = 12345 + s0;
  var gl = vol * Math.min(1, 1 - (pan || 0)), gr = vol * Math.min(1, 1 + (pan || 0));
  for (var i = 0; i < n; i++) {
    var k = s0 + i; if (k >= b.l.length) break;
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    var w = seed / 0x3fffffff - 1;
    var v = bright ? w - last * 0.9 : last * 0.9 + w * 0.1 * 3;
    last = w;
    var e = Math.exp(-(decay || 8) * i / R) * (i < 48 ? i / 48 : 1) * (i > n - 200 ? (n - i) / 200 : 1);
    b.l[k] += v * e * gl; b.r[k] += v * e * gr;
  }
}
function arp(b, t0, notes, step, kind, vol, pan, len) { notes.forEach(function (m, i) { tone(b, t0 + i * step, len || step * 1.6, mtof(m), mtof(m), kind, vol, pan, "pluck"); }); }

// ---- Sound effects --------------------------------------------------------------
var SOUND_GUIDE = {
  click: "a soft tick when you move or press a button", right: "a happy chime for a right answer", wrong: "a gentle boing for a wrong answer",
  streak: "a rising sparkle for three right in a row", fanfare: "trumpets when you finish a quiz or a course", star: "a twinkle for each star",
  badge: "a pop and chimes for a new badge", match: "a sparkle when a matching pair is right", miss: "a low wobble when a pair does not match",
  page: "a page turning when a lesson opens", hello: "a doorbell chime when you sign in"
};
var SOUNDS = {
  click: function (b) { tone(b, 0, 0.04, 1400, 1200, "sine", 0.25, 0, "pluck"); },
  right: function (b) { arp(b, 0, [72, 76, 79, 84], 0.07, "tri", 0.35, 0.2); tone(b, 0.28, 0.35, mtof(88), mtof(88), "sine", 0.18, -0.2, "pluck"); },
  wrong: function (b) { tone(b, 0, 0.3, 330, 180, "tri", 0.35, 0, "pluck", 0.03); tone(b, 0.05, 0.3, 335, 185, "tri", 0.2, 0.3, "pluck", 0.03); },
  streak: function (b) { for (var i = 0; i < 8; i++) tone(b, i * 0.05, 0.15, mtof(72 + i * 2), mtof(72 + i * 2), "sine", 0.25, -0.7 + i * 0.2, "pluck"); },
  fanfare: function (b) {
    var m = [[67, 0, 0.15], [67, 0.15, 0.1], [72, 0.25, 0.25], [76, 0.5, 0.2], [79, 0.7, 0.5], [76, 1.2, 0.15], [79, 1.35, 0.7]];
    m.forEach(function (x) { tone(b, x[1], x[2], mtof(x[0]), mtof(x[0]), "saw", 0.16, -0.3, "", 0.006); tone(b, x[1], x[2], mtof(x[0] - 12), mtof(x[0] - 12), "square", 0.1, 0.3); });
    kick(b, 0, 0.7); kick(b, 0.5, 0.7); snare(b, 0.7, 0.25); kick(b, 1.35, 0.7); noise(b, 1.35, 0.9, 0.12, 0, true, 3);
  },
  star: function (b) { for (var i = 0; i < 5; i++) tone(b, i * 0.04, 0.3, mtof(96 - i * 3), mtof(96 - i * 3), "sine", 0.15, i % 2 ? 0.5 : -0.5, "pluck"); },
  badge: function (b) { tone(b, 0, 0.08, 300, 900, "sine", 0.4, 0, "pluck"); arp(b, 0.08, [84, 88, 91, 96], 0.06, "tri", 0.22, 0.3); },
  match: function (b) { arp(b, 0, [79, 84, 88, 91, 96], 0.045, "sine", 0.25, 0); noise(b, 0, 0.4, 0.05, 0, true, 6); },
  miss: function (b) { tone(b, 0, 0.35, 220, 160, "tri", 0.3, 0, "pluck", 0.05); },
  flip: function (b) { noise(b, 0, 0.07, 0.15, 0, true, 40); tone(b, 0.02, 0.06, 600, 900, "sine", 0.12, 0, "pluck"); },
  page: function (b) { noise(b, 0, 0.25, 0.12, -0.6, false, 10); noise(b, 0.1, 0.2, 0.08, 0.6, true, 18); },
  hello: function (b) { tone(b, 0, 0.6, mtof(76), mtof(76), "sine", 0.3, -0.3, "pluck"); tone(b, 0.3, 0.9, mtof(72), mtof(72), "sine", 0.3, 0.3, "pluck"); },
  levelup: function (b) { for (var i = 0; i < 12; i++) tone(b, i * 0.06, 0.12, mtof(60 + i * 2), mtof(60 + i * 2), "square", 0.12, -0.8 + i * 0.15, "pluck"); tone(b, 0.72, 0.6, mtof(84), mtof(84), "saw", 0.12, 0, "", 0.01); },
  applause: function (b) { for (var i = 0; i < 70; i++) { var t = (i * 0.0277) % 1.6 + (i % 7) * 0.005; noise(b, t, 0.05, 0.12, ((i * 37) % 20) / 10 - 1, true, 60); } }
};
var SOUND_LEN = { fanfare: 2.3, applause: 1.8, levelup: 1.4, hello: 1.3, streak: 0.6, star: 0.5, wrong: 0.4, right: 0.7, page: 0.35, match: 0.5, badge: 0.5 };
var SOUND_NAMES = Object.keys(SOUNDS);
function finish(b) { for (var c = 0; c < 2; c++) { var ch = c ? b.r : b.l; for (var i = 0; i < ch.length; i++) ch[i] = Math.tanh(ch[i] * 1.1) * 0.92; } return b; }
function makeSound(name) { var b = sbuf(SOUND_LEN[name] || 0.6); if (SOUNDS[name]) SOUNDS[name](b); return finish(b); }

// ---- Drums ------------------------------------------------------------------------
function kick(b, t, v) { tone(b, t, 0.18, 120, 40, "sine", v || 0.7, 0, "pluck"); }
function snare(b, t, v, p) { noise(b, t, 0.14, v || 0.25, p || 0, true, 22); tone(b, t, 0.08, 220, 180, "tri", (v || 0.25) * 0.6, 0, "pluck"); }
var DRUMS = {
  K: function (b, t) { kick(b, t, 0.75); },                                   // bass drum (kick)
  S: function (b, t) { snare(b, t, 0.4, 0.1); },                               // snare drum
  H: function (b, t) { noise(b, t, 0.05, 0.16, 0.35, true, 80); },             // closed hi-hat
  O: function (b, t) { noise(b, t, 0.35, 0.14, 0.35, true, 9); },              // open hi-hat
  Y: function (b, t) { noise(b, t, 1.3, 0.22, -0.3, true, 2.5); },             // crash cymbal
  T: function (b, t) { tone(b, t, 0.3, 190, 120, "sine", 0.5, -0.4, "pluck"); }, // tom-tom
  W: function (b, t) { tone(b, t, 0.06, 1100, 1000, "sine", 0.45, 0.2, "pluck"); }, // wood block (also the metronome click)
  A: function (b, t) { tone(b, t, 0.06, 1650, 1500, "sine", 0.5, 0.2, "pluck"); }, // accented click (beat one)
  C: function (b, t) { for (var i = 0; i < 3; i++) noise(b, t + i * 0.012, 0.12, 0.3, 0, true, 30); }, // hand clap
  D: function (b, t) { tone(b, t, 0.25, 220, 150, "sine", 0.55, -0.3, "pluck"); noise(b, t, 0.03, 0.15, -0.3, true, 60); }, // hand drum, low "doum"
  E: function (b, t) { tone(b, t, 0.08, 700, 600, "tri", 0.35, 0.3, "pluck"); noise(b, t, 0.04, 0.2, 0.3, true, 70); }, // hand drum, high "tek"
  M: function (b, t) { noise(b, t, 0.09, 0.18, 0.5, true, 40); },              // maracas shake
  P: function (b, t) { tone(b, t, 0.5, 520, 515, "sine", 0.32, 0.3, "pluck"); tone(b, t, 0.3, 1040, 1035, "sine", 0.12, 0.3, "pluck"); noise(b, t, 0.02, 0.12, 0.3, true, 90); }, // tabla, ringing high "na"
  Q: function (b, t) { tone(b, t, 0.5, 85, 140, "sine", 0.6, -0.3, "pluck"); noise(b, t, 0.03, 0.1, -0.3, false, 50); }, // tabla, low bending "ge"
  G: function (b, t) { tone(b, t, 0.35, 170, 270, "sine", 0.55, -0.1, "pluck"); noise(b, t, 0.02, 0.15, 0, true, 70); }, // talking drum, rising
  N: function (b, t) { tone(b, t, 0.3, 340, 320, "sine", 0.45, 0.25, "pluck"); noise(b, t, 0.02, 0.15, 0.25, true, 80); }, // conga
  B: function (b, t) { tone(b, t, 0.15, 640, 610, "sine", 0.4, 0.45, "pluck"); noise(b, t, 0.015, 0.15, 0.45, true, 100); }, // bongo
  R: function (b, t) { tone(b, t, 0.03, 1800, 1700, "tri", 0.35, 0.1, "pluck"); noise(b, t, 0.02, 0.2, 0.1, true, 120); }, // rim click
  L: function (b, t) { noise(b, t, 0.25, 0.18, 0.4, true, 14); for (var i = 0; i < 3; i++) tone(b, t + i * 0.01, 0.15, 5200 + i * 700, 5200 + i * 700, "sine", 0.05, 0.4, "pluck"); }, // tambourine
  V: function (b, t) { tone(b, t, 0.3, 560, 560, "square", 0.13, 0.2, "pluck"); tone(b, t, 0.3, 840, 840, "square", 0.1, 0.2, "pluck"); }, // cowbell
  F: function (b, t) { noise(b, t, 0.04, 0.35, 0.2, true, 120); },             // finger snap
  J: function (b, t) { tone(b, t, 0.6, 75, 60, "sine", 0.75, 0, "pluck"); noise(b, t, 0.04, 0.12, 0, false, 30); }, // surdo, deep samba drum
  I: function (b, t) { tone(b, t, 1.0, 62, 44, "sine", 0.85, 0, "pluck"); noise(b, t, 0.15, 0.25, 0, false, 12); }, // taiko, huge boom
  U: function (b, t) { var p = [[1, 0.35], [1.48, 0.2], [2.1, 0.15], [2.9, 0.08]]; p.forEach(function (x, i) { tone(b, t, 3, 92 * x[0], 90 * x[0], "sine", x[1], i % 2 ? 0.3 : -0.3, "pluck"); }); } // gong
};

// ---- Instruments --------------------------------------------------------------------
// h: loudness of harmonics 1, 2, 3...; env: how the note starts and ends.
var INSTRUMENTS = {
  piano: { name: "piano", h: [1, 0.5, 0.25, 0.15, 0.08, 0.05], env: "pluck", fall: 2.2 },
  harpsichord: { name: "harpsichord", ks: 0.497, bright: 1, oct: 0, name2: "plucked keyboard" },
  organ: { name: "pipe organ", h: [1, 0.7, 0.5, 0.0, 0.35, 0, 0, 0.25], env: "hold" },
  synth: { name: "synthesizer", wave: "saw", env: "hold", vib: 0.004, sub: true },
  violin: { name: "violin", h: [1, 0.6, 0.45, 0.3, 0.25, 0.18, 0.12, 0.08], env: "bow", vib: 0.006, oct: 0 },
  viola: { name: "viola", h: [1, 0.7, 0.4, 0.3, 0.2, 0.12], env: "bow", vib: 0.005, oct: -1 },
  cello: { name: "cello", h: [1, 0.8, 0.5, 0.35, 0.2, 0.12], env: "bow", vib: 0.005, oct: -1 },
  bass: { name: "double bass", h: [1, 0.7, 0.35, 0.15], env: "bow", vib: 0.003, oct: -2 },
  pizzicato: { name: "plucked violin strings", ks: 0.49, oct: 0 },
  harp: { name: "harp", h: [1, 0.3, 0.1], env: "pluck", fall: 1.6 },
  flute: { name: "flute", h: [1, 0.25, 0.08], env: "breath", vib: 0.01, air: 0.03, oct: 1 },
  piccolo: { name: "piccolo", h: [1, 0.15], env: "breath", vib: 0.009, air: 0.02, oct: 2 },
  clarinet: { name: "clarinet", h: [1, 0, 0.55, 0, 0.35, 0, 0.2, 0, 0.1], env: "breath", vib: 0.002 },
  oboe: { name: "oboe", h: [0.5, 1, 0.8, 0.6, 0.5, 0.35, 0.2, 0.15], env: "breath", vib: 0.006 },
  bassoon: { name: "bassoon", h: [0.6, 1, 0.7, 0.5, 0.3, 0.2], env: "breath", vib: 0.004, oct: -2 },
  saxophone: { name: "saxophone", h: [1, 0.8, 0.7, 0.5, 0.4, 0.3, 0.2], env: "breath", vib: 0.008, air: 0.02 },
  trumpet: { name: "trumpet", h: [1, 0.9, 0.8, 0.6, 0.45, 0.35, 0.25, 0.15], env: "brass", vib: 0.004 },
  horn: { name: "French horn", h: [1, 0.55, 0.3, 0.15, 0.08], env: "brass", vib: 0.003, oct: -1 },
  trombone: { name: "trombone", h: [1, 0.8, 0.6, 0.45, 0.3, 0.2], env: "brass", vib: 0.003, oct: -1 },
  tuba: { name: "tuba", h: [1, 0.6, 0.3, 0.12], env: "brass", oct: -2 },
  xylophone: { name: "xylophone", h: [1, 0, 0, 0.3], env: "pluck", fall: 9, oct: 1 },
  marimba: { name: "marimba", h: [1, 0, 0, 0.15], env: "pluck", fall: 4 },
  glockenspiel: { name: "glockenspiel", h: [1, 0, 0, 0, 0.3], env: "pluck", fall: 3, oct: 2 },
  bells: { name: "tubular bells", partials: [[1, 1], [2.76, 0.5], [5.4, 0.3], [8.9, 0.15]], env: "pluck", fall: 1.2 },
  steelpan: { name: "steelpan", partials: [[1, 1], [2, 0.6], [3.01, 0.2], [4.2, 0.1]], env: "pluck", fall: 2.5, oct: 1 },
  guitar: { name: "acoustic guitar", ks: 0.4985, oct: -1 },
  electric: { name: "electric guitar", ks: 0.499, drive: true, oct: -1 },
  bassguitar: { name: "bass guitar", ks: 0.4995, oct: -2, soft: true },
  banjo: { name: "banjo", ks: 0.493, bright: 1 },
  ukulele: { name: "ukulele", ks: 0.495 },
  sitar: { name: "sitar", ks: 0.4992, buzz: true, oct: -1 },
  koto: { name: "koto", ks: 0.496, bright: 1 },
  kalimba: { name: "kalimba (mbira)", partials: [[1, 1], [5.4, 0.15]], env: "pluck", fall: 3, oct: 1 },
  accordion: { name: "accordion", wave: "saw", env: "hold", detune: 0.004 },
  bagpipe: { name: "bagpipes", wave: "pulse", env: "hold", drone: true },
  harmonica: { name: "harmonica", h: [1, 0.7, 0.6, 0.3, 0.2], env: "breath", vib: 0.01, oct: 1 },
  choir: { name: "choir singing aah", h: [1, 0.5, 0.6, 0.2, 0.15, 0.1], env: "bow", vib: 0.012, chorus: true },
  voice: { name: "a singing voice", h: [1, 0.6, 0.5, 0.25, 0.1], env: "bow", vib: 0.015 },
  didgeridoo: { name: "didgeridoo", h: [1, 0.8, 0.6, 0.5, 0.4, 0.3], env: "hold", wah: true, oct: -2 },
  timpani: { name: "timpani", partials: [[1, 1], [1.5, 0.5], [1.98, 0.35], [2.44, 0.2]], env: "pluck", fall: 1.6, oct: -1 },
  celesta: { name: "celesta", partials: [[1, 1], [4, 0.25], [9.8, 0.05]], env: "pluck", fall: 2.5, oct: 1 },
  hammond: { name: "Hammond organ", h: [1, 1, 0.8, 0.6, 0, 0.5, 0, 0.4], env: "hold", vib: 0.007 },
  epiano: { name: "electric piano", partials: [[1, 1], [2, 0.3], [7.1, 0.12]], env: "pluck", fall: 1.3 },
  steelguitar: { name: "steel guitar", h: [1, 0.55, 0.35, 0.2, 0.1], env: "pluck", fall: 0.9, vib: 0.012 },
  mandolin: { name: "mandolin", ks: 0.495, bright: 1 },
  oud: { name: "oud", ks: 0.4975, oct: -1, soft: true },
  pipa: { name: "pipa", ks: 0.494, bright: 1 },
  erhu: { name: "erhu", h: [1, 0.75, 0.6, 0.45, 0.3, 0.22, 0.15], env: "bow", vib: 0.014 },
  shakuhachi: { name: "shakuhachi", h: [1, 0.2, 0.06], env: "breath", vib: 0.009, air: 0.08 },
  panpipes: { name: "panpipes", h: [1, 0.12, 0.05], env: "breath", vib: 0.004, air: 0.06, oct: 1 },
  tinwhistle: { name: "tin whistle", h: [1, 0.35, 0.12], env: "breath", vib: 0.006, air: 0.02, oct: 1 }
};
var INSTRUMENT_IDS = Object.keys(INSTRUMENTS);
var SINE = new Float32Array(8193); for (var si = 0; si <= 8192; si++) SINE[si] = Math.sin(2 * Math.PI * si / 8192);
function ksString(b, t0, f, dur, vol, pan, I) {
  var R = SOUND_RATE, N = Math.max(2, Math.round(R / f)), ring = new Float32Array(N);
  var s0 = Math.floor(t0 * R), n = Math.min(b.l.length - s0, Math.floor(dur * R));
  var seed = Math.round(f * 7919) + 1;
  for (var i = 0; i < N; i++) { seed = (seed * 1103515245 + 12345) & 0x7fffffff; ring[i] = seed / 0x3fffffff - 1; }
  if (I.soft) for (var j = 1; j < N; j++) ring[j] = (ring[j] + ring[j - 1]) / 2;
  var gl = vol * (1 - pan), gr = vol * (1 + pan), damp = I.ks;
  var rel = Math.floor(0.03 * R);
  for (var k = 0; k < n; k++) {
    var x = k % N, v = ring[x];
    ring[x] = damp * (v + ring[(x + 1) % N]);
    var o = v;
    if (I.buzz) o = v + 0.35 * Math.abs(v) * Math.sin(k * 0.05);
    if (I.drive) o = Math.tanh(v * 3) * 0.6;
    if (k > n - rel) o *= (n - k) / rel;
    b.l[s0 + k] += o * gl; b.r[s0 + k] += o * gr;
  }
}
// Plays one note of an instrument into b at time t0 for dur seconds.
function playNote(b, inst, midi, t0, dur, vol) {
  var I = INSTRUMENTS[inst] || INSTRUMENTS.piano, R = SOUND_RATE;
  midi += 12 * (I.oct || 0);
  var f = mtof(midi), pan = Math.max(-0.6, Math.min(0.6, (midi - 62) / 26));
  vol = (vol || 1) * 0.42;
  if (I.ks) { ksString(b, t0, f, dur + 0.35, vol * (I.bright ? 0.8 : 1), pan, I); return; }
  if (I.wave) {
    var envw = I.env === "hold" ? "" : "pluck";
    tone(b, t0, dur, f, f, I.wave, vol * 0.4, pan, envw, I.vib);
    if (I.detune) tone(b, t0, dur, f * (1 + I.detune), f * (1 + I.detune), I.wave, vol * 0.3, -pan, envw);
    if (I.sub) tone(b, t0, dur, f / 2, f / 2, "square", vol * 0.15, 0, envw);
    if (I.drone) tone(b, t0, dur, mtof(45), mtof(45), "saw", vol * 0.18, -0.3, "");
    return;
  }
  var parts = I.partials || (I.h || [1]).map(function (a, k) { return [k + 1, a]; });
  var sum = 0; parts.forEach(function (p) { sum += p[1]; });
  var s0 = Math.floor(t0 * R), extra = I.env === "pluck" ? 0.6 : 0.08, n = Math.min(b.l.length - s0, Math.floor((dur + extra) * R));
  if (n <= 0) return;
  var att = { pluck: 0.003, bow: 0.08, breath: 0.05, brass: 0.04, hold: 0.015 }[I.env] * R;
  var rel = Math.min(0.08 * R, n / 3), hold = Math.floor(dur * R), fall = I.fall || 2;
  var gl = vol * (1 - pan) / sum, gr = vol * (1 + pan) / sum;
  // Fast version: a sine table, and slow changes (vibrato, wah, chorus, attack shapes) worked out
  // every 32 samples instead of every sample. Sounds the same, about five times faster.
  var np = parts.length, phases = new Float64Array(np), mult = new Float64Array(np), amps = new Float64Array(np), decay = new Float64Array(np), dmul = new Float64Array(np);
  for (var q = 0; q < np; q++) { mult[q] = f * parts[q][0] / R; decay[q] = 1; dmul[q] = I.env === "pluck" && q > 0 ? Math.exp(-q * 2 / R) : 1; }
  var seed = midi * 131 + 7, airLast = 0, envPl = 1, envMul = Math.exp(-fall / R), vib = 1, chorus = 1, brassE = 1;
  for (var i = 0; i < n; i++) {
    if ((i & 31) === 0) {
      vib = I.vib && i > 0.15 * R ? 1 + I.vib * Math.sin(2 * Math.PI * 5.2 * i / R) : 1;
      if (I.chorus) chorus = 1 + 0.003 * Math.sin(i / R * 3);
      for (var a = 0; a < np; a++) {
        var amp = parts[a][1];
        if (I.env === "brass") amp *= Math.min(1, 0.4 + i / (att * 4)) * (a > 2 ? Math.min(1, i / (att * 2)) : 1);
        if (I.wah) amp *= 0.6 + 0.4 * Math.sin(i / R * 4 + a);
        amps[a] = amp;
      }
    }
    var e;
    if (I.env === "pluck") { e = envPl * (i < att ? i / att : 1) * (i > n - rel ? (n - i) / rel : 1); envPl *= envMul; }
    else { e = i < att ? i / att : 1; if (I.env === "brass" && i < att * 3) e *= 0.8 + 0.2 * Math.min(1, i / (att * 3)); if (i > hold) e *= Math.max(0, 1 - (i - hold) / (extra * R)); }
    var v = 0;
    for (var pp = 0; pp < np; pp++) {
      var ph = phases[pp] + mult[pp] * vib * (pp === 0 ? chorus : 1);
      if (ph >= 1) ph -= Math.floor(ph);
      phases[pp] = ph;
      v += SINE[(ph * 8192) | 0] * amps[pp] * decay[pp];
      decay[pp] *= dmul[pp];
    }
    if (I.air) { seed = (seed * 1103515245 + 12345) & 0x7fffffff; var w = seed / 0x3fffffff - 1; airLast = airLast * 0.6 + w * 0.4; v += airLast * I.air * sum * 6; }
    v *= e;
    var k = s0 + i; b.l[k] += v * gl; b.r[k] += v * gr;
  }
}

// ---- Clips: notes written as text ------------------------------------------------------------
// "C4 E4 G4:2 - C4+E4+G4:4" = C, E, G held two beats, a rest, then a chord held four beats.
// Sharps are #, flats are b (Bb3). Single capital letters are drums (see DRUMS).
// K+H plays two drums together. Each note is one beat unless ":beats" follows.
var NOTE_BASE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function noteToMidi(s) {
  var m = /^([A-G])(#{1,2}|b{1,2})?(-?\d)$/.exec(s);
  if (!m) return null;
  var acc = m[2] ? (m[2][0] === "#" ? m[2].length : -m[2].length) : 0;
  return 12 * (parseInt(m[3], 10) + 1) + NOTE_BASE[m[1]] + acc;
}
function parseClip(text) {
  var out = [], t = 0;
  String(text).trim().split(/\s+/).forEach(function (tok) {
    if (!tok) return;
    var parts = tok.split(":"), beats = parts[1] ? parseFloat(parts[1]) : 1;
    if (!(beats > 0)) throw new Error("bad length in " + tok);
    var items = parts[0] === "-" ? [] : parts[0].split("+").map(function (x) {
      if (DRUMS[x]) return { drum: x };
      var n = noteToMidi(x); if (n === null) throw new Error("bad note " + x);
      return { midi: n };
    });
    out.push({ t: t, beats: beats, items: items });
    t += beats;
  });
  return { events: out, beats: t };
}
// spec: { inst, notes, bpm, vols } -> a stereo buffer. A band: { bpm, parts: [{ inst, notes, vols, vol }, ...] }.
function addPart(b, part, beat) {
  var clip = parseClip(part.notes), inst = part.inst || "piano", pv = part.vol === undefined ? 1 : part.vol;
  clip.events.forEach(function (ev, idx) {
    var loud = (part.vols && part.vols[idx] !== undefined ? part.vols[idx] : 1) * pv;
    var chord = ev.items.filter(function (x) { return x.midi !== undefined; }).length;
    ev.items.forEach(function (x) {
      if (x.drum) DRUMS[x.drum](b, ev.t * beat);
      else playNote(b, inst, x.midi, ev.t * beat, ev.beats * beat * 0.95, (chord > 1 ? 0.8 / Math.sqrt(chord) : 1) * loud);
    });
  });
}
function clipBeats(spec) { return (spec.parts || [spec]).reduce(function (m, p) { return Math.max(m, parseClip(p.notes).beats); }, 0); }
function makeClip(spec) {
  var bpm = spec.bpm || 96, beat = 60 / bpm, parts = spec.parts || [spec];
  var b = sbuf(clipBeats(spec) * beat + (spec.ring || 1.4));
  parts.forEach(function (p) { addPart(b, p, beat); });
  // Trim the silence at the end.
  var last = b.l.length - 1; while (last > SOUND_RATE * 0.2 && Math.abs(b.l[last]) < 1e-4 && Math.abs(b.r[last]) < 1e-4) last--;
  var cut = Math.min(b.l.length, last + 2400);
  return finish({ l: b.l.subarray(0, cut), r: b.r.subarray(0, cut) });
}
// A short, safe file name for a clip, with a checksum so two clips never share a name.
function clipKey(spec) {
  var text = JSON.stringify([spec.inst || "piano", spec.bpm || 96, spec.vols || null, spec.notes || null, spec.parts || null, spec.ring || null]);
  var h = 2166136261; for (var i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  var first = spec.parts ? "band" : (spec.inst || "piano");
  return first + "_" + h.toString(16) + "_" + text.length.toString(36);
}

// 24-bit PCM WAV, 48,000 Hz, two channels.
function wavBytes(b) {
  var n = b.l.length, data = n * 6, out = new Uint8Array(44 + data), v = new DataView(out.buffer);
  var str = function (o, s) { for (var i = 0; i < s.length; i++) out[o + i] = s.charCodeAt(i); };
  str(0, "RIFF"); v.setUint32(4, 36 + data, true); str(8, "WAVE"); str(12, "fmt ");
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true);
  v.setUint32(24, SOUND_RATE, true); v.setUint32(28, SOUND_RATE * 6, true); v.setUint16(32, 6, true); v.setUint16(34, 24, true);
  str(36, "data"); v.setUint32(40, data, true);
  var o = 44;
  for (var i = 0; i < n; i++) for (var c = 0; c < 2; c++) {
    var ch = c ? b.r : b.l;
    var s = Math.round(Math.max(-1, Math.min(1, ch[i])) * 8388607); if (s < 0) s += 16777216;
    out[o++] = s & 255; out[o++] = (s >> 8) & 255; out[o++] = (s >> 16) & 255;
  }
  return out;
}
return { SOUND_RATE: SOUND_RATE, SOUND_GUIDE: SOUND_GUIDE, SOUND_NAMES: SOUND_NAMES, makeSound: makeSound, INSTRUMENTS: INSTRUMENTS, INSTRUMENT_IDS: INSTRUMENT_IDS,
  DRUMS: Object.keys(DRUMS), noteToMidi: noteToMidi, parseClip: parseClip, clipBeats: clipBeats, makeClip: makeClip, clipKey: clipKey, wavBytes: wavBytes };
}
var SK = SonaSoundKit();
