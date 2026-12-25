// SPDX-License-Identifier: AGPL-3.0-or-later
// Music Theory With Josh & Carol: the Sound Gallery of every course. Each sound
// has a name and says what to listen for, so the instrument or kind of music can be
// told apart clearly. Bands play several instruments at once. All sounds are made by
// the app's synthesizer. Copyright (C) 2026 Carol and Josh (jhdrummer3).
"use strict";
function one(inst, notes, bpm, vols) { return { inst: inst, notes: notes, bpm: bpm || 100, vols: vols }; }
// band(bpm, [instrument, notes, loudness], ...)
function band(bpm) { var parts = Array.prototype.slice.call(arguments, 1).map(function (p) { return { inst: p[0], notes: p[1], vol: p[2] === undefined ? 1 : p[2] }; }); return { bpm: bpm, parts: parts }; }
function rep(s, n) { return Array(n + 1).join(s + " ").trim(); }
var ROCK = "K+H:0.5 H:0.5 S+H:0.5 H:0.5 K+H:0.5 K+H:0.5 S+H:0.5 H:0.5";
var ROCK4 = rep(ROCK, 4), ROCK2 = rep(ROCK, 2);

gallery("basics", [
  ["high", "A high note", "Fast vibrations make a high pitch, like this flute.", "1-2", one("flute", "C6:3")],
  ["low", "A low note", "Slow vibrations make a low pitch, like this tuba.", "1-2", one("tuba", "C4:3")],
  ["octave", "An octave", "C and the next C up. The higher one vibrates twice as fast, so they sound alike.", "1-3", one("piano", "C4:1.5 C5:1.5 C4+C5:3")],
  ["clap", "Noise with no pitch: claps", "A clap has no steady vibration, so it has no clear pitch.", "1-1", one("piano", "C C C:2 C C C:2", 110)],
  ["sung", "A sound with a clear pitch: singing", "A steady vibration gives a clear pitch you can sing back.", "1-1", one("voice", "G4:4")],
  ["treble", "Treble clef notes: a violin", "High notes like these are written in the treble clef.", "2-1", one("violin", "E4 G4 B4 D5 F5:3", 110)],
  ["bass", "Bass clef notes: a cello", "Low notes like these are written in the bass clef.", "2-1", one("cello", "G3 B3 D4 F4 A4:3", 110)],
  ["ledger", "Very high notes on ledger lines", "Notes above the staff need ledger lines.", "2-2", one("piccolo", "A4 B4 C5 D5:3", 110)],
  ["sharp", "C, then C sharp", "The sharp is one half step higher.", "2-3", one("piano", "C4:1.5 C#4:3", 90)],
  ["flat", "B, then B flat", "The flat is one half step lower.", "2-3", one("piano", "B4:1.5 Bb4:3", 90)],
  ["halfstep", "A half step", "The very next key: E to F.", "3-1", one("piano", "E4:1.5 F4:3", 90)],
  ["wholestep", "A whole step", "Two half steps: C to D.", "3-1", one("piano", "C4:1.5 D4:3", 90)],
  ["enharmonic", "Two names, one sound", "F sharp and G flat are the very same key.", "3-2", one("piano", "F#4:2 Gb4:2", 90)],
  ["byear", "A tune to learn by ear", "Listen and sing it back: do re mi fa sol fa mi re do.", "3-3", one("marimba", "C4 D4 E4 F4 G4:2 F4 E4 D4 C4:3", 120)]
]);

gallery("rhythm", [
  ["quarter", "Quarter notes", "One note on every beat, with the click.", "1-2", band(100, ["piano", "W W W W W W W W", 0.7], ["piano", "C4 C4 C4 C4 G4 G4 G4 G4"])],
  ["half", "Half notes", "One note every two beats.", "1-2", band(100, ["piano", "W W W W W W W W", 0.7], ["piano", "C4:2 E4:2 G4:2 C5:2"])],
  ["eighth", "Eighth notes", "Two notes on every beat.", "1-3", band(100, ["piano", "W W W W", 0.7], ["piano", "C4:0.5 D4:0.5 E4:0.5 F4:0.5 G4:0.5 F4:0.5 E4:0.5 D4:0.5"])],
  ["sixteenth", "Sixteenth notes", "Four quick notes on every beat.", "1-3", band(90, ["piano", "W W W W", 0.7], ["piano", rep("C4:0.25 E4:0.25 G4:0.25 E4:0.25", 4)])],
  ["rests", "Notes and rests", "Play, rest, play, rest: the silences are part of the rhythm.", "2-1", band(100, ["piano", "W W W W W W W W", 0.6], ["piano", "C4 - E4 - G4 - C5 -"])],
  ["dotted", "Dotted rhythm: long, short", "A dotted quarter and an eighth, again and again.", "2-2", one("piano", "C4:1.5 C4:0.5 E4:1.5 E4:0.5 G4:1.5 G4:0.5 C5:2", 100)],
  ["triplet", "Triplets", "Three even notes in each beat: trip-a-let.", "2-3", band(80, ["piano", "W W W W", 0.7], ["piano", rep("E4:0.333 G4:0.333 C5:0.334", 4)])],
  ["waltz", "A waltz in 3/4", "Oom-pah-pah: ONE two three, a deep bass then two light chords.", "3-1", band(150, ["bass", rep("C3 - -", 2) + " " + rep("G2 - -", 2), 0.8], ["piano", rep("- E4+G4 E4+G4", 2) + " " + rep("- D4+F4 D4+F4", 2), 0.6], ["violin", "E5:3 G5:3 F5:3 D5:3"])],
  ["march", "A march in 2/4", "LEFT right: a strong, even two, with snare drum and tuba.", "3-1", band(116, ["tuba", "C3 G2 C3 G2 F2 C3 G2 C3"], ["piano", "K+S S:0.5 S:0.5 K+S S K+S S:0.5 S:0.5 K+S S"], ["trumpet", "G4:0.5 G4:0.5 C5 E5 G5 F5:0.5 E5:0.5 D5 C5:2", 0.8])],
  ["jig", "A jig in 6/8", "Two big beats, each split in three: a galloping folk dance.", "3-2", band(110, ["violin", "D5:0.5 E5:0.5 F#5:0.5 G5:0.5 F#5:0.5 E5:0.5 D5:0.5 A4:0.5 D5:0.5 F#5:1.5"], ["piano", "K:1.5 K:1.5 K:1.5 K:1.5", 0.6])],
  ["swing", "Swing", "Long-short, long-short: the eighth notes skip, the heartbeat of jazz.", "3-3", band(140, ["piano", rep("O:0.667 H:0.333 O:0.667 H:0.333", 2), 0.7], ["saxophone", "C4:0.667 E4:0.333 G4:0.667 A4:0.333 Bb4:0.667 A4:0.333 G4:0.667 E4:0.333"])],
  ["syncopation", "Syncopation", "The accents land between the beats, so it bounces.", "3-3", band(100, ["piano", ROCK, 0.7], ["piano", "C4+E4:0.75 C4+E4:0.75 C4+E4:0.5 -:0.5 D4+F4:1 C4+E4:0.5"])],
  ["backbeat", "The backbeat", "The snare drum cracks on beats 2 and 4.", "3-3", one("piano", "K S K S K S K S", 100)]
]);

