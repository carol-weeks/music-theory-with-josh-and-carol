// SPDX-License-Identifier: AGPL-3.0-or-later
// Music Theory With Josh & Carol: courses 4 to 7 (Intervals, Chords and Harmony,
// Melody Form and Songwriting, Expression and Notation).
// Copyright (C) 2026 Carol and Josh (jhdrummer3).
"use strict";

course("intervals", "Intervals", "The distance between two notes: numbers, qualities, consonance and dissonance, inversions, and hearing intervals.", [
  stage("Measuring Intervals", [
    lesson("What is an interval?",
      "An interval is the distance between two notes. Intervals are the building blocks of melodies and chords.\n\n" +
      "To find an interval's number, count the letter names from the bottom note to the top note, counting both. C to E is C D E, three letters, so it is a third. C to G is C D E F G, a fifth. C to C is a unison if it is the same note, or an octave if it is eight letters up.\n\n" +
      "A melodic interval plays the two notes one after the other, like in a melody. A harmonic interval plays them together, like in a chord.",
      "Always count the first note as one. Forgetting that is the most common interval mistake!",
      [["Interval", "the distance between two notes"], ["Melodic interval", "two notes played one after the other"], ["Harmonic interval", "two notes played at the same time"]],
      [["What interval number is C up to E?", "A third", ["A second", "A fourth", "A fifth"], "C D E: three letters, so a third."],
       ["What interval number is C up to G?", "A fifth", ["A fourth", "A sixth", "A third"], "C D E F G: five letters."],
       ["Two notes played at the same time make a...", "Harmonic interval", ["Melodic interval", "Scale", "Rest"], "Harmonic means together."]],
      [["Melodic third, C then E", "piano", "C4:1.5 E4:2", 90], ["Harmonic third, C and E together", "piano", "C4+E4:3", 90], ["A fifth, C then G", "piano", "C4:1.5 G4:2", 90]], "highlow"),
    lesson("Perfect intervals",
      "Unisons, fourths, fifths and octaves are called perfect intervals. They sound very pure and open, and they have been used in music for thousands of years.\n\n" +
      "A perfect fourth is 5 half steps, like C to F. A perfect fifth is 7 half steps, like C to G. An octave is 12 half steps.\n\n" +
      "Power chords in rock music are just a root and a perfect fifth. Medieval singers sang whole songs in parallel fourths and fifths.",
      "The perfect fifth is the first two notes of Twinkle Twinkle Little Star: twin-kle, twin-kle. Up a fifth!",
      [["Perfect fourth", "an interval of 5 half steps, like C to F"], ["Perfect fifth", "an interval of 7 half steps, like C to G"], ["Power chord", "a root and a fifth, often played on electric guitar"]],
      [["How many half steps are in a perfect fifth?", "Seven", ["Five", "Four", "Twelve"], "C to G is seven half steps."],
       ["How many half steps are in a perfect fourth?", "Five", ["Seven", "Three", "Six"], "C to F is five half steps."],
       ["Which intervals are called perfect?", "Unison, fourth, fifth and octave", ["Second, third, sixth and seventh", "Only the octave", "Every interval"], "These four are the perfect intervals."]],
      [["A perfect fourth: C to F", "piano", "C4:1.5 F4:2", 90], ["A perfect fifth: the start of Twinkle Twinkle", "xylophone", "C4 C4 G4 G4 A4 A4 G4:2", 110], ["A power chord on electric guitar", "electric", "E3+B3:2 G3+D4:2 A3+E4:3", 100]], "int2"),
    lesson("Major and minor intervals",
      "Seconds, thirds, sixths and sevenths can be major or minor. The minor version is one half step smaller than the major.\n\n" +
      "A minor second is 1 half step, a major second is 2. A minor third is 3 half steps, and a major third is 4. A minor sixth is 8 and a major sixth is 9. A minor seventh is 10 and a major seventh is 11.\n\n" +
      "In a major scale, every interval from the tonic up is major or perfect. The major third gives major chords their bright sound, and the minor third gives minor chords their darker one.",
      "Count half steps on a piano, black and white keys, to check any interval. It always works.",
      [["Major third", "an interval of 4 half steps, like C to E"], ["Minor third", "an interval of 3 half steps, like C to E flat"], ["Minor second", "an interval of 1 half step, the smallest interval"]],
      [["How many half steps are in a major third?", "Four", ["Three", "Five", "Two"], "C to E is four half steps."],
       ["A minor interval is how much smaller than a major one?", "One half step", ["One whole step", "Two whole steps", "An octave"], "Minor is a half step smaller than major."],
       ["C up to A is a...", "Major sixth", ["Minor sixth", "Perfect fifth", "Major seventh"], "C to A is 9 half steps, a major sixth."]],
      [["Major third, then minor third", "piano", "C4+E4:3 - C4+Eb4:3", 90], ["Major second, then minor second", "piano", "C4 D4:2 C4 Db4:2", 90], ["Major sixth: the start of My Bonnie", "voice", "G3:1 E4:2 D4 C4:2", 100]], "int1")
  ]),
  stage("Interval Qualities", [
    lesson("Augmented, diminished and the tritone",
      "An augmented interval is one half step larger than a perfect or major interval. A diminished interval is one half step smaller than a perfect or minor one.\n\n" +
      "The most famous is the tritone: an augmented fourth or diminished fifth, 6 half steps, like C to F sharp. It splits the octave exactly in half. It sounds tense and restless, like it needs to move.\n\n" +
      "In the Middle Ages the tritone was nicknamed the devil in music. Today it is everywhere: in jazz, in sirens, in rock riffs and in movie music.",
      "The tritone is three whole steps. C, D, E, F sharp: tri-tone!",
      [["Augmented", "one half step larger than perfect or major"], ["Diminished", "one half step smaller than perfect or minor"], ["Tritone", "an interval of 6 half steps; augmented fourth or diminished fifth"]],
      [["How many half steps are in a tritone?", "Six", ["Five", "Seven", "Four"], "Three whole steps make six half steps."],
       ["An augmented interval is...", "One half step larger", ["One half step smaller", "The same size", "Always an octave"], "Augmented means stretched by a half step."],
       ["What old nickname did the tritone have?", "The devil in music", ["The angel's chord", "The king's note", "The happy step"], "Medieval theorists called it diabolus in musica."]],
      [["The tritone: C and F sharp", "piano", "C4:1.5 F#4:2 C4+F#4:3", 90], ["A tritone moving to a calm sixth", "organ", "F4+B4:2 E4+C5:3", 80]]),
    lesson("Consonance and dissonance",
      "Consonant intervals sound stable and restful: unisons, octaves, fifths, fourths, thirds and sixths. Dissonant intervals sound tense or clashing: seconds, sevenths and the tritone.\n\n" +
      "Dissonance is not bad! It creates tension, and tension makes music exciting. When a dissonance moves to a consonance, it is called resolution, like a question being answered.\n\n" +
      "What counts as dissonant has changed over history. Thirds were once thought rough. Jazz uses sevenths and ninths as rich, everyday colors.",
      "Hold a dissonant chord on a keyboard, then move one note to make it consonant. Feel the relief? That is resolution.",
      [["Consonance", "intervals or chords that sound stable and restful"], ["Dissonance", "intervals or chords that sound tense or clashing"], ["Resolution", "a dissonance moving to a consonance"]],
      [["Which interval is dissonant?", "Minor second", ["Perfect fifth", "Octave", "Major third"], "Seconds sound clashing."],
       ["When a tense sound moves to a restful one, it is called...", "Resolution", ["Inversion", "Transposition", "Syncopation"], "Dissonance resolves to consonance."],
       ["Which is consonant?", "Major sixth", ["Major seventh", "Tritone", "Minor second"], "Sixths are consonant."]],
      [["Dissonant: a minor second", "piano", "E4+F4:3", 90], ["Consonant: a major third", "piano", "C4+E4:3", 90], ["Tension and resolution", "piano", "G3+B3+D4+F4:2 C4+E4+G4:4", 80]]),
    lesson("Inverting intervals",
      "To invert an interval, move the bottom note up an octave, so it becomes the top note. C up to E, a third, becomes E up to C, a sixth.\n\n" +
      "There is a simple rule: the two numbers always add up to 9. A second becomes a seventh, a third becomes a sixth, a fourth becomes a fifth. And the quality flips: major becomes minor, minor becomes major, augmented becomes diminished. Perfect stays perfect.\n\n" +
      "So a major third, C to E, inverts to a minor sixth, E to C.",
      "Rule of nine: 2 and 7, 3 and 6, 4 and 5, 1 and 8. Always 9!",
      [["Interval inversion", "flipping an interval by moving the bottom note up an octave"], ["Rule of nine", "an interval and its inversion add up to 9"], ["Compound interval", "an interval larger than an octave, like a ninth"]],
      [["A third inverts to a...", "Sixth", ["Fifth", "Seventh", "Fourth"], "3 plus 6 is 9."],
       ["A major interval inverts to a...", "Minor interval", ["Major interval", "Perfect interval", "Augmented interval"], "Major and minor swap."],
       ["A perfect fifth inverts to a...", "Perfect fourth", ["Major fourth", "Minor fourth", "Perfect fifth"], "5 plus 4 is 9, and perfect stays perfect."]],
      [["A major third, then its inversion, a minor sixth", "piano", "C4+E4:3 E4+C5:3", 90]])
  ]),
  stage("Hearing Intervals", [
    lesson("Song helpers for hearing intervals",
      "Musicians learn to recognize intervals by ear, often by linking each one to the start of a well-known tune.\n\n" +
      "Minor second: the shark warning in the movie Jaws, low and creeping. Major second: the start of Happy Birthday, hap-py. Minor third: the start of Greensleeves. Major third: the start of When the Saints Go Marching In, oh when. Perfect fourth: Here Comes the Bride, and Amazing Grace. Perfect fifth: Twinkle Twinkle Little Star. Major sixth: My Bonnie Lies Over the Ocean. Octave: the first two notes of Somewhere Over the Rainbow.\n\n" +
      "Choose songs you already know well. The best helper is one you can hum without thinking.",
      "Ear training works best a little every day. Five minutes daily beats an hour once a week.",
      [["Ear training", "practice at recognizing notes, intervals and chords by listening"], ["Relative pitch", "naming a note by hearing how far it is from another"], ["Perfect pitch", "naming a note with no other note to compare; also called absolute pitch"]],
      [["Twinkle Twinkle Little Star starts with which interval?", "Perfect fifth", ["Major third", "Octave", "Perfect fourth"], "Twin-kle, twin-kle: up a fifth."],
       ["Here Comes the Bride starts with which interval?", "Perfect fourth", ["Perfect fifth", "Major sixth", "Minor second"], "Here comes: up a fourth."],
       ["Naming a note without any other note to compare is...", "Perfect pitch", ["Relative pitch", "Rhythm", "Timbre"], "Perfect pitch is rare; relative pitch can be learned by anyone."]],
      [["Perfect fourth: Here Comes the Bride", "organ", "C4:1 F4:1.5 F4:0.5 F4:2", 80], ["Major third: Oh When the Saints", "trumpet", "C4 E4 F4 G4:4", 120], ["Minor third: Greensleeves", "flute", "A4:1 C5:2 D5:1 E5:1.5 F5:0.5 E5:1", 110]], "intall"),
    lesson("Compound intervals",
      "Intervals larger than an octave are called compound intervals. A ninth is an octave plus a second. A tenth is an octave plus a third. An eleventh is an octave plus a fourth, and a thirteenth is an octave plus a sixth.\n\n" +
      "To find the simple interval inside, subtract 7. A ninth minus 7 is a second. A tenth minus 7 is a third.\n\n" +
      "Compound intervals give chords a wide, rich sound. Jazz chords like ninths and thirteenths are named after them.",
      "Pianists with big hands can reach a tenth. Rachmaninoff could reach a twelfth or more!",
      [["Ninth", "an octave plus a second"], ["Tenth", "an octave plus a third"], ["Simple interval", "an interval of an octave or less"]],
      [["A ninth is an octave plus a...", "Second", ["Third", "Fourth", "Ninth"], "9 minus 7 is 2."],
       ["Which is a compound interval?", "A tenth", ["A sixth", "A fifth", "A third"], "Anything larger than an octave is compound."],
       ["A tenth is an octave plus a...", "Third", ["Second", "Sixth", "Fifth"], "10 minus 7 is 3."]],
      [["A third, then a tenth", "piano", "C4+E4:3 C3+E4:3", 90], ["A ninth", "piano", "C4:1.5 D5:2", 90]]),
    lesson("Unison, octaves and tuning",
      "When two instruments play exactly the same note, they are in unison. If they are slightly out of tune, you hear a wobble called beating. As they get closer to in tune, the wobble slows down and disappears.\n\n" +
      "Musicians tune by listening for those beats. Orchestras tune to the A that vibrates 440 times a second, usually given by the oboe.\n\n" +
      "Modern keyboards use equal temperament: the octave is split into 12 exactly equal half steps, so every key sounds equally in tune. Older tunings made some keys sound purer and others rougher.",
      "In an orchestra the oboe gives the tuning A, because its clear, steady sound is easy to hear.",
      [["Unison", "two or more voices on exactly the same pitch"], ["Beating", "the wobble heard when two notes are slightly out of tune"], ["Equal temperament", "a tuning that splits the octave into 12 equal half steps"]],
      [["Which instrument usually gives the tuning note in an orchestra?", "Oboe", ["Tuba", "Piano", "Snare drum"], "The oboe plays the A for everyone to tune to."],
       ["What is beating?", "A wobble from two slightly out-of-tune notes", ["A drum pattern", "A loud accent", "A scale"], "The wobble slows as the notes come into tune."],
       ["Equal temperament splits the octave into...", "12 equal half steps", ["7 equal steps", "8 equal steps", "24 unequal steps"], "Every half step is the same size."]],
      [["The oboe's tuning A", "oboe", "A4:4"], ["Unison: violin and cello on the same A", "violin", "A3:3"]], "samediff")
  ])
]);

