// SPDX-License-Identifier: AGPL-3.0-or-later
// Music Theory With Josh & Carol: courses 1 to 3 (Music Basics, Rhythm and Meter, Scales and Keys).
// Copyright (C) 2026 Carol and Josh (jhdrummer3).
"use strict";

course("basics", "Music Basics", "Start here. What sound is, how notes get their names, the piano keyboard, reading music, sharps and flats, and braille music.", [
  stage("Sound and Pitch", [
    lesson("What is sound?",
      "Every sound you hear is a vibration. When a guitar string is plucked, it shakes back and forth very fast. It pushes the air, and the air carries those tiny pushes to your ears as sound waves.\n\n" +
      "Music is sound that is organized. Composers and players choose which sounds happen, when they happen, and how loud they are. Music has a few building blocks: pitch (how high or low), rhythm (when sounds happen and how long they last), dynamics (how loud or soft), and timbre, said TAM-ber (the color of a sound, like a flute compared to a trumpet).\n\n" +
      "A sound with a steady vibration has a clear pitch, like a sung note. A sound with messy, uneven vibrations, like a hand clap, has no clear pitch. Both kinds are used in music.",
      "Put your hand on your throat and hum. The buzz you feel is your vocal folds vibrating, around 100 to 250 times every second.",
      [["Sound wave", "vibrations traveling through the air to your ears"], ["Timbre", "the tone color of a sound, what makes a flute sound different from a trumpet"], ["Pitch", "how high or low a sound is"]],
      [["What makes every sound?", "A vibration", ["Light", "Electricity", "Silence"], "Sound is made by something vibrating, and the air carries the vibration to your ears."],
       ["Which word means the color of a sound?", "Timbre", ["Tempo", "Rhythm", "Dynamics"], "Timbre is why a flute and a violin sound different even on the same note."],
       ["Which sound has no clear pitch?", "A hand clap", ["A sung note", "A flute note", "A piano key"], "A clap is noise without a steady vibration, so it has no clear pitch."]],
      [["Same note, three timbres: piano, flute, trumpet", "piano", "C4:2"], ["Now the flute", "flute", "C4:2"], ["Now the trumpet", "trumpet", "C4:2"]]),
    lesson("Pitch and the musical alphabet",
      "Fast vibrations make high pitches, and slow vibrations make low pitches. The speed is called frequency and is measured in hertz, which means vibrations per second. The A that orchestras tune to vibrates 440 times a second.\n\n" +
      "Notes are named with just seven letters: A, B, C, D, E, F and G. After G, the letters start again at A. That is the musical alphabet.\n\n" +
      "Going up the alphabet, C D E F G A B C, each note sounds higher. Going backward sounds lower. The eighth note brings you back to the same letter name, but higher.",
      "Sing the first notes of a scale, do re mi fa so la ti do. You just sang C D E F G A B C if you started on C!",
      [["Frequency", "how many times per second something vibrates, measured in hertz"], ["Musical alphabet", "the seven note names A B C D E F G, which repeat"], ["A 440", "the A that vibrates 440 times a second, used to tune orchestras"]],
      [["How many letters are in the musical alphabet?", "Seven", ["Eight", "Twelve", "Twenty six"], "A, B, C, D, E, F, G. Then it starts again."],
       ["Which letter comes after G in music?", "A", ["H", "C", "B"], "The musical alphabet goes back to A after G."],
       ["Faster vibrations make a pitch that is...", "Higher", ["Lower", "Louder", "Longer"], "More vibrations each second means a higher pitch."]],
      [["The musical alphabet going up, C to C", "piano", "C4 D4 E4 F4 G4 A4 B4 C5:2", 120], ["The same notes going down", "piano", "C5 B4 A4 G4 F4 E4 D4 C4:2", 120], ["A 440, the tuning note", "violin", "A4:4"]], "highlow"),
    lesson("Octaves and the piano keyboard",
      "An octave is the distance from one note to the next note with the same name, like C up to the next C. The higher C vibrates exactly twice as fast. That is why the two sound so alike that we give them the same name.\n\n" +
      "A piano has 88 keys: 52 white keys and 36 black keys. The black keys come in groups of two and three. The white key just left of each group of two black keys is C. The C nearest the middle of the piano is called middle C, or C4.\n\n" +
      "Notes are often named with a number for the octave: C4 is middle C, C5 is one octave higher, and C3 is one octave lower. A blind pianist finds C by feeling for the group of two black keys.",
      "The lowest note on a piano is A0 at about 27 times a second. The highest is C8, over 4,000 times a second!",
      [["Octave", "the distance from one note to the next note with the same name; the higher one vibrates twice as fast"], ["Middle C", "the C nearest the middle of the piano, also called C4"], ["Black keys", "the raised piano keys, in groups of two and three"]],
      [["How many keys does a standard piano have?", "88", ["76", "100", "64"], "A full piano has 88 keys: 52 white and 36 black."],
       ["The white key just left of the group of two black keys is...", "C", ["F", "A", "E"], "C sits just left of each pair of black keys. F sits just left of each group of three."],
       ["A note one octave higher vibrates...", "Twice as fast", ["Half as fast", "Three times as fast", "At the same speed"], "Doubling the speed of the vibration gives the same note an octave higher."]],
      [["Middle C, then C one octave higher", "piano", "C4:2 C5:2"], ["C in five octaves, low to high", "piano", "C2 C3 C4 C5 C6:2", 100], ["Both Cs together: they blend", "piano", "C4+C5:4"]])
  ]),
  stage("Reading Music", [
    lesson("The staff and clefs",
      "Printed music is written on a staff: five lines with four spaces between them. A note on a higher line or space is a higher pitch.\n\n" +
      "A clef at the start of the staff tells you which notes the lines mean. The treble clef, also called the G clef, curls around the second line from the bottom, which is G above middle C. It is used for higher sounds like the flute, violin, and the right hand on piano. The bass clef, or F clef, has two dots around the fourth line, which is F below middle C. It is used for low sounds like the tuba, cello, and the left hand on piano.\n\n" +
      "In the treble clef, the lines from bottom to top are E G B D F (Every Good Boy Does Fine), and the spaces spell F A C E. In the bass clef, the lines are G B D F A (Good Boys Do Fine Always), and the spaces are A C E G (All Cows Eat Grass).",
      "Piano music uses both clefs at once, joined by a brace. That pair is called the grand staff.",
      [["Staff", "the five lines and four spaces that music is written on"], ["Treble clef", "the G clef, for higher notes; it curls around the G line"], ["Bass clef", "the F clef, for lower notes; its two dots surround the F line"], ["Grand staff", "a treble staff and a bass staff joined together, used for piano"]],
      [["How many lines does a staff have?", "Five", ["Four", "Six", "Eight"], "A staff has five lines and four spaces."],
       ["The spaces of the treble clef spell...", "F A C E", ["E G B D F", "A C E G", "G B D F A"], "From bottom to top, the treble clef spaces are F, A, C, E."],
       ["Which clef is used for low instruments like the tuba?", "Bass clef", ["Treble clef", "Grand clef", "High clef"], "The bass clef, also called the F clef, is for low sounds."]],
      [["The treble clef lines: E G B D F", "piano", "E4 G4 B4 D5 F5:2", 110], ["The treble clef spaces: F A C E", "piano", "F4 A4 C5 E5:2", 110], ["The bass clef lines: G B D F A", "cello", "G2 B2 D3 F3 A3:2", 110]]),
    lesson("Ledger lines and middle C",
      "Some notes are too high or too low to fit on the staff. Short extra lines called ledger lines are drawn above or below the staff to hold them.\n\n" +
      "Middle C sits on one ledger line just below the treble staff, and also on one ledger line just above the bass staff. It is the note that connects the two clefs of the grand staff.\n\n" +
      "Each step from a line to the next space, or a space to the next line, is the next letter of the musical alphabet. So once you know one note, you can count up or down to find any other.",
      "When counting steps on the staff, every line and every space counts. Line, space, line, space: C, D, E, F.",
      [["Ledger line", "a short extra line above or below the staff for notes outside it"], ["Step", "moving from a line to the next space, or space to the next line: the next letter"], ["Note head", "the round part of a written note, placed on a line or space"]],
      [["Where is middle C written in the treble clef?", "On one ledger line below the staff", ["On the top line", "In the third space", "On the middle line"], "Middle C sits on its own small line below the treble staff."],
       ["What are ledger lines for?", "Notes above or below the staff", ["Marking the end of a song", "Showing loud music", "Telling the tempo"], "Ledger lines extend the staff for very high or low notes."],
       ["Moving from a line to the very next space up goes to...", "The next letter up", ["The same letter", "An octave higher", "Two letters up"], "Each line or space is one letter of the musical alphabet."]],
      [["Middle C, then up by steps to G", "piano", "C4 D4 E4 F4 G4:2", 110], ["High notes on ledger lines above the treble staff", "flute", "A5 B5 C6:2", 110]]),
    lesson("Sharps, flats and naturals",
      "Between most white keys on the piano there is a black key. Those notes are named with accidentals. A sharp sign raises a note by one half step: C sharp is the black key just above C. A flat sign lowers a note by one half step: B flat is the black key just below B.\n\n" +
      "A natural sign cancels a sharp or flat and brings back the plain note.\n\n" +
      "In written music, the sharp looks like a tic-tac-toe grid, the flat looks like a small letter b, and the natural looks like a box with two stems. An accidental lasts for the rest of that measure, unless it is cancelled.",
      "Sharp and flat also describe out-of-tune singing: a little too high is sharp, a little too low is flat.",
      [["Sharp", "a sign that raises a note by one half step"], ["Flat", "a sign that lowers a note by one half step"], ["Natural", "a sign that cancels a sharp or flat"], ["Accidental", "a sharp, flat or natural written before a note"]],
      [["What does a sharp do?", "Raises a note a half step", ["Lowers a note a half step", "Makes a note louder", "Makes a note shorter"], "A sharp raises the pitch by one half step."],
       ["Which sign cancels a sharp or flat?", "Natural", ["Double flat", "Clef", "Rest"], "A natural sign brings the note back to normal."],
       ["How long does an accidental last?", "Until the end of the measure", ["For one note only", "For the whole song", "Until the next line"], "An accidental lasts until the bar line, unless it is cancelled."]],
      [["C, then C sharp, then back to C natural", "piano", "C4:1.5 C#4:1.5 C4:2", 90], ["B, then B flat", "piano", "B4:1.5 Bb4:2", 90]])
  ]),
  stage("Steps and Other Ways to Read", [
    lesson("Half steps and whole steps",
      "A half step, also called a semitone, is the smallest distance in most Western music. It is from one key on the piano to the very next key, black or white. C to C sharp is a half step. E to F is also a half step, because there is no black key between them.\n\n" +
      "A whole step, or whole tone, is two half steps. C to D is a whole step, with C sharp in between.\n\n" +
      "There are two places where white keys touch with no black key between: E to F, and B to C. Those are the natural half steps. Knowing them is the key to building scales.",
      "There are 12 different half steps in an octave. Count every key, black and white, from C up to B: 12!",
      [["Half step", "the distance from one key to the very next key; also called a semitone"], ["Whole step", "two half steps; also called a whole tone"], ["Natural half steps", "E to F and B to C, the white keys with no black key between"]],
      [["E to F is a...", "Half step", ["Whole step", "Octave", "Third"], "There is no black key between E and F, so it is a half step."],
       ["How many half steps make a whole step?", "Two", ["One", "Three", "Four"], "A whole step is two half steps, like C to D."],
       ["How many half steps are in an octave?", "12", ["8", "7", "10"], "There are 12 different notes, so 12 half steps, in one octave."]],
      [["A half step: E to F", "piano", "E4:1.5 F4:2", 90], ["A whole step: C to D", "piano", "C4:1.5 D4:2", 90], ["All 12 half steps, C up to C", "piano", "C4 C#4 D4 Eb4 E4 F4 F#4 G4 Ab4 A4 Bb4 B4 C5:2", 160]], "samediff"),
    lesson("Enharmonic notes",
      "Every black key has two names. The black key between C and D can be called C sharp or D flat. Notes that sound the same but are written differently are called enharmonic.\n\n" +
      "Even some white keys have other names: E sharp is the same key as F, and C flat is the same as B.\n\n" +
      "Which name do musicians use? It depends on the key and the scale. In a scale, each letter is used once, so the name that fits that pattern is chosen.",
      "F sharp and G flat are the same piano key, but on a violin a great player may tune them a tiny bit differently, to fit the music.",
      [["Enharmonic", "two names for the same sound, like C sharp and D flat"], ["Double sharp", "raises a note by two half steps"], ["Double flat", "lowers a note by two half steps"]],
      [["C sharp and D flat are...", "Enharmonic, the same sound", ["An octave apart", "A whole step apart", "Two different keys"], "They are two names for the same key."],
       ["What is another name for E sharp?", "F", ["E flat", "D sharp", "G flat"], "E sharp is one half step above E, which is F."],
       ["What is another name for B flat?", "A sharp", ["B sharp", "C flat", "A flat"], "The black key between A and B is A sharp or B flat."]],
      [["C sharp, then D flat: the very same sound", "piano", "C#4:2 Db4:2", 90]]),
    lesson("Braille music and other ways to read",
      "Music can be read in many ways. Louis Braille, who invented braille, was a musician too. He also created braille music code, published in 1829, and it is still used all over the world.\n\n" +
      "In braille music, each note is one braille cell. The dots tell both the note name and its rhythm. Dots 1, 4 and 5 with others show the letter, and dots 3 and 6 show if it is a whole, half, quarter or eighth note. Octave signs show which octave. Braille music is written in a line, one hand or part at a time.\n\n" +
      "Many musicians also learn by ear, by listening and copying. Others use lead sheets with chord names, tablature for guitar, or music notation software with a screen reader. All of these are real ways to read and learn music.",
      "Many famous musicians are blind, like Stevie Wonder, Ray Charles, Andrea Bocelli, and the jazz pianist Art Tatum.",
      [["Braille music", "a code invented by Louis Braille for reading and writing music by touch"], ["Learning by ear", "learning music by listening and copying, without notation"], ["Tablature", "guitar notation that shows which string and fret to play"]],
      [["Who invented braille music code?", "Louis Braille", ["Ludwig van Beethoven", "Helen Keller", "Johann Sebastian Bach"], "Louis Braille, a musician and the inventor of braille, created braille music."],
       ["In braille music, what does one cell usually show?", "A note's name and its rhythm", ["A whole measure", "Only the loudness", "The name of the song"], "One cell shows the letter name and whether it is a whole, half, quarter or eighth note."],
       ["Which is a real way to learn music?", "All of these", ["Learning by ear", "Braille music", "Tablature"], "Every one of these is used by skilled musicians."]],
      [])
  ])
]);