gallery("scales", [
  ["major", "Major scale", "Bright and happy: do re mi fa sol la ti do.", "1-1", scaleClip(60, "major", "piano")],
  ["minor", "Natural minor scale", "Darker and sad: listen to the third note.", "2-1", scaleClip(60, "minor", "piano")],
  ["harmonic", "Harmonic minor scale", "Minor with a raised 7th: a wide, exotic step near the top.", "2-2", scaleClip(60, "harmonic", "piano")],
  ["melodic", "Melodic minor scale", "Minor at the bottom, major at the top, going up.", "2-2", scaleClip(60, "melodic", "piano")],
  ["pentatonic", "Major pentatonic scale", "Five notes with no half steps: nothing ever clashes.", "3-2", scaleClip(60, "pentatonic", "koto")],
  ["blues", "Blues scale", "The minor pentatonic with the crying blue note.", "3-2", scaleClip(57, "blues", "electric")],
  ["chromatic", "Chromatic scale", "Every half step, black and white keys.", "1-1", scaleClip(60, "chromatic", "piano")],
  ["wholetone", "Whole tone scale", "Only whole steps: dreamy, with no home note.", "3-3", scaleClip(60, "wholetone", "harp")],
  ["dorian", "Dorian mode", "Minor, but with a brighter 6th: folk and funk.", "3-3", scaleClip(62, "dorian", "flute")],
  ["phrygian", "Phrygian mode", "A dark, Spanish-sounding step at the bottom.", "3-3", scaleClip(64, "phrygian", "guitar")],
  ["lydian", "Lydian mode", "Major with a raised 4th: floating, like film music.", "3-3", scaleClip(65, "lydian", "celesta")],
  ["mixolydian", "Mixolydian mode", "Major with a flat 7th: rock and Celtic music.", "3-3", scaleClip(67, "mixolydian", "bagpipe")]
]);

gallery("intervals", INTERVALS.slice(1).map(function (n, i) {
  var s = i + 1, refs = { 1: "1-3", 2: "1-3", 3: "1-3", 4: "1-3", 5: "1-2", 6: "2-1", 7: "1-2", 8: "2-3", 9: "1-3", 10: "2-2", 11: "2-2", 12: "3-3" };
  var feel = { 1: "very close and tense", 2: "a normal step, like do to re", 3: "a little sad", 4: "bright, the start of a major chord", 5: "strong and open, like Here Comes the Bride", 6: "restless, it wants to move", 7: "hollow and powerful, like Twinkle Twinkle",
    8: "bittersweet", 9: "sweet and wide, like My Bonnie", 10: "bluesy, it wants to move on", 11: "bright but tense, almost an octave", 12: "the same note, higher" };
  return [n.replace(/ /g, ""), INTERVALS[s].charAt(0).toUpperCase() + INTERVALS[s].slice(1), s + " half step" + (s > 1 ? "s" : "") + ": " + feel[s] + ".", refs[s], { inst: "piano", bpm: 90, notes: "C4:1.5 " + midiName(60 + s) + ":1.5 " + "C4+" + midiName(60 + s) + ":3" }];
}));

gallery("chords", [
  ["major", "Major chord", "Bright and happy.", "1-2", chordClip(60, "major", "piano", true)],
  ["minor", "Minor chord", "Darker, sad or serious.", "1-2", chordClip(60, "minor", "piano", true)],
  ["dim", "Diminished chord", "Tense and small, like a gasp.", "1-2", chordClip(60, "dim", "piano", true)],
  ["aug", "Augmented chord", "Stretched and dreamy, like a question.", "1-2", chordClip(60, "aug", "piano", true)],
  ["inversions", "One chord, three inversions", "C major with C, then E, then G on the bottom.", "1-3", one("piano", "C4+E4+G4:2 E4+G4+C5:2 G4+C5+E5:3", 100)],
  ["dom7", "Dominant seventh chord", "Bluesy, and it wants to move to the next chord.", "2-1", chordClip(55, "dom7", "piano", true)],
  ["maj7", "Major seventh chord", "Soft, warm and jazzy.", "2-1", chordClip(60, "maj7", "epiano", true)],
  ["min7", "Minor seventh chord", "Mellow and smooth.", "2-1", chordClip(57, "min7", "epiano", true)],
  ["sus4", "Suspended chord resolving", "Open and waiting, then it lands on major.", "2-2", one("guitar", "C4+F4+G4+C5:2 C4+E4+G4+C5:3", 90)],
  ["one45", "I, IV, V, I", "The backbone of folk, country and gospel.", "3-1", band(100, ["piano", "C4+E4+G4:2 F4+A4+C5:2 G4+B4+D5:2 C4+E4+G4:2"], ["bass", "C3:2 F2:2 G2:2 C3:2", 0.8])],
  ["pop", "I, V, vi, IV: the pop progression", "C, G, A minor, F: heard in countless pop songs.", "3-2", band(100, ["piano", "C4+E4+G4:2 B3+D4+G4:2 C4+E4+A4:2 C4+F4+A4:2"], ["bassguitar", "C3:2 G2:2 A2:2 F2:2", 0.9], ["piano", ROCK2, 0.5])],
  ["two51", "ii, V, I: the jazz progression", "Minor seventh, dominant seventh, major seventh.", "3-2", band(90, ["epiano", "D4+F4+A4+C5:2 D4+F4+G4+B4:2 C4+E4+G4+B4:4"], ["bass", "D3:2 G2:2 C3:4", 0.8])],
  ["authentic", "Authentic cadence: V to I", "It sounds finished, like a period.", "3-3", one("organ", "G3+B3+D4:2 C4+E4+G4:4", 80)],
  ["plagal", "Plagal cadence: Amen", "IV to I, the hymn ending.", "3-3", one("choir", "F3+A3+C4:2 C3+E3+G3:4", 70)],
  ["deceptive", "Deceptive cadence: a surprise", "You expect home, but it goes to minor.", "3-3", one("organ", "G3+B3+D4:2 A3+C4+E4:4", 80)]
]);

gallery("form", [
  ["steps", "A melody in steps", "Each note moves to its neighbor.", "1-1", one("flute", "C5 D5 E5 F5 E5 D5 E5 C5:2", 120)],
  ["leaps", "A melody with leaps", "Big jumps between notes.", "1-1", one("flute", "C5 G5 E5 C6 A5 F5 D5 C5:2", 120)],
  ["motif", "A motif: short, short, short, long", "A tiny idea that keeps coming back.", "1-2", one("piano", "G4:0.5 G4:0.5 G4:0.5 Eb4:3 - F4:0.5 F4:0.5 F4:0.5 D4:3", 108)],
  ["callresponse", "Call and response", "The trumpet calls, the saxophone answers.", "1-3", band(110, ["trumpet", "C5 Eb5 F5 G5:2 - - - - - - - -"], ["saxophone", "- - - - - - - - G4 F4 Eb4 C4:2 - -"], ["piano", rep("K H S H", 4), 0.4])],
  ["aba", "A B A form", "The tune, a different middle, then the tune again.", "2-1", one("xylophone", "C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2", 150)],
  ["versechorus", "Verse, then chorus", "The verse is quiet and tells the story; the chorus is big and catchy.", "2-2", band(110, ["voice", "E4 E4 E4 D4 C4:2 D4 E4:2 - G4:2 A4 G4 E4 C5:2 G4:2", 1], ["guitar", "C3+E3+G3:2 C3+E3+G3:2 A2+E3+A3:2 A2+E3+A3:2 C3+E3+G3+C4:2 F2+C3+F3+A3:2 C3+E3+G3+C4:2 G2+D3+G3+B3:2", 0.7], ["piano", "- - - - - - - - " + ROCK2, 0.6])],
  ["rondo", "Rondo: A B A C A", "The A tune keeps coming back between new parts.", "2-3", one("harpsichord", "C5 E5 G5 C5:1 F5 A5 F5 C5:1 C5 E5 G5 C5:1 D5 F5 B4 D5:1 C5 E5 G5 C5:2", 140)],
  ["variation", "A theme and a variation", "The tune, then the same tune in minor with a new rhythm.", "2-3", one("piano", "C4 C4 G4 G4 A4 A4 G4:2 C4:0.5 Eb4:0.5 C4 G4:0.5 Bb4:0.5 G4 Ab4:0.5 C5:0.5 Ab4 G4:2", 120)],
  ["monophony", "Monophony", "One melody alone.", "3-1", one("voice", "D4 F4 G4 A4:2 G4 F4 E4 D4:2", 100)],
  ["homophony", "Homophony", "A melody with chords under it.", "3-1", band(100, ["flute", "E5:2 F5:2 D5:2 C5:2"], ["piano", "C3+E4+G4:2 F3+A4+C5:2 G3+B3+D4:2 C3+E4+G4:2", 0.7])],
  ["polyphony", "Polyphony: a round", "The same tune starts again in a second and a third voice.", "3-2", band(120, ["flute", "C5 D5 E5 C5 C5 D5 E5 C5 E5 F5 G5:2 E5 F5 G5:2"], ["clarinet", "- - - - C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2"], ["bassoon", "- - - - - - - - C4 D4 E4 C4 C4 D4 E4 C4"])],
  ["counterpoint", "Contrary motion", "One line climbs while the other falls.", "3-2", one("harpsichord", "C4+C5 D4+B4 E4+A4 F4+G4 G4+F4 A4+E4 B4+D4 C5+C4:2", 110)],
  ["song", "A simple song idea", "Four chords and a hook: you can write one too!", "3-3", band(100, ["voice", "G4 G4 A4 G4 E4:2 C4:2 D4 E4 F4 E4 D4:4"], ["guitar", "C3+E3+G3+C4:2 C3+E3+G3+C4:2 G2+D3+G3+B3:2 G2+D3+G3+B3:2 F2+C3+F3+A3:2 F2+C3+F3+A3:2 G2+D3+G3+B3:4", 0.7])]
]);