course("chords", "Chords and Harmony", "Triads, chord qualities, inversions, seventh chords, chord symbols, Roman numerals, progressions and cadences.", [
  stage("Triads", [
    lesson("Building triads",
      "A chord is three or more notes played together. The simplest chord is a triad: three notes stacked in thirds.\n\n" +
      "The bottom note is the root, which names the chord. The middle note is the third, a third above the root. The top note is the fifth, a fifth above the root. A C major triad is C, E and G.\n\n" +
      "To build a triad on any note, skip a letter each time: C skip D to E, skip F to G. On white keys, D F A, E G B, F A C and G B D are all triads.",
      "Triads look like a snowman on the staff: three notes stacked on all lines or all spaces.",
      [["Chord", "three or more notes played together"], ["Triad", "a three-note chord stacked in thirds"], ["Root", "the note a chord is built on and named after"]],
      [["How many notes are in a triad?", "Three", ["Two", "Four", "Five"], "Tri means three."],
       ["What are the notes of a C major triad?", "C E G", ["C D E", "C F A", "C E A"], "Root C, third E, fifth G."],
       ["The note a chord is named after is the...", "Root", ["Fifth", "Third", "Bass clef"], "The root is the foundation."]],
      [["C major triad, note by note, then together", "piano", "C4 E4 G4 C4+E4+G4:3", 110], ["Triads on white keys: C, D minor, E minor, F, G", "piano", "C4+E4+G4:2 D4+F4+A4:2 E4+G4+B4:2 F4+A4+C5:2 G4+B4+D5:2", 110]], "chord2"),
    lesson("Major, minor, diminished and augmented",
      "Triads come in four qualities, made from major and minor thirds.\n\n" +
      "Major triad: a major third with a minor third on top. C E G. Bright and happy. Minor triad: a minor third with a major third on top. C E flat G. Darker or sad. Diminished triad: two minor thirds. C E flat G flat. Tense and unstable. Augmented triad: two major thirds. C E G sharp. Dreamy and floating.\n\n" +
      "In a major key, the triads on degrees 1, 4 and 5 are major. Degrees 2, 3 and 6 are minor. Degree 7 is diminished.",
      "Play C major, then lower just the E to E flat. One note changes, and happy turns to sad.",
      [["Major triad", "major third plus minor third; bright"], ["Minor triad", "minor third plus major third; darker"], ["Diminished triad", "two minor thirds; tense"], ["Augmented triad", "two major thirds; dreamy"]],
      [["A diminished triad is made of...", "Two minor thirds", ["Two major thirds", "A major and a minor third", "Two fifths"], "C, E flat, G flat."],
       ["Which triad is C, E, G sharp?", "Augmented", ["Major", "Minor", "Diminished"], "Two major thirds make an augmented triad."],
       ["In a major key, which scale degree has a diminished triad?", "The 7th", ["The 1st", "The 5th", "The 4th"], "In C, B D F is diminished."]],
      [["Major, minor, diminished, augmented on C", "piano", "C4+E4+G4:3 C4+Eb4+G4:3 C4+Eb4+Gb4:3 C4+E4+G#4:3", 100]], "chord4"),
    lesson("Chord inversions",
      "A chord does not always have its root on the bottom. When the root is lowest, the chord is in root position. When the third is lowest, it is in first inversion. When the fifth is lowest, it is in second inversion.\n\n" +
      "C major in root position is C E G. First inversion is E G C. Second inversion is G C E. All are still C major.\n\n" +
      "Inversions help chords connect smoothly, so the notes move only a little from chord to chord. Pianists and guitarists use them all the time.",
      "The lowest note matters most to the sound of an inversion. Bass players choose which inversion you hear!",
      [["Root position", "a chord with its root as the lowest note"], ["First inversion", "a chord with its third as the lowest note"], ["Second inversion", "a chord with its fifth as the lowest note"]],
      [["E G C is C major in...", "First inversion", ["Root position", "Second inversion", "Third inversion"], "The third, E, is on the bottom."],
       ["G C E is C major in...", "Second inversion", ["First inversion", "Root position", "Augmented position"], "The fifth, G, is on the bottom."],
       ["Why use inversions?", "So chords connect smoothly", ["To change the chord to minor", "To make music faster", "To add a fourth note"], "Inversions keep the notes close together."]],
      [["C major: root position, first inversion, second inversion", "piano", "C4+E4+G4:3 E4+G4+C5:3 G4+C5+E5:3", 100]])
  ]),
  stage("Seventh Chords and Chord Symbols", [
    lesson("Seventh chords",
      "Add another third on top of a triad and you get a seventh chord: four notes, root, third, fifth and seventh.\n\n" +
      "The major seventh chord, C E G B, sounds soft and jazzy. The dominant seventh, C E G B flat, is a major triad with a minor seventh. It sounds bluesy and strongly wants to move to the next chord. The minor seventh, C E flat G B flat, is mellow and smooth. The half-diminished seventh, C E flat G flat B flat, sounds wistful, and the fully diminished seventh, C E flat G flat B double flat, sounds spooky.\n\n" +
      "The dominant seventh is built on scale degree 5. G7 in the key of C is G B D F, and it pulls hard back to C.",
      "The blues uses dominant seventh chords on almost every chord. That is part of its sound.",
      [["Seventh chord", "a triad with a seventh added on top"], ["Dominant seventh", "a major triad plus a minor seventh, like G B D F"], ["Major seventh", "a major triad plus a major seventh, like C E G B"]],
      [["How many notes are in a seventh chord?", "Four", ["Three", "Five", "Seven"], "Root, third, fifth and seventh."],
       ["Which seventh chord is a major triad with a minor seventh?", "Dominant seventh", ["Major seventh", "Minor seventh", "Diminished seventh"], "Like G7: G B D F."],
       ["On which scale degree is the dominant seventh chord built?", "5", ["1", "4", "2"], "The dominant is degree 5."]],
      [["Major seventh, dominant seventh, minor seventh", "piano", "C4+E4+G4+B4:3 C4+E4+G4+Bb4:3 C4+Eb4+G4+Bb4:3", 90], ["G7 pulling home to C", "piano", "G3+B3+D4+F4:2 C4+E4+G4:4", 90]], "chord7"),
    lesson("Suspended and added-note chords",
      "A suspended chord replaces the third with a second or a fourth. Csus2 is C D G, and Csus4 is C F G. Without the third, the chord is neither major nor minor. It sounds open and unfinished, and often resolves to the normal chord.\n\n" +
      "Added-note chords add an extra note to a triad without the seventh. Cadd9 is C E G D. C6 is C E G A.\n\n" +
      "Guitarists love sus chords and add9 chords because they ring out beautifully on open strings.",
      "Sus stands for suspended, like hanging in the air waiting to land.",
      [["Suspended chord", "a chord where the third is replaced by a second or fourth"], ["Sus4", "a chord with a fourth instead of a third, like C F G"], ["Add9", "a triad plus the ninth, like C E G D"]],
      [["What does a suspended chord leave out?", "The third", ["The root", "The fifth", "The bass note"], "The third is replaced by a second or fourth."],
       ["What are the notes of Csus4?", "C F G", ["C E G", "C D G", "C E F"], "The fourth, F, replaces the third."],
       ["A sus4 chord often resolves to...", "The normal major or minor chord", ["A rest", "A different key", "A drum fill"], "Csus4 to C is a classic move."]],
      [["Csus4 resolving to C major", "guitar", "C3+F3+G3+C4:2 C3+E3+G3+C4:3", 90], ["Cadd9, bright and open", "guitar", "C3+E3+G3+D4:4", 90]]),
    lesson("Chord symbols and lead sheets",
      "Many musicians read chord symbols written above the melody. A collection of melody plus chord symbols is called a lead sheet.\n\n" +
      "A capital letter alone means a major chord: C. A small m means minor: Cm or C minor. A 7 means dominant seventh: C7. maj7 means major seventh: Cmaj7. dim or a small circle means diminished. aug or a plus means augmented.\n\n" +
      "A slash chord like C/E means play C major with E in the bass, so a first inversion. Guitarists and pianists use symbols to make up their own accompaniment.",
      "A fake book is a book of lead sheets. Jazz players call it that because they fake, or improvise, the parts from the chords!",
      [["Chord symbol", "letters and numbers that name a chord, like Cm7"], ["Lead sheet", "a melody with chord symbols above it"], ["Slash chord", "a chord with a different bass note, like C/E"]],
      [["What does Am mean?", "A minor", ["A major", "A seventh", "A diminished"], "A small m means minor."],
       ["What does C/E mean?", "C major with E in the bass", ["C or E", "C minor", "C and E only"], "The note after the slash is the bass."],
       ["What is a lead sheet?", "A melody with chord symbols", ["A full orchestra score", "A drum chart", "A list of lyrics only"], "Lead sheets show the tune and the chords."]],
      [["C, Am, F, G7: four chord symbols played", "piano", "C3+E4+G4+C5:2 A2+E4+A4+C5:2 F2+F4+A4+C5:2 G2+F4+G4+B4:2 C3+E4+G4+C5:3", 100]])
  ]),
  stage("Harmony in Action", [
    lesson("Roman numeral analysis",
      "Musicians use Roman numerals to name chords by their scale degree, so the same idea works in any key. Capital numerals mean major chords, small ones mean minor, and a small circle means diminished.\n\n" +
      "In any major key the chords are: I, ii, iii, IV, V, vi and vii diminished. In C major that is C, D minor, E minor, F, G, A minor and B diminished. In G major it is G, A minor, B minor, C, D, E minor and F sharp diminished.\n\n" +
      "I is the tonic chord, home. IV is the subdominant. V is the dominant, which pulls back to I.",
      "If you learn a song as I IV V, you can play it in any key, just by changing where I is.",
      [["Roman numerals", "chord names by scale degree, like I IV V"], ["Tonic chord", "the I chord, built on the home note"], ["Dominant chord", "the V chord, which pulls back to I"], ["Subdominant chord", "the IV chord"]],
      [["In C major, which chord is V?", "G major", ["F major", "A minor", "D minor"], "C D E F G: G is the fifth degree."],
       ["A small Roman numeral like ii means the chord is...", "Minor", ["Major", "Augmented", "A seventh"], "Lowercase means minor."],
       ["In any major key, which chords are major?", "I, IV and V", ["ii, iii and vi", "Only I", "vii and ii"], "I, IV and V are the three major triads."]],
      [["I, IV, V, I in C major", "piano", "C4+E4+G4:2 F4+A4+C5:2 G4+B4+D5:2 C4+E4+G4:4", 100], ["The same I, IV, V, I in G major", "piano", "G3+B3+D4:2 C4+E4+G4:2 D4+F#4+A4:2 G3+B3+D4:4", 100]]),
    lesson("Common chord progressions",
      "A chord progression is a series of chords. A few progressions are used in thousands of songs.\n\n" +
      "I IV V I: the backbone of folk, country, gospel and early rock. I V vi IV: in C that is C, G, A minor, F, heard in a huge number of pop songs. ii V I: in C that is D minor 7, G7, C major 7, the most important progression in jazz. The 12-bar blues: four bars of I, two of IV, two of I, then V, IV, I and I.\n\n" +
      "The 50s progression, I vi IV V, gave many doo-wop love songs their sound.",
      "Learn just four chords, C, G, A minor and F, and you can play along with a huge number of songs.",
      [["Chord progression", "a series of chords"], ["12-bar blues", "a 12-measure progression using I, IV and V"], ["ii V I", "the most common progression in jazz"]],
      [["In C major, what is I V vi IV?", "C, G, A minor, F", ["C, F, G, C", "D minor, G, C, A minor", "C, A minor, F, G"], "I is C, V is G, vi is A minor, IV is F."],
       ["How many bars long is the standard blues?", "12", ["8", "16", "32"], "That is why it is called the 12-bar blues."],
       ["Which progression is the most important in jazz?", "ii V I", ["I IV V", "I V vi IV", "vi IV I V"], "ii V I is everywhere in jazz."]],
      [["I V vi IV: C, G, A minor, F", "piano", "C3+E4+G4+C5:2 G2+D4+G4+B4:2 A2+E4+A4+C5:2 F2+F4+A4+C5:2", 100], ["ii V I in jazz", "piano", "D3+F4+A4+C5:2 G2+F4+B4+D5:2 C3+E4+G4+B4:4", 90], ["12-bar blues bass line, first four bars", "bassguitar", "C3 E3 G3 A3 Bb3 A3 G3 E3 C3 E3 G3 A3 Bb3 A3 G3 E3", 120]]),
    lesson("Cadences",
      "A cadence is the ending of a musical phrase, like punctuation at the end of a sentence.\n\n" +
      "An authentic cadence goes V to I. It sounds final, like a period. A plagal cadence goes IV to I. It is the Amen ending heard at the end of hymns. A half cadence ends on V. It sounds unfinished, like a comma or a question. A deceptive cadence goes V to vi. You expect home, and get a surprise!\n\n" +
      "Composers use cadences to shape music into sentences and paragraphs.",
      "Sing Amen at the end of a hymn. Those two chords are the plagal cadence, IV to I.",
      [["Cadence", "a chord ending at the end of a phrase"], ["Authentic cadence", "V to I; sounds final"], ["Plagal cadence", "IV to I; the Amen cadence"], ["Deceptive cadence", "V to vi; a surprise ending"]],
      [["Which cadence goes V to I?", "Authentic", ["Plagal", "Half", "Deceptive"], "V to I is the strongest ending."],
       ["The Amen at the end of a hymn is which cadence?", "Plagal", ["Authentic", "Deceptive", "Half"], "IV to I: A-men."],
       ["A half cadence ends on which chord?", "V", ["I", "IV", "vi"], "Ending on V sounds like a question."]],
      [["Authentic cadence: V to I", "organ", "G3+B3+D4:2 C4+E4+G4:4", 80], ["Plagal cadence: Amen", "choir", "F3+A3+C4:2 C3+E3+G3:4", 70], ["Deceptive cadence: V to vi", "organ", "G3+B3+D4:2 A3+C4+E4:4", 80]])
  ])
]);