course("rhythm", "Rhythm and Meter", "Beat, tempo, note lengths, rests, dotted notes, time signatures, syncopation and swing.", [
  stage("Beat and Note Values", [
    lesson("The steady beat and tempo",
      "The beat is the steady pulse you tap your foot to. It keeps going like a heartbeat or a clock ticking.\n\n" +
      "Tempo is how fast the beat goes. It is measured in beats per minute, or BPM. A slow song might be 60 BPM, one beat each second. A fast dance song might be 128 BPM or more.\n\n" +
      "A metronome is a tool that clicks a steady beat at any tempo. Musicians practice with one to keep steady time.",
      "Your resting heart beats about 60 to 100 times a minute, so your heart is a slow-to-medium metronome!",
      [["Beat", "the steady pulse of music"], ["Tempo", "how fast the beat is"], ["BPM", "beats per minute, a number for tempo"], ["Metronome", "a tool that clicks a steady beat"]],
      [["What does BPM stand for?", "Beats per minute", ["Bars per measure", "Bass plus melody", "Best playing music"], "BPM tells how many beats happen in one minute."],
       ["Which word means how fast the music goes?", "Tempo", ["Timbre", "Pitch", "Dynamics"], "Tempo is the speed of the beat."],
       ["A tool that clicks a steady beat is a...", "Metronome", ["Tuner", "Microphone", "Conductor's score"], "A metronome keeps perfect time for practice."]],
      [["A slow beat, 60 BPM", "piano", "W W W W W W", 60], ["A fast beat, 140 BPM", "piano", "W W W W W W W W W W", 140]], "tempo"),
    lesson("Whole, half and quarter notes",
      "Note values tell how long a note lasts. In most music, the quarter note gets one beat. It looks like a filled-in note head with a stem.\n\n" +
      "A half note lasts two beats. Its note head is open, or hollow, with a stem. A whole note lasts four beats. It is an open note head with no stem.\n\n" +
      "So one whole note lasts as long as two half notes, or four quarter notes. Music works like fractions!",
      "Count out loud while you clap: a whole note is clap, 2, 3, 4. A half note is clap, 2.",
      [["Quarter note", "a filled note with a stem; usually one beat"], ["Half note", "an open note with a stem; two beats"], ["Whole note", "an open note with no stem; four beats"]],
      [["How many beats does a half note get in 4/4 time?", "Two", ["One", "Four", "Three"], "A half note is two beats."],
       ["How many quarter notes equal one whole note?", "Four", ["Two", "Eight", "Three"], "A whole note lasts four beats, the same as four quarter notes."],
       ["Which note has an open head and no stem?", "Whole note", ["Half note", "Quarter note", "Eighth note"], "The whole note is a hollow oval with no stem."]],
      [["Quarter notes: one beat each, with the click", "piano", "C4+W D4+W E4+W F4+W G4:4+W", 90], ["Half notes: two beats each", "piano", "C4:2 E4:2 G4:2 C5:2", 90], ["A whole note: four beats", "piano", "C4:4", 90]]),
    lesson("Eighth and sixteenth notes",
      "Faster notes split the beat. An eighth note lasts half a beat, so two eighth notes fit in one beat. One eighth note has a flag on its stem. Groups of eighth notes are joined by a beam, a thick line across their stems.\n\n" +
      "A sixteenth note lasts a quarter of a beat, so four fit in one beat. It has two flags, or two beams.\n\n" +
      "Counting helps: eighth notes are counted 1 and 2 and 3 and 4 and. Sixteenth notes are counted 1 e and a, 2 e and a.",
      "Drummers practice sixteenth notes on the hi-hat. At 120 BPM, that is 8 hits every second!",
      [["Eighth note", "half a beat; one flag or beam"], ["Sixteenth note", "a quarter of a beat; two flags or beams"], ["Beam", "a thick line that joins the stems of short notes"]],
      [["How many eighth notes fit in one beat?", "Two", ["Four", "One", "Eight"], "In most music, two eighth notes equal one quarter note."],
       ["How many flags does a sixteenth note have?", "Two", ["One", "Three", "None"], "Sixteenth notes have two flags, or two beams."],
       ["How do we count eighth notes?", "1 and 2 and 3 and 4 and", ["1 2 3 4", "1 e and a", "1 la li"], "The and falls halfway between the beats."]],
      [["Quarter notes, then eighth notes, then sixteenths", "piano", "G4 G4 G4 G4 G4:0.5 G4:0.5 G4:0.5 G4:0.5 G4:0.5 G4:0.5 G4:0.5 G4:0.5 G4:0.25 G4:0.25 G4:0.25 G4:0.25 G4:0.25 G4:0.25 G4:0.25 G4:0.25 G4:0.25 G4:0.25 G4:0.25 G4:0.25 G4:0.25 G4:0.25 G4:0.25 G4:0.25 G4:2", 80], ["A drum beat with eighth-note hi-hats", "piano", "K+H:0.5 H:0.5 S+H:0.5 H:0.5 K+H:0.5 K+H:0.5 S+H:0.5 H:0.5 K+H:0.5 H:0.5 S+H:0.5 H:0.5 K+H:0.5 K+H:0.5 S+H:0.5 H:0.5", 100]])
  ]),
  stage("Rests, Dots and Ties", [
    lesson("Rests: the sound of silence",
      "A rest is a symbol for silence. Every note value has a matching rest that lasts just as long.\n\n" +
      "A whole rest is a small block hanging down from a line, and fills a whole measure. A half rest is a block sitting on top of a line, two beats. A quarter rest looks like a squiggly zigzag, one beat. An eighth rest looks like a small 7, half a beat.\n\n" +
      "Rests are just as important as notes. The silence gives music space to breathe and makes rhythms exciting.",
      "Easy memory trick: the whole rest hangs down like a hole, because it is heavy. The half rest sits on top like a hat.",
      [["Rest", "a symbol for silence"], ["Whole rest", "a block hanging from a line; silent for a whole measure"], ["Quarter rest", "a zigzag symbol; one beat of silence"]],
      [["What does a rest tell the player?", "Be silent", ["Play louder", "Play faster", "Hold the note"], "A rest is measured silence."],
       ["How long is a quarter rest in 4/4 time?", "One beat", ["Two beats", "Half a beat", "Four beats"], "A quarter rest lasts as long as a quarter note."],
       ["Which rest hangs down from a line?", "Whole rest", ["Half rest", "Quarter rest", "Eighth rest"], "The whole rest hangs; the half rest sits on top."]],
      [["Notes with rests between: play, rest, play, rest", "piano", "C4 - E4 - G4 - C5:2", 100]]),
    lesson("Dotted notes and ties",
      "A dot after a note makes it longer by half of its own value. A half note is two beats, so a dotted half note is two plus one, three beats. A dotted quarter note is one and a half beats.\n\n" +
      "A tie is a curved line joining two notes of the same pitch. You play the first note and hold it through the second, without playing again. Ties let a note last across a bar line.\n\n" +
      "A tie looks like a slur, but a slur joins different pitches and means play them smoothly.",
      "The dotted quarter plus an eighth note is one of the most common rhythms in songs: long, short, long, short.",
      [["Dot", "adds half of a note's value to it"], ["Dotted half note", "three beats"], ["Tie", "a curve joining two notes of the same pitch; hold them as one"]],
      [["How many beats is a dotted half note?", "Three", ["Two", "Four", "Two and a half"], "Two beats plus half of two, which is one, makes three."],
       ["How many beats is a dotted quarter note?", "One and a half", ["One", "Two", "Three"], "One beat plus half of one."],
       ["What does a tie do?", "Joins two notes of the same pitch into one longer note", ["Makes notes short", "Joins different pitches smoothly", "Repeats a section"], "Play once and hold for both values."]],
      [["Dotted quarter and eighth: long, short", "piano", "C4:1.5 C4:0.5 E4:1.5 E4:0.5 G4:1.5 G4:0.5 C5:2", 90], ["A dotted half note: three beats", "piano", "C4:3 - G4:3 -", 90]]),
    lesson("Triplets",
      "A triplet fits three notes into the time of two. Eighth-note triplets fit three notes into one beat, where two eighth notes would normally go.\n\n" +
      "Triplets are written with a small 3 above or below the group. They are counted 1 trip let, 2 trip let, or tri-pa-let.\n\n" +
      "Triplets give a rolling, galloping feel. They are found in blues shuffles, waltzes, and many movie themes.",
      "Say the word strawberry or pineapple in time with the beat: each one is a triplet!",
      [["Triplet", "three notes played in the time of two"], ["Tuplet", "any group that divides the beat in an unusual way, like triplets"], ["Shuffle", "a bouncy rhythm based on triplets"]],
      [["A triplet fits three notes into the time of...", "Two", ["Three", "Four", "One"], "Three notes are squeezed into the space of two."],
       ["How is a triplet marked in music?", "With a small 3", ["With a dot", "With a tie", "With a fermata"], "A small 3 above or below the group."],
       ["Which word has a triplet rhythm?", "Pineapple", ["Apple", "Banana tree", "Peach"], "Pine-ap-ple has three even syllables."]],
      [["Eighth notes, then triplets", "piano", "E4:0.5 E4:0.5 E4:0.5 E4:0.5 E4:0.333 E4:0.333 E4:0.334 E4:0.333 E4:0.333 E4:0.334 E4:2", 80]])
  ]),
  stage("Meter, Syncopation and Swing", [
    lesson("Measures and time signatures",
      "Music is divided into measures, also called bars, by bar lines. A time signature at the start shows how many beats are in each measure and which note gets the beat.\n\n" +
      "The top number is how many beats are in a bar. The bottom number is the note that gets one beat: 4 means the quarter note. So 4/4 has four quarter-note beats in each bar. It is so common it is called common time. 3/4 has three beats, like a waltz: ONE two three. 2/4 has two beats, like a march: LEFT right.\n\n" +
      "Beat one is usually the strongest, called the downbeat.",
      "If you can say ONE two three, ONE two three while swaying, you are feeling 3/4 time, the waltz.",
      [["Measure", "a group of beats between two bar lines; also called a bar"], ["Time signature", "two numbers that show beats per bar and which note gets the beat"], ["Common time", "another name for 4/4 time"], ["Downbeat", "the first, strongest beat of a measure"]],
      [["In 3/4 time, how many beats are in a measure?", "Three", ["Four", "Two", "Six"], "The top number tells how many beats are in each bar."],
       ["What is another name for 4/4 time?", "Common time", ["Waltz time", "Cut time", "March time"], "4/4 is so common it is called common time, written as a C."],
       ["Which dance is famous for 3/4 time?", "The waltz", ["The march", "Hip-hop", "The polka"], "A waltz goes ONE two three, ONE two three."]],
      [["3/4 time: ONE two three", "piano", "A W W A W W A W W A W W", 120], ["4/4 time: ONE two three four", "piano", "A W W W A W W W A W W W", 120]], "meter"),
    lesson("Compound meter: 6/8",
      "In simple meters like 2/4, 3/4 and 4/4, each beat splits into two. In compound meters, each beat splits into three.\n\n" +
      "6/8 has six eighth notes in each bar, but they are felt in two big beats of three: ONE two three FOUR five six. That makes a lilting, rocking feel, like a jig, a lullaby or a sea shanty. 9/8 has three big beats and 12/8 has four.\n\n" +
      "A blues ballad in 12/8 sounds like four slow beats, each with a triplet inside.",
      "Many Irish jigs are in 6/8. Tap your foot twice per bar and feel the gallop.",
      [["Simple meter", "each beat divides into two"], ["Compound meter", "each beat divides into three"], ["6/8 time", "six eighth notes per bar, felt in two beats of three"]],
      [["In 6/8, how are the six eighth notes usually felt?", "As two big beats of three", ["As six equal strong beats", "As three beats of two", "As one long beat"], "ONE two three FOUR five six."],
       ["In compound meter, each beat divides into...", "Three", ["Two", "Four", "Six"], "That is what makes it compound."],
       ["Which is a compound meter?", "12/8", ["4/4", "2/4", "3/4"], "12/8 has four beats, each divided in three."]],
      [["A 6/8 jig feel", "violin", "D5:0.5 E5:0.5 F#5:0.5 G5:0.5 F#5:0.5 E5:0.5 D5:0.5 A4:0.5 D5:0.5 F#5:1.5", 100], ["6/8 clicks: ONE two three FOUR five six", "piano", "A:0.5 W:0.5 W:0.5 K:0.5 W:0.5 W:0.5 A:0.5 W:0.5 W:0.5 K:0.5 W:0.5 W:0.5", 100]]),
    lesson("Syncopation and swing",
      "Syncopation puts the accent where you do not expect it: on a weak beat, or between the beats. It makes music feel bouncy and makes you want to dance. Ragtime, funk, reggae and Latin music are full of syncopation.\n\n" +
      "Swing is a way of playing eighth notes unevenly: long-short, long-short, like the first and last notes of a triplet. Written as even eighth notes, but played with a skip. Swing is the heartbeat of jazz.\n\n" +
      "A backbeat is a strong accent on beats 2 and 4, usually the snare drum. Almost all rock, pop and R and B uses a backbeat.",
      "Clap on 2 and 4 when you listen to a pop song. That is the backbeat. Clapping on 1 and 3 feels square!",
      [["Syncopation", "accenting off-beats or weak beats"], ["Swing", "playing pairs of eighth notes long-short"], ["Backbeat", "strong accents on beats 2 and 4"]],
      [["What is syncopation?", "Accents on unexpected, weak beats", ["Playing very slowly", "Playing only on beat 1", "A kind of scale"], "Syncopation surprises the ear by stressing off-beats."],
       ["Swung eighth notes are played...", "Long, short", ["Short, long", "Perfectly even", "Very loud"], "Swing makes pairs of eighths uneven: long then short."],
       ["The backbeat falls on beats...", "2 and 4", ["1 and 3", "1 only", "3 only"], "The snare drum usually hits on 2 and 4."]],
      [["Straight eighths", "piano", "C4:0.5 E4:0.5 G4:0.5 E4:0.5 C4:0.5 E4:0.5 G4:1", 110], ["The same notes swung", "piano", "C4:0.667 E4:0.333 G4:0.667 E4:0.333 C4:0.667 E4:0.333 G4:1", 110], ["A syncopated rhythm over a backbeat", "piano", "K+C4:0.75 C4:0.75 S+C4:0.5 K:0.5 E4:1 S+G4:0.5 G4:1", 100]])
  ])
]);