gallery("expression", [
  ["pp", "Pianissimo: very soft", "Almost a whisper.", "1-1", one("piano", "C4 E4 G4 C5:2", 110, [0.15, 0.15, 0.15, 0.15])],
  ["ff", "Fortissimo: very loud", "As strong as it gets.", "1-1", one("piano", "C4 E4 G4 C5:2", 110, [1.3, 1.3, 1.3, 1.3])],
  ["cresc", "Crescendo", "Getting louder, little by little.", "1-2", one("violin", "C4 D4 E4 F4 G4 A4 B4 C5:2", 120, [0.12, 0.2, 0.3, 0.42, 0.55, 0.7, 0.85, 1.1])],
  ["decresc", "Decrescendo", "Getting softer, little by little.", "1-2", one("violin", "C5 B4 A4 G4 F4 E4 D4 C4:2", 120, [1.1, 0.85, 0.7, 0.55, 0.42, 0.3, 0.2, 0.12])],
  ["sfz", "Sforzando: a sudden accent", "Soft, soft, then one note hits hard.", "1-2", one("piano", "C4 E4 G4 C4+E4+G4+C5:2", 100, [0.25, 0.25, 0.25, 1.4])],
  ["staccato", "Staccato", "Short, bouncing notes with space between.", "1-3", one("piano", "C4:0.25 -:0.75 E4:0.25 -:0.75 G4:0.25 -:0.75 C5:0.25 -:0.75", 110)],
  ["legato", "Legato", "Smooth notes, joined together.", "1-3", one("violin", "C4 E4 G4 C5:2", 110)],
  ["adagio", "Adagio: slow", "A calm, slow tempo.", "2-1", one("piano", "C4 E4 G4 E4 C4:2", 60)],
  ["allegro", "Allegro: fast", "A quick, cheerful tempo.", "2-1", one("piano", "C4 E4 G4 E4 C4 E4 G4 E4 C4:2", 150)],
  ["presto", "Presto: very fast", "As quick as can be.", "2-1", one("piano", "C4 E4 G4 E4 C4 E4 G4 E4 C4 E4 G4 E4 C4:2", 200)],
  ["accel", "Accelerando", "The notes get faster and faster.", "2-2", one("piano", "C4:1 D4:0.9 E4:0.8 F4:0.7 G4:0.6 A4:0.5 B4:0.4 C5:0.35 D5:0.3 E5:0.25 F5:0.25 G5:2", 100)],
  ["rit", "Ritardando", "The notes slow down at the end.", "2-2", one("piano", "C5:0.25 B4:0.25 A4:0.3 G4:0.35 F4:0.4 E4:0.5 D4:0.6 C4:0.8 B3:1 C4:3", 100)],
  ["fermata", "A fermata: hold it", "The last note is held much longer.", "1-3", one("trumpet", "C4:0.5 E4:0.5 G4:0.5 C5:6", 100)],
  ["maestoso", "Maestoso: majestic", "Grand, proud and slow.", "2-3", band(70, ["horn", "C4:2 G4:1 C5:3 B4:1 G4:3"], ["timpani", "C3:1 C3:1 G2:2 C3:2 G2:2 C3:2", 0.8])],
  ["dolce", "Dolce: sweetly", "Gentle and sweet.", "2-3", one("flute", "E5:1.5 D5:0.5 C5 E5 G5:3", 80, [0.5, 0.5, 0.5, 0.5, 0.5])],
  ["repeat", "A section played twice", "A repeat sign sends you back: the same tune again.", "3-1", one("marimba", "C4 E4 G4 E4 F4 D4 C4:2 C4 E4 G4 E4 F4 D4 C4:2", 140)],
  ["endings", "First and second endings", "The same start, but a different ending the second time.", "3-1", one("marimba", "C4 E4 G4 E4 D4 F4 G4:2 C4 E4 G4 E4 F4 D4 C4:2", 140)],
  ["coda", "A coda", "An extra ending section, like a tail.", "3-2", one("piano", "C4 E4 G4 C5 G4 E4 C4:2 C5 G4 E4 C4 G3+C4+E4:4", 130)],
  ["score", "A full score: all families together", "Woodwinds, brass, percussion and strings all at once.", "3-3", band(90, ["flute", "G5:2 E5:2 F5:2 G5:2", 0.6], ["trumpet", "C5:2 C5:2 C5:2 B4:2", 0.6], ["timpani", "C3:2 C3:2 F2:2 G2:2", 0.7], ["violin", "E5:2 G5:2 A5:2 D5:2", 0.8], ["cello", "C3:2 E3:2 F3:2 G3:2", 0.8])]
]);