course("form", "Melody, Form and Songwriting", "Melodic shape, motifs and phrases, call and response, song forms, texture, counterpoint, and writing your own song.", [
  stage("Melody", [
    lesson("Contour, steps and leaps",
      "A melody is a line of single notes that makes a musical idea, the part you hum.\n\n" +
      "Contour is the shape of a melody: going up, coming down, staying level, or arching like a hill. A melody moves by steps, to the very next note, or by leaps, jumping over notes. Most good melodies are mostly steps, with an occasional leap for excitement. After a big leap, a melody often steps back the other way.\n\n" +
      "Range is the distance from the lowest note to the highest. A song for everyone to sing usually has a small range, about an octave.",
      "Hum a song you love and trace its shape in the air with your hand. That is its contour.",
      [["Melody", "a line of single notes that forms a musical idea"], ["Contour", "the shape of a melody: up, down, level or arching"], ["Leap", "a jump to a note more than a step away"], ["Range", "the distance from a melody's lowest note to its highest"]],
      [["What is the shape of a melody called?", "Contour", ["Timbre", "Meter", "Texture"], "Contour is the up and down shape."],
       ["Moving to the very next note is a...", "Step", ["Leap", "Rest", "Chord"], "Steps move to neighbor notes."],
       ["After a big leap, a melody often...", "Steps back the other way", ["Leaps again the same way", "Stops", "Changes key"], "That balances the jump."]],
      [["A melody with mostly steps", "flute", "C5 D5 E5 F5 E5 D5 E5 C5:2", 120], ["A melody with leaps", "flute", "C5 G5 E5 C6 A5 F5 D5 C5:2", 120], ["An arch: up then down", "violin", "C4 D4 E4 G4 A4 C5 A4 G4 E4 D4 C4:2", 130]], "direction"),
    lesson("Motifs, phrases and sequences",
      "A motif is a short musical idea, just a few notes, that keeps coming back. The opening of Beethoven's Fifth Symphony, short-short-short-long, is the most famous motif ever written. He builds the whole first movement from it.\n\n" +
      "A phrase is a musical sentence, often four bars long, that ends with a cadence. Two phrases often pair up like a question and an answer. The first is called the antecedent, and the answer is the consequent.\n\n" +
      "A sequence repeats a motif starting on a higher or lower note. It is an easy way to make a melody grow.",
      "Short-short-short-long! Tap Beethoven's motif on your knee. Now try tapping it starting higher and lower.",
      [["Motif", "a short musical idea that repeats"], ["Phrase", "a musical sentence that ends with a cadence"], ["Sequence", "a motif repeated starting on a higher or lower note"]],
      [["What is a motif?", "A short musical idea that repeats", ["A whole symphony", "A kind of drum", "The loudest note"], "Motifs are the seeds of a piece."],
       ["Beethoven's Fifth begins with which rhythm?", "Short, short, short, long", ["Long, long, short", "Short, long, short, long", "Long, short, short"], "Da da da DUM."],
       ["A motif repeated on a higher or lower note is a...", "Sequence", ["Cadence", "Tie", "Coda"], "Sequences move a motif up or down."]],
      [["Short, short, short, long", "piano", "G4:0.5 G4:0.5 G4:0.5 Eb4:3 - F4:0.5 F4:0.5 F4:0.5 D4:3", 108], ["A motif and its sequence going down", "piano", "G4:0.5 A4:0.5 G4:0.5 E4:1.5 F4:0.5 G4:0.5 F4:0.5 D4:1.5 E4:0.5 F4:0.5 E4:0.5 C4:2", 110]]),
    lesson("Call and response",
      "Call and response is a musical conversation. One singer or player sings a phrase, the call, and a group or another player answers, the response.\n\n" +
      "It comes from West African music and was carried into African American work songs, spirituals, gospel, blues and jazz. A gospel preacher and choir, a blues singer and a guitar answering each line, and a jazz trading of solos all use call and response.\n\n" +
      "You hear it in sports chants, camp songs, and pop songs where the backing singers echo the lead.",
      "In a blues song, the singer sings a line and the guitar answers it. Listen for the reply!",
      [["Call and response", "a phrase answered by another phrase, like a conversation"], ["Call", "the first phrase, often sung by a leader"], ["Response", "the answering phrase, often by a group"]],
      [["Call and response comes first from which tradition?", "West African music", ["Medieval chant", "Viennese opera", "Electronic dance music"], "It traveled into spirituals, gospel, blues and jazz."],
       ["In call and response, who often answers the leader?", "A group or another player", ["Nobody", "The conductor only", "The audience leaves"], "The response answers the call."],
       ["Which style uses call and response?", "All of these", ["Gospel", "Blues", "Jazz"], "All of these grew from that tradition."]],
      [["A call on trumpet, a response on saxophone", "trumpet", "C5 Eb5 F5 G5:2 - -", 110], ["The response", "saxophone", "G4 F4 Eb4 C4:2 - -", 110]])
  ]),
  stage("Form", [
    lesson("Binary and ternary form",
      "Form is the plan, or shape, of a whole piece. Musicians use letters to name sections. A new section gets a new letter, and a return of an old section uses its old letter.\n\n" +
      "Binary form is A B: two contrasting sections, often each repeated. Many Baroque dances use binary form. Ternary form is A B A: a section, a contrasting middle, then the first section again. It feels balanced, like a sandwich.\n\n" +
      "Twinkle Twinkle Little Star is in A B A form: the opening, the middle with up above the world so high, then the opening returns.",
      "Ternary form is like going on a trip: home, away, then home again.",
      [["Form", "the plan or shape of a whole piece"], ["Binary form", "two sections: A B"], ["Ternary form", "three sections where the first returns: A B A"]],
      [["What is ternary form?", "A B A", ["A B", "A A A", "A B C D"], "The first section comes back at the end."],
       ["What is binary form?", "A B", ["A B A", "A B A C A", "Verse only"], "Two contrasting sections."],
       ["Twinkle Twinkle Little Star is in which form?", "A B A", ["A B", "Rondo", "Through-composed"], "Opening, middle, opening again."]],
      [["A section", "xylophone", "C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2", 130], ["B section", "xylophone", "G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2", 130]]),
    lesson("Verse, chorus and bridge",
      "Most pop, rock and country songs use verse-chorus form. The verses tell the story, and each verse has new words to the same tune. The chorus is the catchy part with the same words each time, often with the song's title. A pre-chorus can build up to it.\n\n" +
      "A bridge is a contrasting section, usually once, near the end, with new chords and melody, before the last chorus. An intro starts the song, and an outro ends it.\n\n" +
      "A common plan is: intro, verse, chorus, verse, chorus, bridge, chorus, outro. Older popular songs often used 32-bar form, A A B A, where B is the bridge.",
      "The hook is the catchiest bit of a song, the part stuck in your head. It is usually in the chorus.",
      [["Verse", "a section with new words each time to the same tune"], ["Chorus", "the repeated section with the same words, often the title"], ["Bridge", "a contrasting section, usually near the end"], ["Hook", "the catchiest part of a song"]],
      [["Which part usually repeats the same words each time?", "Chorus", ["Verse", "Bridge", "Intro"], "The chorus is the same each time."],
       ["What does a bridge give a song?", "Contrast before the last chorus", ["The first words", "The title only", "The tuning"], "A bridge brings something new."],
       ["32-bar song form is usually...", "A A B A", ["A B", "A B C", "A A A A"], "The B section is the bridge."]],
      []),
    lesson("Rondo, theme and variations, and sonata form",
      "Rondo form brings back a main theme again and again between contrasting sections: A B A C A. It is cheerful and easy to follow.\n\n" +
      "Theme and variations states a tune, then repeats it many times, changed each time: faster, in minor, with new rhythm or new harmony. Mozart wrote famous variations on the tune we know as Twinkle Twinkle.\n\n" +
      "Sonata form is the big form of the Classical era, used in symphonies. It has three parts: the exposition presents two contrasting themes, the development breaks them apart and moves through many keys, and the recapitulation brings both themes back home in the tonic key.",
      "A rondo is like a chorus that keeps coming back, with different verses between.",
      [["Rondo", "a form where the main theme returns: A B A C A"], ["Theme and variations", "a tune repeated many times with changes"], ["Sonata form", "exposition, development and recapitulation"]],
      [["What is rondo form?", "A B A C A", ["A B", "A B A", "A A B A"], "The A theme keeps coming back."],
       ["What are the three parts of sonata form?", "Exposition, development, recapitulation", ["Verse, chorus, bridge", "Intro, solo, outro", "Allegro, adagio, presto"], "Present, develop, return."],
       ["In theme and variations, the theme is...", "Repeated with changes each time", ["Played only once", "Never heard", "Always in a new song"], "Each variation changes the theme."]],
      [["A theme", "piano", "C4 C4 G4 G4 A4 A4 G4:2", 120], ["A variation in minor, with a new rhythm", "piano", "C4:0.5 Eb4:0.5 C4 G4:0.5 Bb4:0.5 G4 Ab4:0.5 C5:0.5 Ab4 G4:2", 120]])
  ]),
  stage("Texture and Songwriting", [
    lesson("Musical texture",
      "Texture describes how many layers of sound there are and how they fit together.\n\n" +
      "Monophony is one melody alone, with no harmony: a person singing alone, or a group singing the same tune in unison, like Gregorian chant. Homophony is a melody with chords supporting it: a singer with a guitar strumming, or a hymn. Polyphony is two or more independent melodies at the same time, weaving together, like a round or a Bach fugue.\n\n" +
      "Heterophony is when several people play the same melody at once, each with their own small changes. It is common in Middle Eastern, Asian and folk music.",
      "A round like Row Row Row Your Boat is polyphony you can sing with friends.",
      [["Monophony", "one melody alone with no harmony"], ["Homophony", "a melody supported by chords"], ["Polyphony", "two or more independent melodies at once"]],
      [["A singer strumming chords on a guitar is...", "Homophony", ["Monophony", "Polyphony", "Silence"], "A melody with chordal accompaniment."],
       ["Gregorian chant sung in unison is...", "Monophony", ["Polyphony", "Homophony", "Heterophony"], "One melody, no harmony."],
       ["A round is an example of...", "Polyphony", ["Monophony", "Homophony", "Unison"], "Each voice sings an independent line."]],
      [["Monophony: one line", "voice", "D4 F4 G4 A4:2 G4 F4 E4 D4:2", 100], ["Homophony: melody with chords", "piano", "C3+E4+G4+C5:2 F3+F4+A4+D5:2 G3+F4+B4+D5:2 C3+E4+G4+C5:3", 100]]),
    lesson("Counterpoint",
      "Counterpoint is the art of combining independent melodies so they sound good together. The word means note against note.\n\n" +
      "Good counterpoint balances the lines. When one line goes up, the other often goes down, called contrary motion. Lines move at different times, so one holds while the other moves. Old rules said to avoid moving in parallel fifths or octaves, so each line stays independent.\n\n" +
      "Johann Sebastian Bach was the great master of counterpoint. In a fugue, one melody called the subject enters in one voice, then is copied by the other voices one after another.",
      "A canon is the simplest counterpoint: one tune chasing itself, like Pachelbel's Canon or a round.",
      [["Counterpoint", "combining independent melodies"], ["Contrary motion", "two lines moving in opposite directions"], ["Fugue", "a polyphonic piece where a subject enters in each voice in turn"], ["Canon", "a tune that is imitated exactly by another voice, starting later"]],
      [["What does counterpoint mean?", "Combining independent melodies", ["Playing very loudly", "Counting the beats", "Tuning an instrument"], "Note against note."],
       ["Two lines moving in opposite directions use...", "Contrary motion", ["Parallel motion", "Unison", "Syncopation"], "One goes up, the other goes down."],
       ["Who is the great master of the fugue?", "J. S. Bach", ["Elvis Presley", "Claude Debussy", "John Philip Sousa"], "Bach wrote many fugues."]],
      [["Contrary motion: one line up, one line down", "harpsichord", "C4+C5 D4+B4 E4+A4 F4+G4 G4+F4 A4+E4 B4+D4 C5+C4:2", 110]]),
    lesson("Writing your own song",
      "Anyone can write a song! Here is a simple way to start.\n\n" +
      "Pick a feeling or a story. Choose a key and a few chords, like C, G, A minor and F. Hum melodies over the chords until one sticks; that can be your chorus hook. Write words that fit the rhythm of your melody. Repeat your best idea; repetition makes songs memorable. Then add a verse with different words, and maybe a bridge.\n\n" +
      "Record ideas on your phone so you do not forget them. Many songwriters say the most important step is to finish songs, even imperfect ones. Every song teaches you something.",
      "Some of the best-known songs use only three chords. Simple is not a weakness!",
      [["Songwriting", "creating the music and words of a song"], ["Lyrics", "the words of a song"], ["Rhyme scheme", "the pattern of rhymes in a song, like A B A B"]],
      [["What are lyrics?", "The words of a song", ["The chords", "The drum beat", "The tempo"], "Lyrics are the words."],
       ["Why repeat your best idea in a song?", "Repetition makes it memorable", ["It makes the song shorter", "It is against the rules", "It changes the key"], "Catchy songs repeat their hook."],
       ["A rhyme scheme describes...", "The pattern of rhymes", ["The speed", "The instruments", "The loudness"], "Like A B A B or A A B B."]],
      [])
  ])
]);