course("scales", "Scales and Keys", "Major and minor scales, scale degrees and solfege, key signatures, the circle of fifths, pentatonic and blues scales, and the modes.", [
  stage("Major Scales", [
    lesson("The major scale pattern",
      "A scale is a set of notes in order, going up or down. The major scale is the most famous one. It sounds bright and happy, like do re mi fa so la ti do.\n\n" +
      "Every major scale follows the same pattern of whole steps (W) and half steps (H): W W H W W W H. Starting on C, that gives C D E F G A B C, all white keys, because the half steps fall on E to F and B to C.\n\n" +
      "Start on any other note and follow the same pattern, and you get a major scale in a new key. The pattern is what makes it major.",
      "Memorize it as two groups: W W H, then W W W H. The two four-note halves are called tetrachords.",
      [["Scale", "notes in order going up or down"], ["Major scale", "the bright scale built from W W H W W W H"], ["Tetrachord", "a group of four notes; a major scale is two of them"]],
      [["What is the pattern of a major scale?", "W W H W W W H", ["W H W W H W W", "H W W W H W W", "W W W H W W H"], "Whole, whole, half, whole, whole, whole, half."],
       ["Which major scale uses only white keys?", "C major", ["G major", "A major", "F major"], "C D E F G A B C needs no sharps or flats."],
       ["How does a major scale usually sound?", "Bright and happy", ["Sad and dark", "Spooky", "Without any pitch"], "The major scale has a bright sound."]],
      [["C major scale, up and down", "piano", "C4 D4 E4 F4 G4 A4 B4 C5 B4 A4 G4 F4 E4 D4 C4:2", 150], ["The same pattern on a flute, starting on G", "flute", "G4 A4 B4 C5 D5 E5 F#5 G5:2", 150]], "scale2"),
    lesson("Scale degrees and solfege",
      "Each note of a scale has a number, called its scale degree. The first note is 1, the next is 2, and so on up to 7, and then 1 again.\n\n" +
      "Each degree also has a name. 1 is the tonic, the home note. 2 is the supertonic. 3 is the mediant. 4 is the subdominant. 5 is the dominant, the second most important note. 6 is the submediant. 7 is the leading tone, because it leads strongly back up to the tonic.\n\n" +
      "Singers use solfege syllables: do re mi fa sol la ti do. In movable do, do is always the tonic, whatever the key.",
      "Sing do re mi fa sol la ti, and stop on ti. Feel how much it wants to go up to do? That pull is why it is called the leading tone.",
      [["Tonic", "scale degree 1, the home note"], ["Dominant", "scale degree 5, the second most important note"], ["Leading tone", "scale degree 7, a half step below the tonic, which pulls up to it"], ["Solfege", "the syllables do re mi fa sol la ti, used for singing"]],
      [["What is scale degree 1 called?", "Tonic", ["Dominant", "Mediant", "Leading tone"], "The tonic is home base."],
       ["What is scale degree 5 called?", "Dominant", ["Subdominant", "Tonic", "Submediant"], "The dominant is the fifth note."],
       ["In solfege, which syllable is scale degree 7?", "Ti", ["La", "Sol", "Fa"], "Do re mi fa sol la ti: ti is the seventh."]],
      [["Do re mi fa sol la ti... and do", "voice", "C4 D4 E4 F4 G4 A4 B4:3 C5:3", 120], ["Tonic and dominant: 1 and 5", "piano", "C4:2 G4:2 C4:3", 100]]),
    lesson("Building major scales in any key",
      "To build a major scale on any note, use each letter once and follow W W H W W W H.\n\n" +
      "G major: G to A is W, A to B is W, B to C is H, C to D is W, D to E is W, E to F would be a half step, but we need W, so it becomes F sharp. F sharp to G is H. So G major has one sharp: F sharp.\n\n" +
      "F major: F G A, then A to B would be a whole step but we need H, so B becomes B flat. F major has one flat: B flat. D major has two sharps, F sharp and C sharp.",
      "Each new sharp key adds one sharp, and it is always on scale degree 7, the leading tone.",
      [["Key", "the home note and scale that a piece of music is built on"], ["G major", "the major scale with one sharp, F sharp"], ["F major", "the major scale with one flat, B flat"]],
      [["Which note is sharp in G major?", "F sharp", ["C sharp", "G sharp", "B sharp"], "G A B C D E F sharp G."],
       ["Which note is flat in F major?", "B flat", ["E flat", "A flat", "F flat"], "F G A B flat C D E F."],
       ["How many sharps does D major have?", "Two", ["One", "Three", "None"], "D major has F sharp and C sharp."]],
      [["G major scale", "piano", "G3 A3 B3 C4 D4 E4 F#4 G4:2", 150], ["F major scale", "piano", "F3 G3 A3 Bb3 C4 D4 E4 F4:2", 150], ["D major scale on violin", "violin", "D4 E4 F#4 G4 A4 B4 C#5 D5:2", 150]])
  ]),
  stage("Minor Scales", [
    lesson("The natural minor scale",
      "The minor scale sounds darker, sadder or more serious than major. The natural minor pattern is W H W W H W W.\n\n" +
      "A natural minor uses only white keys: A B C D E F G A. Compared to a major scale on the same note, natural minor has a lowered 3rd, 6th and 7th.\n\n" +
      "Many folk songs, rock songs and movie themes use minor keys to sound mysterious or emotional.",
      "Play C major, then play C minor. Only three notes change, but the whole mood changes!",
      [["Minor scale", "a darker-sounding scale; natural minor is W H W W H W W"], ["A minor", "the natural minor scale on A, with no sharps or flats"], ["Lowered third", "the flat third that gives minor its sad sound"]],
      [["What is the pattern of the natural minor scale?", "W H W W H W W", ["W W H W W W H", "H W W H W W W", "W W W H W H W"], "Whole, half, whole, whole, half, whole, whole."],
       ["Which natural minor scale uses only white keys?", "A minor", ["C minor", "E minor", "D minor"], "A B C D E F G A."],
       ["Minor scales usually sound...", "Darker or sadder", ["Brighter than major", "Exactly like major", "Without rhythm"], "The lowered notes give minor its darker mood."]],
      [["A natural minor scale", "piano", "A3 B3 C4 D4 E4 F4 G4 A4:2", 150], ["C major, then C minor", "piano", "C4 D4 E4 F4 G4 A4 B4 C5:2 C4 D4 Eb4 F4 G4 Ab4 Bb4 C5:2", 160]], "scale2"),
    lesson("Harmonic and melodic minor",
      "Natural minor has no leading tone: its 7th note is a whole step below the tonic, so it does not pull home strongly. Two other minor scales fix that.\n\n" +
      "Harmonic minor raises the 7th note by a half step. In A minor, G becomes G sharp. That makes a strong pull home, and an exotic jump between F and G sharp.\n\n" +
      "Melodic minor raises both the 6th and the 7th going up, F sharp and G sharp in A minor, for a smooth melody. Classically, it goes back to natural minor coming down. Jazz musicians use the raised form both ways.",
      "The jump from the 6th to the raised 7th in harmonic minor is what gives many Middle Eastern and flamenco sounding melodies their flavor.",
      [["Harmonic minor", "natural minor with a raised 7th"], ["Melodic minor", "natural minor with a raised 6th and 7th going up"], ["Augmented second", "the wide step between 6 and 7 in harmonic minor"]],
      [["What does harmonic minor change?", "It raises the 7th note", ["It raises the 3rd", "It lowers the 5th", "It adds a sharp 4th"], "The raised 7th creates a leading tone."],
       ["In A harmonic minor, which note is raised?", "G becomes G sharp", ["F becomes F sharp", "C becomes C sharp", "D becomes D sharp"], "The 7th, G, is raised to G sharp."],
       ["Melodic minor going up raises...", "The 6th and 7th", ["Only the 3rd", "The 2nd and 4th", "Nothing"], "Both 6 and 7 are raised for a smooth climb."]],
      [["A harmonic minor", "piano", "A3 B3 C4 D4 E4 F4 G#4 A4:2", 150], ["A melodic minor going up", "piano", "A3 B3 C4 D4 E4 F#4 G#4 A4:2", 150]]),
    lesson("Relative and parallel keys",
      "Every major key has a relative minor that shares the same notes and key signature. Count down three half steps from the major tonic to find it. C major and A minor are relatives: same notes, different home.\n\n" +
      "G major's relative minor is E minor; both have one sharp. F major's relative minor is D minor; both have one flat.\n\n" +
      "Parallel keys share the same tonic but have different notes, like C major and C minor. Composers often switch between parallel keys for a sudden change of mood.",
      "A quick way: the relative minor starts on the 6th note of the major scale. In C major, the 6th note is A.",
      [["Relative minor", "the minor key with the same key signature as a major key"], ["Parallel minor", "the minor key with the same tonic as a major key"], ["Key signature", "the sharps or flats at the start of each line of music"]],
      [["What is the relative minor of C major?", "A minor", ["C minor", "E minor", "G minor"], "A minor has the same notes as C major."],
       ["C major and C minor are...", "Parallel keys", ["Relative keys", "Enharmonic keys", "The same key"], "Same tonic, different scale."],
       ["The relative minor starts on which degree of the major scale?", "The 6th", ["The 2nd", "The 4th", "The 5th"], "In C major, the 6th degree is A."]],
      [["C major, then its relative, A minor", "piano", "C4 D4 E4 F4 G4 A4 B4 C5:2 A3 B3 C4 D4 E4 F4 G4 A4:2", 160]])
  ]),
  stage("Keys, Circles and Colors", [
    lesson("Key signatures and the circle of fifths",
      "A key signature puts the sharps or flats of a key at the start of every line, so they do not need to be written on every note.\n\n" +
      "The circle of fifths arranges all 12 keys like a clock. C major is at the top with no sharps or flats. Going clockwise, each key is a fifth higher and adds one sharp: G (1 sharp), D (2), A (3), E (4), B (5), F sharp (6). Going counterclockwise, each key is a fifth lower and adds one flat: F (1 flat), B flat (2), E flat (3), A flat (4), D flat (5), G flat (6).\n\n" +
      "The order of sharps is F C G D A E B: Father Charles Goes Down And Ends Battle. The order of flats is the reverse: B E A D G C F, Battle Ends And Down Goes Charles' Father.",
      "Keys that are next to each other on the circle share all but one note, so music moves easily between them.",
      [["Circle of fifths", "a circle of all 12 keys, each a fifth apart"], ["Order of sharps", "F C G D A E B"], ["Order of flats", "B E A D G C F"]],
      [["How many sharps does A major have?", "Three", ["Two", "Four", "One"], "G has 1, D has 2, A has 3: F sharp, C sharp, G sharp."],
       ["What is the first sharp in every sharp key signature?", "F sharp", ["C sharp", "B flat", "G sharp"], "The order of sharps starts with F."],
       ["Going clockwise around the circle of fifths, each key...", "Adds one sharp", ["Adds one flat", "Loses all sharps", "Stays the same"], "C, G, D, A, E, B: each adds a sharp."]],
      [["Around the circle of fifths: C G D A E B", "piano", "C4 G4 D4 A4 E4 B4:2", 110]]),
    lesson("Pentatonic and blues scales",
      "Penta means five. A pentatonic scale has five notes. The major pentatonic is the major scale without the 4th and 7th: C D E G A. It has no half steps, so nothing ever clashes. That is why it sounds good no matter which notes you play!\n\n" +
      "Pentatonic scales are found all over the world: in Chinese, Japanese, West African, Scottish and Native American music, and in countless rock and pop songs. Play only the black keys on a piano and you are playing a pentatonic scale.\n\n" +
      "The minor pentatonic is A C D E G. Add one extra note, the flat 5, and you get the blues scale: A C D E flat E G. That extra blue note gives the blues its crying sound.",
      "Try it: play any black keys on a piano, in any order. It always sounds musical.",
      [["Pentatonic scale", "a scale with five notes"], ["Blues scale", "the minor pentatonic plus a flat 5"], ["Blue note", "a bent or flattened note that gives the blues its sound"]],
      [["How many notes are in a pentatonic scale?", "Five", ["Seven", "Six", "Twelve"], "Penta means five."],
       ["Which piano keys make a pentatonic scale by themselves?", "The black keys", ["The white keys", "Only the C keys", "Every key"], "The five black keys form a pentatonic scale."],
       ["The blues scale adds which note to the minor pentatonic?", "The flat 5", ["The major 7", "The 2nd", "The 6th"], "In A, the blues note is E flat."]],
      [["C major pentatonic", "piano", "C4 D4 E4 G4 A4 C5:2", 140], ["A blues scale on guitar", "electric", "A3 C4 D4 Eb4 E4 G4 A4:2", 140], ["A melody on only the black keys", "koto", "F#4 G#4 A#4 C#5 A#4 G#4 F#4:2", 130]], "scale4"),
    lesson("The modes",
      "If you play all the white keys but start on a note other than C, you get a mode. There are seven, with names from ancient Greece.\n\n" +
      "Ionian starts on C and is the major scale. Dorian starts on D and sounds minor but with a brighter 6th, found in folk and funk. Phrygian starts on E and has a dark, Spanish-sounding flat 2nd. Lydian starts on F and has a dreamy raised 4th, loved in film music. Mixolydian starts on G and is major with a flat 7th, heard in rock and Celtic music. Aeolian starts on A and is the natural minor. Locrian starts on B and sounds unstable.\n\n" +
      "Each mode is a different color. The same notes, a new home, a new mood.",
      "A trick for the order: I Don't Particularly Like Modes A Lot. Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, Locrian.",
      [["Mode", "a scale made by starting a scale on a different note"], ["Dorian", "the mode from D to D: minor with a raised 6th"], ["Mixolydian", "the mode from G to G: major with a flat 7th"], ["Lydian", "the mode from F to F: major with a raised 4th"]],
      [["Which mode is the same as the major scale?", "Ionian", ["Aeolian", "Dorian", "Locrian"], "Ionian is the major scale."],
       ["Which mode is the same as natural minor?", "Aeolian", ["Ionian", "Lydian", "Mixolydian"], "Aeolian is A to A on white keys."],
       ["Which mode is major with a flat 7th?", "Mixolydian", ["Lydian", "Phrygian", "Dorian"], "G to G on white keys has F natural, a flat 7th."]],
      [["Dorian, D to D", "flute", "D4 E4 F4 G4 A4 B4 C5 D5:2", 150], ["Phrygian, E to E", "guitar", "E4 F4 G4 A4 B4 C5 D5 E5:2", 150], ["Lydian, F to F", "harp", "F4 G4 A4 B4 C5 D5 E5 F5:2", 150], ["Mixolydian, G to G", "bagpipe", "G4 A4 B4 C5 D5 E5 F5 G5:2", 150]])
  ])
]);