gallery("orchestra", [
  ["violin", "Violin", "The highest string: bright, singing, often the melody.", "1-1", one("violin", "G4 D5:2 B4 G5:3 F#5 E5 D5:2", 100)],
  ["viola", "Viola", "Like a violin, but deeper and warmer.", "1-1", one("viola", "C4 G4:2 E4 C5:3 B4 A4 G4:2", 100)],
  ["cello", "Cello", "Rich and singing, close to a human voice.", "1-2", one("cello", "C3 G3:2 E3 C4:3 B3 A3 G3:2", 90)],
  ["bass", "Double bass", "The lowest string, a deep foundation.", "1-2", one("bass", "E2:2 A2:2 D3:2 G3:2", 90)],
  ["pizz", "Plucked strings: pizzicato", "Short, plucked notes instead of the bow.", "1-3", one("pizzicato", "G4 B4 D5 G5 D5 B4 G4:2", 120)],
  ["harp", "Harp", "A sweep up the strings, then gentle plucked chords.", "1-3", one("harp", "C4:0.25 E4:0.25 G4:0.25 C5:0.25 E5:0.25 G5:0.25 C6:2 C4 G4 E5 C5:3", 100)],
  ["flute", "Flute", "Clear, bright and airy.", "2-1", one("flute", "G4:0.5 A4:0.5 B4 D5 G5:2 E5 D5:2", 110)],
  ["piccolo", "Piccolo", "The highest of all: tiny and piercing.", "2-1", one("piccolo", "G4:0.5 A4:0.5 B4 D5 G5:2 E5 D5:2", 110)],
  ["clarinet", "Clarinet", "Smooth and warm, a hollow woody tone.", "2-2", one("clarinet", "C4 E4 G4 C5:2 B4 G4 E4:2", 100)],
  ["sax", "Saxophone", "Bold and expressive: the voice of jazz.", "2-2", one("saxophone", "C4 Eb4 F4 Gb4 G4 Bb4 C5:2", 110)],
  ["oboe", "Oboe", "A clear, reedy, slightly nasal tone.", "2-3", one("oboe", "D4 F4 A4:2 G4 F4 E4 D4:2", 90)],
  ["bassoon", "Bassoon", "Low and reedy; it can sound serious or comical.", "2-3", one("bassoon", "C4 G4 C4 G4 A4 G4 F4 E4 C4:2", 120)],
  ["trumpet", "Trumpet", "Bright and bold: a fanfare.", "3-1", one("trumpet", "C4:0.5 C4:0.5 C4:0.5 E4:1.5 C4:0.5 E4:0.5 G4:3", 110)],
  ["horn", "French horn", "Warm, round and noble.", "3-1", one("horn", "C4:2 G4:1 E4:1 C5:3", 80)],
  ["trombone", "Trombone", "Big and brassy, with a slide.", "3-2", one("trombone", "C3 E3 G3 C4:2 Bb3 G3:2", 100)],
  ["tuba", "Tuba", "The lowest brass: a deep oom-pah.", "3-2", one("tuba", "C3 G2 C3 G2 F2 G2 C3:2", 110)],
  ["timpani", "Timpani", "Big tuned kettle drums: boom, boom, BOOM.", "3-3", one("timpani", "C3 G2 C3 G2 C3:0.5 C3:0.5 C3:0.5 C3:0.5 C3:3", 100)],
  ["xylophone", "Xylophone", "Wooden bars: bright, dry and quick.", "3-3", one("xylophone", "C5 E5 G5 C6 G5 E5 C5:2", 140)],
  ["marimba", "Marimba", "Wide wooden bars: warm and mellow.", "3-3", one("marimba", "C4 E4 G4 C5 G4 E4 C4:2", 140)],
  ["glock", "Glockenspiel", "Metal bars that sparkle like bells.", "3-3", one("glockenspiel", "C5 E5 G5 C6:2", 120)],
  ["bells", "Tubular bells", "Like church bells.", "3-3", one("bells", "E4:2 C4:2 D4:2 G3:4", 80)],
  ["snare", "Snare drum and cymbal", "A rattling snare roll, then a crash.", "3-3", one("piano", rep("S:0.25", 12) + " Y:3", 100)],
  ["tutti", "The whole orchestra", "Every family together: tutti!", "1-1", band(80, ["violin", "C5:2 E5:2 G5:4", 0.8], ["flute", "C6:2 E6:2 G6:4", 0.5], ["horn", "E4:2 G4:2 C5:4", 0.6], ["trumpet", "G4:2 C5:2 E5:4", 0.5], ["cello", "C3:2 C3:2 C3:4", 0.8], ["timpani", "C3:2 G2:2 C3:0.25 C3:0.25 C3:0.25 C3:0.25 C3:3", 0.7])]
]);

gallery("band", [
  ["piano", "Piano", "Hammers on strings: melody and chords at once.", "1-1", one("piano", "C3+C4+E4+G4:2 A2+C4+E4+A4:2 F2+C4+F4+A4:2 G2+B3+D4+G4:2", 100)],
  ["harpsichord", "Harpsichord", "Plucked strings: crisp and jangly, the Baroque keyboard.", "1-2", one("harpsichord", "C4:0.5 E4:0.5 G4:0.5 C5:0.5 E5:0.5 G4:0.5 C5:0.5 E5:0.5", 110)],
  ["organ", "Pipe organ", "Air through pipes: huge and steady.", "1-2", one("organ", "C3+C4+E4+G4:3 F3+C4+F4+A4:3 C3+C4+E4+G4:4", 80)],
  ["hammond", "Hammond organ", "The electric organ of gospel, jazz and rock, with a swirl.", "1-2", one("hammond", "C4+E4+G4:1.5 C4+E4+G4:0.5 Bb3+D4+F4:2 C4+E4+G4:4", 100)],
  ["epiano", "Electric piano", "A soft, bell-like keyboard of soul and jazz.", "1-3", one("epiano", "C4+E4+B4:2 A3+C4+G4:2 D4+F4+A4:2 G3+B3+F4:2", 90)],
  ["synth", "Synthesizer", "Electronic waves: buzzy and bold.", "1-3", one("synth", "C3 C4 G3 C4 Eb4 C4 G3 Bb3 C4:2", 120)],
  ["acoustic", "Acoustic guitar", "Steel strings strummed on a hollow body.", "2-1", one("guitar", "C3+E3+G3+C4+E4:1 C3+E3+G3+C4+E4:0.5 C3+E3+G3+C4+E4:0.5 G2+B2+D3+G3+B3:1 G2+B2+D3+G3+B3:1 A2+E3+A3+C4+E4:2 F2+C3+F3+A3+C4:2", 100)],
  ["electric", "Electric guitar", "Plugged in and distorted: a rock riff.", "2-1", one("electric", "E3:0.5 E3:0.5 G3:0.5 A3:1 E3:0.5 G3:0.5 Bb3:0.5 A3:2", 120)],
  ["bassguitar", "Bass guitar", "The low notes of the band, with the drums.", "2-1", one("bassguitar", "E2:0.5 E2:0.5 G2:0.5 E2:0.5 A2:0.5 G2:0.5 E2:1", 110)],
  ["drumkit", "Drum kit", "Kick, snare, hi-hat, toms and a crash.", "2-2", one("piano", ROCK2 + " S:0.25 S:0.25 T:0.25 T:0.25 T:0.5 T:0.5 K+Y:2", 110)],
  ["ukulele", "Ukulele", "Four sweet nylon strings from Hawaii.", "2-3", one("ukulele", "G4+C4+E4+A4:1 G4+C4+E4+A4:0.5 G4+C4+E4+A4:0.5 G4+C4+E4+A4:1 A4+C4+F4+A4:1 G4+B3+D4+G4:2", 110)],
  ["banjo", "Banjo", "Bright and twangy, a fast roll.", "2-3", one("banjo", "G4:0.5 B4:0.5 D5:0.5 G4:0.5 B4:0.5 D5:0.5 G4:0.5 D5:0.5 G4:2", 140)],
  ["mandolin", "Mandolin", "Small, bright and shimmering, with fast tremolo.", "2-3", one("mandolin", rep("D5:0.125", 8) + " " + rep("F#5:0.125", 8) + " " + rep("A5:0.125", 16), 100)],
  ["harmonica", "Harmonica", "A reedy mouth organ that can wail the blues.", "2-3", one("harmonica", "C4 E4 G4 A4 G4 E4 D4 C4:2", 100)],
  ["soprano", "Soprano voice", "The highest singing voice.", "3-1", one("voice", "C5 E5 G5 C6:3", 90)],
  ["bassvoice", "Bass voice", "The lowest singing voice.", "3-1", one("voice", "C3 G2 E2 C2:3", 90)],
  ["choir", "Choir: soprano, alto, tenor, bass", "Four voices together.", "3-2", one("choir", "C3+G3+E4+C5:2 F3+A3+F4+C5:2 G3+B3+D4+B4:2 C3+G3+E4+C5:3", 70)],
  ["quartet", "String quartet", "Two violins, a viola and a cello.", "3-3", band(80, ["violin", "E5:2 F5:2 D5:2 E5:2"], ["violin", "C5:2 C5:2 B4:2 C5:2", 0.7], ["viola", "G4:2 A4:2 G4:2 G4:2", 0.7], ["cello", "C3:2 F3:2 G3:2 C3:2", 0.8])],
  ["rockband", "Rock band", "Drums, bass, electric guitar and a singer.", "3-3", band(120, ["piano", ROCK4, 0.8], ["bassguitar", rep("E2:0.5", 8) + " " + rep("A2:0.5", 8) + " " + rep("E2:0.5", 8) + " " + rep("B2:0.5", 8), 0.9], ["electric", "E3+B3:2 E3+B3:2 A3+E4:2 A3+E4:2 E3+B3:2 E3+B3:2 B3+F#4:2 B3+F#4:2", 0.6], ["voice", "B4:2 G4 E4 - A4:2 B4 A4:2 G4 E4:3 F#4:4", 0.9])],
  ["jazzcombo", "Jazz combo", "Saxophone, piano, walking bass and ride cymbal.", "3-3", band(140, ["piano", rep("O:0.667 H:0.333 O", 4), 0.5], ["bass", "C3 E3 G3 A3 F3 A3 C4 D4 G3 B3 D4 F4 C4 G3 E3 C3", 0.8], ["epiano", "- C4+E4+A4:1.5 - - F4+A4+D5:1.5 - - F4+B4+E5:1.5 - - E4+A4+D5:1.5 -", 0.4], ["saxophone", "G4:0.667 A4:0.333 C5 E5:1.5 D5:0.5 C5 A4:2 B4 D5 F5:1.5 E5:0.5 C5:3", 1])],
  ["marching", "Marching band", "Brass and drums marching outdoors.", "3-3", band(116, ["trumpet", "C5:0.5 C5:0.5 G4 C5 E5 G5:2 E5 C5 D5 E5 C5:3", 0.8], ["trombone", "E3 G3 C4:2 E3 G3 C4:2 G3 B3 D4:2 E3 G3 C4:2", 0.7], ["tuba", "C3 G2 C3 G2 C3 G2 C3 G2 G2 D3 G2 D3 C3 G2 C3:2", 0.8], ["piano", rep("K+S S:0.5 S:0.5 K+S S", 4), 0.7])]
]);