course("expression", "Expression and Notation", "Dynamics, articulation, tempo words in Italian, repeat signs and road maps, and reading a score.", [
  stage("Dynamics and Articulation", [
    lesson("Dynamics: loud and soft",
      "Dynamics tell how loud or soft to play. They are written with Italian words and letters.\n\n" +
      "From softest to loudest: pianissimo (pp) very soft, piano (p) soft, mezzo piano (mp) medium soft, mezzo forte (mf) medium loud, forte (f) loud, fortissimo (ff) very loud. Piano means soft and forte means strong.\n\n" +
      "The piano instrument's full name is pianoforte, soft-loud, because it was one of the first keyboards that could play both, depending on how hard you press.",
      "Dynamics are like your speaking voice: whispering, talking, calling, and shouting all tell a different story.",
      [["Dynamics", "how loud or soft the music is"], ["Piano (p)", "soft"], ["Forte (f)", "loud"], ["Mezzo", "medium, as in mezzo forte, medium loud"]],
      [["What does forte mean?", "Loud", ["Soft", "Fast", "Slow"], "Forte, f, means loud."],
       ["Which is softest?", "Pianissimo (pp)", ["Piano (p)", "Mezzo piano (mp)", "Mezzo forte (mf)"], "Pianissimo is very soft."],
       ["What is the full name of the piano?", "Pianoforte", ["Pianissimo", "Fortepiano only", "Grand organ"], "Soft-loud, because it can do both."]],
      [["Pianissimo, very soft", "piano", "C4 E4 G4 C5:2", 110, [0.15, 0.15, 0.15, 0.15]], ["Mezzo forte, medium loud", "piano", "C4 E4 G4 C5:2", 110, [0.55, 0.55, 0.55, 0.55]], ["Fortissimo, very loud", "piano", "C4 E4 G4 C5:2", 110, [1.2, 1.2, 1.2, 1.2]]], "dynamics"),
    lesson("Crescendo and decrescendo",
      "Music often changes loudness gradually. A crescendo, abbreviated cresc., means get louder little by little. It is shown by a long opening wedge, like a less-than sign. A decrescendo or diminuendo, abbreviated decresc. or dim., means get softer. Its wedge closes, like a greater-than sign. These wedges are nicknamed hairpins.\n\n" +
      "Sudden changes have their own signs. Sforzando (sfz) is a sudden strong accent. Forte piano (fp) means loud, then immediately soft.\n\n" +
      "Haydn's Surprise Symphony plays very softly, then hits a sudden loud chord, they say to wake up the audience!",
      "A crescendo makes a wave of excitement. Many songs crescendo into the final chorus.",
      [["Crescendo", "gradually getting louder"], ["Decrescendo", "gradually getting softer; also called diminuendo"], ["Sforzando", "a sudden strong accent (sfz)"]],
      [["What does crescendo mean?", "Gradually louder", ["Gradually softer", "Suddenly faster", "Stop"], "Crescendo grows louder."],
       ["Diminuendo means...", "Gradually softer", ["Gradually louder", "Very fast", "Repeat"], "It is the same as decrescendo."],
       ["Hairpins are signs for...", "Crescendo and decrescendo", ["Repeat signs", "Ties", "Clefs"], "Opening and closing wedges."]],
      [["A crescendo", "violin", "C4 D4 E4 F4 G4 A4 B4 C5:2", 120, [0.12, 0.2, 0.3, 0.42, 0.55, 0.7, 0.85, 1]], ["A decrescendo", "violin", "C5 B4 A4 G4 F4 E4 D4 C4:2", 120, [1, 0.85, 0.7, 0.55, 0.42, 0.3, 0.2, 0.12]]]),
    lesson("Articulation: staccato, legato and accents",
      "Articulation tells how each note starts, ends and connects.\n\n" +
      "Staccato, a dot above or below a note, means short and detached. Legato means smooth and connected, often shown with a slur, a curved line over different notes. Tenuto, a short line, means hold the note for its full length. An accent, a sideways wedge like >, means play that note stronger. Marcato, a tall pointed hat, means even more strongly marked.\n\n" +
      "A fermata, which looks like an eye with an eyebrow, means hold the note longer than written, as long as the conductor or player likes.",
      "Say ha ha ha with short breaths: that is staccato. Now say la la la smoothly: that is legato.",
      [["Staccato", "short and detached, shown by a dot"], ["Legato", "smooth and connected, often shown by a slur"], ["Accent", "play this note stronger, shown by >"], ["Fermata", "hold this note longer than written"]],
      [["A dot above a note means...", "Staccato, short and detached", ["Legato", "Hold it longer", "Play it twice"], "A staccato dot shortens the note."],
       ["What does a slur over different notes mean?", "Play them smoothly, legato", ["Play them short", "Do not play them", "Play them loud"], "A slur connects notes smoothly."],
       ["A fermata tells the player to...", "Hold the note longer", ["Stop the piece", "Play softer", "Speed up"], "The bird's eye means pause and hold."]],
      [["Staccato: short notes", "piano", "C4:0.25 -:0.75 E4:0.25 -:0.75 G4:0.25 -:0.75 C5:0.25 -:0.75", 110], ["Legato: smooth notes", "violin", "C4 E4 G4 C5:2", 110]])
  ]),
  stage("Tempo and Character Words", [
    lesson("Tempo markings",
      "Composers write tempo with Italian words. From slowest to fastest:\n\n" +
      "Grave, very slow and solemn. Largo, broad and slow. Adagio, slow, at ease. Andante, a walking pace. Moderato, moderate. Allegretto, a little lively. Allegro, fast and cheerful. Vivace, lively and quick. Presto, very fast. Prestissimo, as fast as possible.\n\n" +
      "Today many pieces also give an exact metronome mark, like quarter note equals 120.",
      "Andante comes from the Italian word for walking. Walk around the room and you have found andante!",
      [["Adagio", "slow"], ["Andante", "at a walking pace"], ["Allegro", "fast and cheerful"], ["Presto", "very fast"]],
      [["Which tempo word means at a walking pace?", "Andante", ["Presto", "Largo", "Vivace"], "Andante means walking."],
       ["Which is fastest?", "Presto", ["Allegro", "Andante", "Adagio"], "Presto is very fast."],
       ["What does allegro mean?", "Fast and cheerful", ["Very slow", "Walking", "Gradually softer"], "Allegro means lively, fast."]],
      [["Adagio", "piano", "C4 E4 G4 E4 C4:2", 60], ["Andante", "piano", "C4 E4 G4 E4 C4:2", 90], ["Presto", "piano", "C4 E4 G4 E4 C4 E4 G4 E4 C4:2", 180]], "tempo"),
    lesson("Changing the tempo",
      "Music can speed up and slow down for expression.\n\n" +
      "Accelerando (accel.) means gradually speed up. Ritardando (rit.) and rallentando (rall.) mean gradually slow down; many pieces slow at the very end. A tempo means go back to the original tempo. Rubato means stretching and squeezing time freely, borrowing time here and giving it back there; it is beloved in Romantic piano music like Chopin.\n\n" +
      "Meno mosso means less motion, a bit slower. Piu mosso means more motion, a bit faster.",
      "Rubato literally means robbed time in Italian!",
      [["Accelerando", "gradually speeding up"], ["Ritardando", "gradually slowing down"], ["A tempo", "return to the original tempo"], ["Rubato", "freely stretching and squeezing the tempo"]],
      [["What does ritardando mean?", "Gradually slow down", ["Gradually speed up", "Get louder", "Repeat"], "Rit. slows down."],
       ["After a ritardando, a tempo means...", "Return to the original speed", ["Stop", "Play faster than ever", "Play softly"], "Back to the first tempo."],
       ["What does rubato literally mean?", "Robbed time", ["Red tempo", "Rolling beat", "Royal tune"], "Time is borrowed and given back."]],
      []),
    lesson("Character and mood words",
      "Composers also tell players what mood or character to bring.\n\n" +
      "Dolce, sweetly. Cantabile, in a singing style. Espressivo, expressively. Maestoso, majestically. Agitato, agitated, restless. Grazioso, gracefully. Giocoso, playfully. Con brio, with spirit and fire. Sostenuto, sustained. Tranquillo, calmly.\n\n" +
      "Small words change their meaning: molto means very, poco means a little, and sempre means always. So molto allegro is very fast, and poco a poco crescendo is louder little by little.",
      "Beethoven loved con brio, with fire. His Fifth Symphony starts Allegro con brio.",
      [["Dolce", "sweetly"], ["Cantabile", "in a singing style"], ["Maestoso", "majestically"], ["Molto", "very"]],
      [["What does dolce mean?", "Sweetly", ["Loudly", "Quickly", "Angrily"], "Dolce means sweet."],
       ["What does molto mean?", "Very", ["A little", "Always", "Without"], "Molto allegro is very fast."],
       ["Cantabile means play...", "In a singing style", ["Very short", "With a mute", "With fire"], "Like a singer."]],
      [["Maestoso, majestic", "horn", "C4:2 G4:1 C5:3 B4:1 G4:3", 70], ["Giocoso, playful", "piccolo", "G5:0.5 E5:0.5 G5:0.5 C6:0.5 B5:0.5 G5:0.5 E5:1", 130]])
  ]),
  stage("The Road Map of a Score", [
    lesson("Repeat signs and endings",
      "Music uses signs as a road map, telling players when to go back.\n\n" +
      "A repeat sign is a double bar line with two dots. At the end repeat sign, go back to the start repeat sign, or to the beginning, and play the section again. First and second endings are brackets over the last bars: the first time, play the first ending, then repeat. The second time, skip the first ending and play the second.\n\n" +
      "A double bar line, two thin lines, marks the end of a section. A final bar line, one thin and one thick line, marks the end of the piece.",
      "Repeat signs save paper. A song printed once can be played twice!",
      [["Repeat sign", "two dots by a double bar: go back and play again"], ["First and second endings", "different endings for the first and second time through"], ["Final bar line", "a thin and a thick line at the end of a piece"]],
      [["What does a repeat sign tell you?", "Go back and play the section again", ["Stop", "Get louder", "Change instruments"], "Repeat the section."],
       ["The second time through, you skip the...", "First ending", ["Second ending", "Whole song", "Last note"], "Skip to the second ending."],
       ["What marks the very end of a piece?", "A final bar line", ["A treble clef", "A quarter rest", "A sharp"], "One thin and one thick line."]],
      []),
    lesson("D.C., D.S., coda and fine",
      "Some road map words send you a long way back.\n\n" +
      "D.C. stands for Da Capo, from the head: go back to the very beginning. D.S. stands for Dal Segno, from the sign: go back to the sign, which looks like a slanted S with dots. Fine, said FEE-nay, means the end. Coda means tail, an ending section, marked with a circle with a cross through it.\n\n" +
      "So D.C. al Fine means go back to the beginning and play until the word Fine. D.S. al Coda means go back to the sign, play until the to Coda mark, then jump to the coda.",
      "Da capo means from the head in Italian. The beginning of the music is its head!",
      [["Da Capo (D.C.)", "go back to the beginning"], ["Dal Segno (D.S.)", "go back to the sign"], ["Fine", "the end"], ["Coda", "an ending section; tail in Italian"]],
      [["What does D.C. al Fine mean?", "Go back to the beginning and end at Fine", ["Play faster until the end", "Skip to the coda", "Stop immediately"], "From the head, to the end word."],
       ["What does coda mean in Italian?", "Tail", ["Head", "Sign", "End"], "The coda is the tail of the piece."],
       ["D.S. tells you to go back to...", "The sign", ["The beginning", "The coda", "The first ending"], "Dal segno, from the sign."]],
      []),
    lesson("Reading a full score",
      "A full score shows every instrument's part at once, stacked from top to bottom. Conductors read it to see everything happening.\n\n" +
      "In an orchestra score the instruments are grouped in families from top to bottom: woodwinds at the top, then brass, then percussion, then strings at the bottom. Within each family, higher instruments come first. Each player reads only their own part.\n\n" +
      "Some instruments are transposing instruments: their written notes sound different from what is printed. A B flat clarinet or trumpet sounds a whole step lower than written. A French horn in F sounds a fifth lower.",
      "The conductor's score for a big symphony can have more than 20 staves on one page!",
      [["Full score", "all the instruments' parts shown together"], ["Part", "the music for just one player or section"], ["Transposing instrument", "an instrument whose sounding notes differ from the written notes"]],
      [["In an orchestra score, which family is at the bottom?", "Strings", ["Woodwinds", "Brass", "Percussion"], "Woodwinds, brass, percussion, then strings."],
       ["A B flat trumpet sounds how compared to written?", "A whole step lower", ["The same", "An octave higher", "A fifth higher"], "Written C sounds B flat."],
       ["Who mostly reads the full score?", "The conductor", ["The audience", "Only the drummer", "The ticket seller"], "The conductor needs to see every part."]],
      [])
  ])
]);
