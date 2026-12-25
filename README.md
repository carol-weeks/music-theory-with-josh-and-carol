# Music Theory With Josh & Carol

Learn music theory, every kind of music, and every kind of instrument, with Josh and Carol.
Made for blind and sighted learners: everything works with a screen reader and the keyboard,
and the app can speak for itself.

Version 1.0.0. For Linux (GTK 3), Android, Windows, and any web browser (iPhone too):
https://sona-groop.github.io/music-theory-with-josh-and-carol/

## What is inside

- **13 courses**, each with 3 stages. Every stage has 3 lessons and a stage quiz, and every
  course ends with a final test. 117 lessons in all.
  1. Music Basics: sound, pitch, the piano keyboard, the staff and clefs, sharps and flats, braille music
  2. Rhythm and Meter: beat, tempo, note values, rests, dots and ties, triplets, time signatures, syncopation and swing
  3. Scales and Keys: major and minor scales, solfege, key signatures, the circle of fifths, pentatonic, blues and the modes
  4. Intervals: numbers and qualities, consonance and dissonance, inversions, hearing intervals
  5. Chords and Harmony: triads, inversions, seventh chords, chord symbols, Roman numerals, progressions, cadences
  6. Melody, Form and Songwriting: motifs, phrases, call and response, song forms, texture, counterpoint, writing a song
  7. Expression and Notation: dynamics, articulation, Italian tempo and mood words, repeat signs, reading a score
  8. Instruments of the Orchestra: strings, woodwinds, brass and percussion
  9. Keyboards, Guitars, Voices and Bands: piano, organ, synthesizers, guitars, drum kit, folk strings, voice types, ensembles
  10. World Music and Instruments: Africa, Latin America, the Caribbean, India, East Asia, Indonesia, the Middle East, Europe, Indigenous music
  11. Music History: Medieval, Renaissance, Baroque, Classical, Romantic, Impressionism, the 20th century, film and game music
  12. Popular Styles: spirituals, gospel, blues, jazz, country, bluegrass, rock, metal, punk, R and B, soul, funk, hip-hop, pop, EDM, Latin pop, K-pop
  13. Ear Training: high and low, melody direction, intervals, chords, scales, meter, tempo and instruments, all by listening
- **Quizzes**: a quiz after every lesson, a stage quiz and a final test. 324 written questions,
  plus listening questions made fresh every time. Each answer tells you why. Stars and streaks.
- **243 Listen examples** in the lessons: notes, scales, chords, rhythms and instruments.
- **A Sound Gallery in every course**: 221 named sounds, so each instrument and each kind of
  music can be told apart clearly. Each sound says what to listen for. Music styles are played
  by a whole band at once: a jazz combo, a New Orleans band, a rock band, a salsa band, a
  marching band, gospel, reggae, funk, hip-hop, EDM and more. Play all, with names, says each
  name and then plays it. A Name That Sound quiz in every course, gallery questions in the
  stage quizzes and final tests, and the gallery sounds show up as Listen buttons in the lessons.
- **Matching Game**: match music words to their meanings for each course, or match sounds
  (intervals, chords, scales, instruments, and the Sound Gallery of each course) to their names.
- **Study Guide** tab: notes for every lesson, ready right after you finish it: words to know,
  Josh's tips and Carol's fun facts, and the answers to remember. Add your own notes too.
- **Music Lab**: play notes, scales, chords and intervals on 51 instruments, or play the piano
  with your computer keys.
- **My Progress**: points, badges (29 to earn) and how far you are in each course.
- **Sign In and Save Progress**: make a learner (a password is optional). Everything saves by
  itself after every quiz, match and note. Guests can try it without saving.

## Sounds

Every sound is made by the app's own synthesizer: 24-bit, 48,000 Hz, stereo. No recordings are
needed, so the app is small and works without the internet. The instruments sound *like* the
real ones, close enough to learn how they differ; real instruments have even more color.

## Keys

- Tab and the arrow keys move; Enter or Space chooses; Escape goes back.
- F1 help, F2 voice on or off, F3 sound effects on or off, F5 repeat the last message.
- Control+1 to 7 open the tabs (Linux and Windows): Courses, Matching Game, Study Guide,
  Music Lab, My Progress, Sign In, Settings.
- Music Lab piano: A S D F G H J K are the white keys from C to C, W E T Y U the black keys,
  Z and X change the octave.

## Install

- **Linux**: `curl -fsSL https://raw.githubusercontent.com/sona-groop/music-theory-with-josh-and-carol/main/scripts/build-linux.sh | bash`
  or, with Nix, `nix-build` in this folder.
- **Android**: install `MusicTheoryJC.apk` from the release page.
- **Windows**: run `MusicTheoryJC-Setup.exe` from the release page, or unzip `MusicTheoryJC-Windows.zip`.
- **Web and iPhone**: open https://sona-groop.github.io/music-theory-with-josh-and-carol/ (on iPhone, Share, then Add to Home Screen).

Progress is saved on your own device only: on Linux in
`~/.config/music-theory-with-josh-and-carol/learners.json`, elsewhere in the app's own storage.

## Building

- Linux: `nix-build`
- Android: `cd mobile/android && nix-shell sdk.nix --run ./build.sh`
- Windows (on Linux): `nix-shell -p curl unzip zip nsis librsvg imagemagick python3 --run windows/build.sh`
- Tests: `node tests/test_theory.js` (all content, quizzes, sounds, matching, study guide, saving)
  and `electron tests/web_smoke.js` on a hidden display. The Linux app has a self test:
  `MUSIC_THEORY_SILENT=1 MUSIC_THEORY_SELFTEST=1 music-theory-with-josh-and-carol` on a hidden display.

## License

Music Theory With Josh & Carol
Copyright (C) 2026 Carol and Josh (jhdrummer3)

This program is free software: you can redistribute it and/or modify it under the terms of the
GNU Affero General Public License as published by the Free Software Foundation, either version 3
of the License, or (at your option) any later version. See [LICENSE](LICENSE).