gallery("world", [
  ["djembe", "Djembe", "A goblet drum played with bare hands: deep bass and sharp slaps.", "1-1", one("piano", "D:0.5 E:0.5 E:0.5 D:0.5 E:0.5 E:0.5 D E E D:0.5 E:0.5 E:0.5 D:0.5 E:1 D:2", 110)],
  ["talkingdrum", "Talking drum", "Squeezed under the arm, its pitch rises like speech.", "1-1", one("piano", "G G:0.5 G:0.5 G:2 G:0.5 G:0.5 G G:2", 100)],
  ["kora", "Kora (harp-lute)", "Rippling plucked strings of the West African griot.", "1-1", one("harp", "F4:0.5 A4:0.5 C5:0.5 A4:0.5 G4:0.5 C5:0.5 E5:0.5 C5:0.5 F4:0.5 A4:0.5 C5:0.5 F5:0.5 E5:2", 110)],
  ["mbira", "Mbira (kalimba)", "Metal tongues plucked with the thumbs.", "1-1", one("kalimba", "C4:0.5 G4:0.5 E4:0.5 A4:0.5 D4:0.5 G4:0.5 C4:0.5 E4:0.5 G4:2", 120)],
  ["polyrhythm", "Polyrhythm: 3 against 2", "Two drum patterns at once, three beats over two.", "1-1", band(80, ["piano", "D:0.667 D:0.667 D:0.666 D:0.667 D:0.667 D:0.666", 1], ["piano", "E E E E", 1])],
  ["salsa", "Salsa band", "Clave, congas, piano montuno and bass.", "1-2", band(180, ["piano", "W - - W - - W - - - W - W - - - " + "W - - W - - W - - - W - W - - -", 0.7], ["piano", rep("N:0.5 B:0.5 N:0.5 B:0.5", 8), 0.6], ["piano", rep("C4+E4+G4 - E4+G4+C5 - C4+E4+G4 - - E4+G4+C5", 2) + " " + rep("B3+D4+G4 - D4+G4+B4 - B3+D4+G4 - - D4+G4+B4", 2), 0.6], ["bassguitar", rep("- - - C3 - - G2:2", 2) + " " + rep("- - - G2 - - D3:2", 2), 0.9])],
  ["samba", "Samba", "Brazil's carnival: deep surdo drums, shakers and tambourines.", "1-2", band(100, ["piano", rep("J:2 J:1 J:1", 4), 1], ["piano", rep("M:0.25", 32), 0.7], ["piano", rep("L:0.5 -:0.25 L:0.25 -:0.5 L:0.5", 8), 0.7], ["piano", rep("W:0.25 -:0.5 W:0.25 -:0.25 W:0.25 -:0.5", 8), 0.6])],
  ["tango", "Tango", "Dramatic bandoneon (an accordion), violin and bass, with sharp accents.", "1-2", band(110, ["accordion", "A3+C4+E4:1 A3+C4+E4:1 A3+C4+E4:0.5 A3+C4+E4:1.5 E3+G#3+B3:1 E3+G#3+B3:1 E3+G#3+B3:0.5 E3+G#3+B3:1.5", 0.7], ["violin", "E5:1.5 F5:0.5 E5:1 C5:1 B4:3 -:1", 0.9], ["bass", "A2 A2 A2 A2 E2 E2 E2 E2", 0.8])],
  ["mariachi", "Mariachi", "Trumpets and violins over strummed guitars, from Mexico.", "1-2", band(150, ["trumpet", "C5 E5 G5:2 F5 E5 D5:2 E5 F5 G5:2 A5 G5 F5:2", 0.8], ["violin", "E5 G5 C6:2 A5 G5 F5:2 G5 A5 B5:2 C6 B5 A5:2", 0.5], ["guitar", rep("C2 C3+E3+G3 C3+E3+G3", 2) + " " + rep("G2 B2+D3+G3 B2+D3+G3", 2), 0.6])],
  ["andes", "Andean panpipes and charango", "Breathy panpipes with a bright little guitar from the Andes mountains.", "1-2", band(110, ["panpipes", "A4 C5 D5 E5:2 G5 E5 D5 C5:2 A4:2", 1], ["ukulele", rep("A3+C4+E4:0.5", 8) + " " + rep("G3+C4+E4:0.5", 4) + " " + rep("A3+C4+E4:0.5", 4), 0.5])],
  ["steelpan", "Steelpan", "A tuned oil drum from Trinidad: bright and ringing.", "1-3", band(120, ["steelpan", "C4:0.5 E4:0.5 G4:0.5 C5 A4:0.5 G4 E4:0.5 G4 C4:2"], ["bassguitar", "C3:1.5 C3:0.5 G2:2 F2:1.5 F2:0.5 C3:2", 0.7])],
  ["reggae", "Reggae", "The guitar chops the off-beats over a heavy bass and a one-drop beat.", "1-3", band(76, ["piano", rep("H:0.5 H:0.5 H:0.5 H:0.5 K+R:0.5 H:0.5 H:0.5 H:0.5", 2), 0.6], ["electric", rep("-:0.5 C4+E4+G4:0.5", 4) + " " + rep("-:0.5 C4+F4+A4:0.5", 4), 0.4], ["bassguitar", "C3:1.5 E3:0.5 G3:1 -:1 F2:1.5 A2:0.5 C3:1 -:1", 1])],
  ["sitar", "Sitar", "A long-necked lute with a shimmering buzz.", "2-1", one("sitar", "C4:2 Db4 E4 F4 G4:2 Ab4 B4 C5:3", 90)],
  ["tabla", "Tabla", "Two hand drums: a ringing high drum and a bending bass drum.", "2-1", one("piano", "Q:0.5 P:0.5 P:0.5 Q:0.5 Q:0.5 P:0.5 P:0.5 Q:0.5 Q:0.5 P:0.5 P:0.5 P:0.5 Q:1 P:1", 100)],
  ["raga", "A raga with drone and tabla", "Sitar melody over a steady drone, with tabla.", "2-1", band(80, ["sitar", "C3+G3:8", 0.5], ["sitar", "- C4 Db4 E4 F4:2 E4 Db4", 1], ["piano", "Q:0.5 P:0.5 P:0.5 Q:0.5 Q:0.5 P:0.5 P:0.5 Q:0.5 Q:0.5 P:0.5 P:0.5 P:0.5 Q:1 P:1", 0.7])],
  ["erhu", "Erhu", "A Chinese two-string fiddle with a voice-like tone.", "2-2", one("erhu", "D4:1.5 E4:0.5 G4 A4:2 G4 E4 D4:3", 80)],
  ["pipa", "Pipa", "A pear-shaped Chinese lute, plucked fast.", "2-2", one("pipa", rep("A4:0.25", 4) + " " + rep("C5:0.25", 4) + " D5 E5 D5:0.5 C5:0.5 A4:2", 100)],
  ["koto", "Koto", "A Japanese 13-string zither.", "2-2", one("koto", "D4 E4 F4 A4 Bb4 A4 F4 E4 D4:2", 110)],
  ["shakuhachi", "Shakuhachi", "A breathy Japanese bamboo flute.", "2-2", one("shakuhachi", "D4:3 F4:1 G4:2 A4:4 G4:2", 70)],
  ["taiko", "Taiko drums", "Huge Japanese drums: powerful booms.", "2-2", one("piano", "I:1 I:0.5 I:0.5 I:2 T:0.5 T:0.5 I:1 I:0.5 I:0.5 I:2", 100)],
  ["gamelan", "Gamelan", "Bronze metallophones in layers, with a big gong to end the cycle.", "2-3", band(120, ["bells", rep("C5:0.5 D5:0.5 E5:0.5 G5:0.5", 4), 0.6], ["celesta", rep("A4 G4", 4), 0.6], ["bells", "C4:4 G3:4", 0.4], ["piano", "- - - - - - - U:2", 1])],
  ["oud", "Oud", "A fretless Middle Eastern lute, warm and round.", "3-1", one("oud", "D4:0.5 Eb4:0.5 F#4 G4 A4:0.5 G4:0.5 F#4 Eb4 D4:2", 100)],
  ["darbuka", "Darbuka", "A goblet drum: deep doum and sharp tek.", "3-1", one("piano", "D:1 E:0.5 E:1 D:0.5 E:1 D:1 E:0.5 E:1 D:0.5 E:1", 110)],
  ["bagpipes", "Bagpipes", "A melody over a never-ending drone.", "3-2", one("bagpipe", "A4 B4 C#5 D5 E5:2 F#5 E5 C#5 A4:2", 110)],
  ["fiddle", "Celtic fiddle and bodhran", "A fast reel on the fiddle with a frame drum.", "3-2", band(110, ["violin", "G4:0.5 B4:0.5 D5:0.5 B4:0.5 G5:0.5 D5:0.5 B4:0.5 D5:0.5 C5:0.5 E5:0.5 A4:0.5 C5:0.5 B4:0.5 G4:0.5 A4:0.5 B4:0.5"], ["piano", rep("D:0.5 E:0.25 E:0.25", 8), 0.7])],
  ["tinwhistle", "Tin whistle", "A small, high, breathy Irish flute.", "3-2", one("tinwhistle", "D5:0.5 E5:0.5 F#5 A5 B5:0.5 A5:0.5 F#5 E5 D5:2", 110)],
  ["accordion", "Accordion polka", "Bouncy oom-pah with squeezebox chords.", "3-2", band(130, ["accordion", "C4+E4+G4:1 G3 C4+E4+G4:1 G3 B3+D4+G4:1 G3 C4+E4+G4:2"], ["tuba", "C3 - G2 - G2 - C3 -", 0.7])],
  ["flamenco", "Flamenco", "Fiery Spanish guitar with clapping, called palmas.", "3-2", band(120, ["guitar", "E4+B4+E5:0.5 F4+C5+F5:0.5 E4+B4+E5:1 -:0.5 E4+B4+E5:0.25 F4+A4+D5:0.25 G4+C5+E5:0.5 F4+A4+D5:0.5 E4+B4+E5:2"], ["piano", "C:1 C:1 C:0.5 C:0.5 C:1 C:1 C:1", 0.7])],
  ["didgeridoo", "Didgeridoo", "A long wooden tube: a deep, buzzing drone that never stops.", "3-3", one("didgeridoo", "C3:8", 60)],
  ["nativeflute", "Native American flute and drum", "A gentle, breathy cedar flute over a steady hand drum.", "3-3", band(70, ["shakuhachi", "A4:2 C5:1 D5:1 C5:2 A4:2 G4:4", 1], ["piano", rep("D", 12), 0.6])]
]);

gallery("history", [
  ["chant", "Medieval: Gregorian chant", "One free-flowing melody, sung in an echoing church.", "1-1", one("choir", "D4 F4 G4 A4:2 A4 G4 A4 C5 A4 G4 F4:2 E4 D4:4", 100)],
  ["meddance", "Medieval: a dance tune", "A pipe tune with drone and tambourine.", "1-1", band(130, ["bagpipe", "D4 E4 F4 E4 D4 C4 D4:2 F4 G4 A4 G4 F4 E4 D4:2", 0.8], ["piano", rep("L - L L", 4), 0.6])],
  ["renaissance", "Renaissance: polyphony", "Several equal voices weaving smoothly.", "1-2", band(90, ["choir", "G4 A4 B4 C5:2 B4 A4 G4:3", 0.6], ["choir", "D4 F4 G4 E4:2 G4 F#4 D4:3", 0.6], ["choir", "B3 C4 D4 C4:2 D4 D4 B3:3", 0.6], ["choir", "G3 F3 G3 A3:2 G3 D3 G3:3", 0.6])],
  ["baroque", "Baroque: harpsichord and strings", "Busy, driving lines over basso continuo.", "1-3", band(110, ["violin", "C5:0.5 D5:0.5 E5:0.5 C5:0.5 G5:1 G4:1 A4:0.5 B4:0.5 C5:0.5 A4:0.5 B4:2"], ["harpsichord", "C3+E4+G4 B2+D4+G4 A2+C4+E4 G2+B3+D4 F2+A3+C4 G2+B3+D4", 0.6], ["cello", "C3 B2 A2 G2 F2 G2", 0.7])],
  ["classical", "Classical: elegant and balanced", "A tuneful melody over a steady Alberti bass.", "2-1", one("piano", "C5+C3:0.5 G3:0.5 E3:0.5 G3:0.5 E5+C3:0.5 G3:0.5 E3:0.5 G3:0.5 G5+B2:0.5 G3:0.5 D3:0.5 G3:0.5 F5+B2:0.5 G3:0.5 D3:0.5 G3:0.5 E5+C3:2", 120)],
  ["romantic", "Romantic: big and emotional", "Swelling strings, warm horns and rich harmony.", "2-2", band(70, ["violin", "E5:2 F5:1 A5:1 G5:3 F5:1 E5:4", 0.9], ["horn", "C4:4 C4:4 C4:4", 0.5], ["cello", "C3:2 A2:2 F2:2 G2:2 C3:4", 0.8], ["harp", "C4 E4 G4 C5 A3 C4 F4 A4 F3 A3 C4 F4 G3 B3 D4 G4", 0.4])],
  ["opera", "Opera: an aria", "A big solo voice with the orchestra.", "2-3", band(70, ["voice", "G4:2 C5:2 E5:3 D5:1 C5:4"], ["violin", "E4+G4:4 F4+A4:4 E4+G4:4", 0.4], ["cello", "C3:4 F2:4 C3:4", 0.5])],
  ["impressionism", "Impressionism: dreamy colors", "Harp and flute on the whole tone scale, floating.", "3-1", band(70, ["harp", "C4:0.5 D4:0.5 E4:0.5 F#4:0.5 G#4:0.5 A#4:0.5 C5:2 C4:0.5 D4:0.5 E4:0.5 F#4:0.5 G#4:0.5 A#4:0.5 C5:2"], ["flute", "E5:3 F#5:1 G#5:4", 0.7])],
  ["modern", "20th century: pounding and clashing", "Harsh chords hammered in an uneven rhythm.", "3-2", one("piano", "E2+Fb3+Ab3+C4+Eb4:0.5 E2+Fb3+Ab3+C4+Eb4:0.5 -:0.5 E2+Fb3+Ab3+C4+Eb4:0.75 E2+Fb3+Ab3+C4+Eb4:0.25 -:0.5 E2+Fb3+Ab3+C4+Eb4:0.5 E2+Fb3+Ab3+C4+Eb4:0.75 E2+Fb3+Ab3+C4+Eb4:0.5", 110)],
  ["minimal", "Minimalism", "A short pattern repeating with tiny changes.", "3-2", one("marimba", rep("E4:0.5 F#4:0.5 B4:0.5 C#5:0.5 D5:0.5 F#4:0.5 E4:0.5 C#5:0.5", 2), 150)],
  ["film", "Film score: a hero's theme", "Bold brass over strings and timpani.", "3-3", band(100, ["trumpet", "G3:0.5 C4:1.5 G4:2 F4:0.333 E4:0.333 D4:0.334 C5:2 G4:2"], ["horn", "E4:2 E4:2 F4:2 E4:2", 0.5], ["violin", rep("C5:0.25 G4:0.25", 16), 0.4], ["timpani", "C3:2 C3:2 F2:2 G2:2", 0.6])],
  ["suspense", "Film score: suspense", "Two low notes, faster and faster.", "3-3", one("cello", "E2:2 F2:2 E2:1 F2:1 E2:0.5 F2:0.5 E2:0.5 F2:0.5 E2:0.25 F2:0.25 E2:0.25 F2:0.25 E2:0.25 F2:0.25 E2:0.25 F2:0.25 E2+Y:2", 90)],
  ["chiptune", "Video game music: chiptune", "Bleepy square waves, like old game consoles.", "3-3", band(140, ["synth", "C5:0.5 E5:0.5 G5:0.5 E5:0.5 F5:0.5 A5:0.5 G5:1 E5:0.5 C5:0.5 D5:0.5 B4:0.5 C5:2"], ["synth", "C3 G3 F3 G3 C3 G3 G2 C3", 0.4])]
]);

gallery("styles", [
  ["gospel", "Gospel", "Hammond organ, a joyful choir and handclaps on 2 and 4.", "1-1", band(100, ["hammond", "C4+E4+G4:2 C4+E4+Bb4:2 F4+A4+C5:2 F4+Ab4+C5:2", 0.6], ["choir", "G4:2 Bb4:2 A4:2 Ab4:2", 0.8], ["piano", rep("K C", 4), 0.7], ["bassguitar", "C3:2 C3:2 F2:2 F2:2", 0.8])],
  ["blues", "Blues", "A shuffle with guitar bending the blue notes, bass and drums.", "1-2", band(96, ["piano", rep("K+O:0.667 H:0.333 S+O:0.667 H:0.333", 4), 0.6], ["bassguitar", rep("C3:0.667 E3:0.333 G3:0.667 A3:0.333 Bb3:0.667 A3:0.333 G3:0.667 E3:0.333", 2), 0.8], ["guitar", "- - - C5:0.5 Eb5:0.5 E5:0.5 G5:0.5 Bb4:1 G4:0.5 Gb4:0.5 F4:0.5 Eb4:0.5 C4:2", 1])],
  ["dixieland", "New Orleans jazz", "Trumpet, clarinet and trombone all improvising together, with banjo and tuba.", "1-3", band(180, ["trumpet", "C5 E5 G5:2 A5 G5 E5:2 F5 D5 B4:2 C5:4", 0.8], ["clarinet", "G5:0.5 E5:0.5 C5 G5:0.5 E5:0.5 C6 B5:0.5 A5:0.5 G5 F5:0.5 E5:0.5 D5 F5 G5 C6:4", 0.4], ["trombone", "C3:2 G3 E3 F3:2 G3:2 C3:4", 0.6], ["tuba", "C3 G2 C3 G2 F2 C3 G2 D3 C3:4", 0.6], ["banjo", rep("- C4+E4+G4", 8), 0.4])],
  ["swing", "Swing big band", "A wall of horns over a swinging rhythm section.", "1-3", band(150, ["piano", rep("K+O:0.667 H:0.333 S+O", 4), 0.6], ["bass", "C3 E3 G3 A3 F3 A3 C4 A3 C3 E3 G3 A3 G3 F3 E3 D3", 0.8], ["saxophone", "E4:0.667 G4:0.333 A4 C5:2 A4:0.667 G4:0.333 E4 G4:2 E4:0.667 G4:0.333 A4 C5 Bb4 A4:3", 0.7], ["trumpet", "- - - G5:0.5 G5:0.5 - - - A5:0.5 A5:0.5 - - - - G5:2", 0.6])],
  ["bebop", "Bebop", "Very fast, twisty saxophone lines.", "1-3", band(220, ["piano", rep("O:0.667 H:0.333", 8), 0.5], ["bass", "C3 D3 E3 G3 A3 G3 F3 E3", 0.7], ["saxophone", "C5:0.5 D5:0.5 Eb5:0.5 E5:0.5 G5:0.5 A5:0.5 Bb5:0.5 A5:0.5 Ab5:0.5 G5:0.5 F5:0.5 E5:0.5 D5:0.5 C#5:0.5 D5:1", 1])],
  ["country", "Country", "Boom-chick guitar and a crying steel guitar.", "2-1", band(110, ["guitar", "G2 G3+B3+D4 D2 G3+B3+D4 C3 C4+E4+G4 G2 C4+E4+G4", 0.6], ["steelguitar", "D5:2 B4 G4:2 E5:2 C5", 0.8], ["piano", rep("K R", 4), 0.6])],
  ["bluegrass", "Bluegrass", "Fast banjo rolls, fiddle and upright bass.", "2-1", band(150, ["banjo", rep("G4:0.5 B4:0.5 D5:0.5 G4:0.5", 4), 0.6], ["violin", "D5 E5 G5:2 E5 D5 B4:2", 0.7], ["bass", "G2 D3 G2 D3 C3 G2 G2 D3", 0.8], ["mandolin", rep("- G4+B4+D5", 4), 0.4])],
  ["rocknroll", "Rock and roll", "Boogie-woogie piano and guitar over a driving backbeat.", "2-2", band(160, ["piano", ROCK2, 0.6], ["piano", "C3:0.5 E3:0.5 G3:0.5 A3:0.5 Bb3:0.5 A3:0.5 G3:0.5 E3:0.5", 0.7], ["electric", "A2+E3:0.5 A2+E3:0.5 A2+F#3:0.5 A2+F#3:0.5 A2+G3:0.5 A2+G3:0.5 A2+F#3:0.5 A2+F#3:0.5", 0.6])],
  ["metal", "Heavy metal", "Loud, distorted power chords and pounding double bass drum.", "2-3", band(140, ["piano", rep("K:0.25 K:0.25 K+S:0.25 K:0.25", 8), 0.6], ["electric", "E2+B2:0.5 E2+B2:0.5 G2+D3:0.5 E2+B2:0.5 A2+E3:1 G2+D3:0.5 Bb2+F3:0.5 A2+E3:4", 0.8])],
  ["punk", "Punk rock", "Fast, loud and simple: three chords and energy.", "2-3", band(190, ["piano", rep("K+H:0.5 S+H:0.5", 8), 0.6], ["electric", rep("E3+B3:0.5", 4) + " " + rep("A3+E4:0.5", 4) + " " + rep("D3+A3:0.5", 4) + " " + rep("A3+E4:0.5", 4), 0.7])],
  ["soul", "Soul and Motown", "Tambourine on every beat, a melodic bass and warm horns.", "3-1", band(116, ["piano", rep("K+L S+L K+L S+L", 2), 0.6], ["bassguitar", "C3:0.5 C3:0.5 E3:0.5 G3:0.5 A3:1 G3:1 F3:0.5 F3:0.5 A3:0.5 C4:0.5 D4:1 C4:1", 0.9], ["saxophone", "- - - E4+G4:1 - - - F4+A4:1", 0.5], ["epiano", "C4+E4+G4:4 F4+A4+C5:4", 0.4])],
  ["funk", "Funk", "Everything locks into the groove: slap-style bass, choppy guitar, horn hits on the one.", "3-1", band(100, ["piano", "K+H:0.25 H:0.25 H:0.25 K+H:0.25 S+H:0.25 H:0.25 K+H:0.25 H:0.25 H:0.25 K+H:0.25 K+H:0.25 H:0.25 S+H:0.25 H:0.25 H:0.25 O:0.25", 0.6], ["bassguitar", "E2:0.5 E2:0.25 -:0.25 E3:0.25 -:0.25 G2:0.5 A2:0.25 A2:0.25 -:0.5 E3:0.25 D3:0.25 B2:0.5", 1], ["electric", "E4+G4+B4:0.25 -:0.25 E4+G4+B4:0.25 -:0.75 E4+G4+B4:0.25 -:0.25 E4+G4+B4:0.25 E4+G4+B4:0.25 -:1.5", 0.4], ["trumpet", "E5+G5:0.25 -:3.75", 0.6])],
  ["hiphop", "Hip-hop", "A boom-bap beat, deep bass and a looping keyboard sample.", "3-2", band(90, ["piano", rep("K:0.75 K:0.25 S:1 -:0.5 K:0.5 K:0.5 S:0.5 H:0.5", 2), 0.9], ["epiano", "A3+C4+E4:2 G3+B3+D4:2 F3+A3+C4:2 G3+B3+D4:2", 0.5], ["bassguitar", "A2:1.5 A2:0.5 G2:2 F2:1.5 F2:0.5 G2:2", 0.9])],
  ["pop", "Pop", "A bright, catchy hook over four chords.", "3-3", band(110, ["piano", ROCK4, 0.6], ["synth", "C4+E4+G4:4 B3+D4+G4:4 A3+C4+E4:4 A3+C4+F4:4", 0.3], ["voice", "E5 E5 D5 C5:2 G4:2 E5 E5 D5 C5:2 A4:2 C5 C5 D5 E5:2 C5:2 D5:4", 0.9], ["bassguitar", rep("C3:0.5", 8) + " " + rep("G2:0.5", 8) + " " + rep("A2:0.5", 8) + " " + rep("F2:0.5", 8), 0.8])],
  ["edm", "Electronic dance music", "Four on the floor: a kick on every beat, off-beat hi-hats and a synth hook.", "3-3", band(126, ["piano", rep("K:0.5 O:0.5", 8), 0.8], ["synth", "C3:0.5 C3:0.5 C4:0.5 C3:0.5 Eb3:0.5 Eb3:0.5 Eb4:0.5 Eb3:0.5 F3:0.5 F3:0.5 F4:0.5 F3:0.5 G3:0.5 G3:0.5 G4:0.5 Bb3:0.5", 0.5], ["synth", "G5:0.5 -:0.5 G5:0.5 Eb5:0.5 -:0.5 C5:1 -:0.5 G5:0.5 -:0.5 Bb5:0.5 G5:0.5 -:0.5 F5:1 -:0.5", 0.4])],
  ["disco", "Disco", "Four on the floor, open hi-hats, an octave bass and strings.", "3-3", band(120, ["piano", rep("K+H:0.5 O:0.5 K+S:0.5 O:0.5", 4), 0.7], ["bassguitar", rep("C3:0.5 C4:0.5", 4) + " " + rep("F2:0.5 F3:0.5", 4), 0.8], ["violin", "G5:2 E5:2 A5:2 F5:2", 0.5])],
  ["reggaeton", "Reggaeton", "The dembow beat: boom, ch-boom-chick, from Puerto Rico.", "3-3", band(95, ["piano", rep("K:0.75 S:0.25 -:0.5 S:0.5", 4), 0.9], ["synth", "A2:2 F2:2 C3:2 G2:2", 0.5], ["epiano", "- A3+C4+E4:0.75 -:0.25 - - F3+A3+C4:0.75 -:0.25 - - C4+E4+G4:0.75 -:0.25 - - B3+D4+G4:0.75 -:0.25", 0.4])],
  ["kpop", "K-pop", "Bright synths, a dance beat and a big catchy chorus.", "3-3", band(124, ["piano", rep("K+H:0.5 H:0.5 S+C:0.5 H:0.5", 4), 0.7], ["synth", rep("A4+C5+E5:0.5 -:0.5", 4) + " " + rep("G4+B4+D5:0.5 -:0.5", 4), 0.4], ["voice", "E5 E5:0.5 D5:0.5 C5 A4 G4:0.5 A4:0.5 C5 D5 E5", 0.9], ["bassguitar", rep("A2:0.5", 8) + " " + rep("G2:0.5", 8), 0.8])]
]);

gallery("ear", [
  ["high", "High", "A high note: fast vibrations.", "1-1", one("piano", "C6:3")],
  ["low", "Low", "A low note: slow vibrations.", "1-1", one("piano", "C2:3")],
  ["same", "The same note twice", "Two notes exactly the same.", "1-2", one("piano", "E4:1.5 E4:2", 80)],
  ["different", "Two different notes", "A half step apart: listen closely.", "1-2", one("piano", "E4:1.5 F4:2", 80)],
  ["up", "Going up", "Each note higher than the last.", "1-3", one("flute", "C5 D5 E5 F5 G5", 120)],
  ["down", "Going down", "Each note lower than the last.", "1-3", one("flute", "G5 F5 E5 D5 C5", 120)],
  ["second", "A second: a step", "Two neighbor notes.", "2-1", intervalClip(60, 2, "piano")],
  ["third", "A third: a skip", "Skip one note.", "2-1", intervalClip(60, 4, "piano")],
  ["fifth", "A fifth", "Hollow and strong.", "2-2", intervalClip(60, 7, "piano")],
  ["octave", "An octave", "The same note, higher.", "2-2", intervalClip(60, 12, "piano")],
  ["majorchord", "Major chord", "Bright.", "2-3", chordClip(60, "major", "piano", true)],
  ["minorchord", "Minor chord", "Darker.", "2-3", chordClip(60, "minor", "piano", true)],
  ["majorscale", "Major scale", "Bright from start to finish.", "3-1", scaleClip(60, "major", "piano")],
  ["minorscale", "Minor scale", "Darker, from the third note.", "3-1", scaleClip(60, "minor", "piano")],
  ["three", "Three beats in a bar", "ONE two three.", "3-2", one("piano", "A W W A W W A W W", 120)],
  ["four", "Four beats in a bar", "ONE two three four.", "3-2", one("piano", "A W W W A W W W", 120)],
  ["fast", "Fast", "Allegro.", "3-2", one("piano", "K+W W S+W W K+W W S+W W", 160)],
  ["slow", "Slow", "Adagio.", "3-2", one("piano", "K+W W S+W W", 60)]
]);
