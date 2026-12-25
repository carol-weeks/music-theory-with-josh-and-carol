// SPDX-License-Identifier: AGPL-3.0-or-later
// Music Theory With Josh & Carol: courses 8 to 10 (Instruments of the Orchestra,
// Keyboards Guitars Voices and Bands, World Music and Instruments).
// The instrument sounds are made by the app's synthesizer, so they sound LIKE the instruments.
// Copyright (C) 2026 Carol and Josh (jhdrummer3).
"use strict";

course("orchestra", "Instruments of the Orchestra", "The four families of the orchestra: strings, woodwinds, brass and percussion, how each makes its sound, and how they work together.", [
  stage("The String Family", [
    lesson("Violin and viola",
      "The string family is the biggest part of the orchestra. Strings make sound when they vibrate, either from a bow drawn across them, or from being plucked.\n\n" +
      "The violin is the smallest and highest string instrument. It has four strings tuned G D A E, and it is held under the chin. Violins often play the melody, and the orchestra has two groups: first violins and second violins. A violin bow is strung with horsehair, rubbed with sticky rosin so it grips the strings.\n\n" +
      "The viola looks like a violin but is a little bigger, with a deeper, warmer, darker voice. Its strings are C G D A. Viola music is usually written in the alto clef, a clef where the middle line is middle C.",
      "The leader of the first violins is the concertmaster, the most important player in the orchestra after the conductor. They tune the orchestra and play the solos.",
      [["Violin", "the smallest, highest bowed string instrument, strings G D A E"], ["Viola", "a slightly larger violin with a deeper, warmer sound"], ["Bow", "a stick strung with horsehair that is drawn across strings"], ["Concertmaster", "the leader of the first violins"]],
      [["Which is the highest string instrument in the orchestra?", "Violin", ["Viola", "Cello", "Double bass"], "The violin is the smallest and highest."],
       ["What is a violin bow strung with?", "Horsehair", ["Wire", "Rubber bands", "Feathers"], "Horsehair, rubbed with rosin."],
       ["Viola music is usually written in which clef?", "Alto clef", ["Treble clef", "Bass clef", "Grand staff"], "The alto clef puts middle C on the middle line."]],
      [["Violin", "violin", "G4 D5 A5 E6:2", 90], ["Viola", "viola", "C4 G4 D5 A5:2", 90], ["Violins plucking, pizzicato", "pizzicato", "G4 B4 D5 G5 D5 B4 G4:2", 120]], "orchestra"),
    lesson("Cello and double bass",
      "The cello, short for violoncello, is much bigger. The player sits and holds it between the knees, resting on a metal spike called an endpin. It has a rich, singing voice, closest in range to a human voice. Its strings are C G D A, an octave below the viola.\n\n" +
      "The double bass, also called the string bass or upright bass, is the biggest and lowest of the strings. Players stand or sit on a tall stool. It gives the orchestra its deep foundation. It is also the bass of jazz bands, where it is usually plucked.\n\n" +
      "The double bass is tuned in fourths, E A D G, like the bottom four strings of a guitar but an octave lower.",
      "The famous cellist Yo-Yo Ma started playing cello at age four, sitting on several phone books to reach!",
      [["Cello", "a large string instrument played sitting down, with a rich voice"], ["Double bass", "the largest, lowest string instrument"], ["Endpin", "the spike that holds a cello or bass on the floor"]],
      [["Which string instrument is the lowest?", "Double bass", ["Cello", "Viola", "Violin"], "The double bass is the biggest and lowest."],
       ["How is a cello held?", "Between the knees, sitting down", ["Under the chin", "On a strap", "On a table"], "The cello rests on its endpin."],
       ["In jazz, the double bass is usually...", "Plucked", ["Bowed only", "Hit with sticks", "Blown"], "Jazz bassists pluck a walking bass line."]],
      [["Cello", "cello", "C3 G3 D4 A4:2", 90], ["Double bass", "bass", "E2 A2 D3 G3:2", 90], ["A jazz walking bass, plucked", "bassguitar", "C3 E3 G3 A3 F3 A3 C4 D4 G3 B3 D4 F4 C4:2", 130]]),
    lesson("Harp, and how strings play",
      "The harp has 47 strings in a big triangle frame. The player plucks with the fingers of both hands. Seven pedals at the base change every string of one letter at once, to sharp, natural or flat. Some strings are colored, red for C and black or blue for F, to help players find their place.\n\n" +
      "String players use many techniques. Arco means play with the bow. Pizzicato means pluck with a finger. Tremolo is a very fast shake of the bow on one note, for a shimmering or scary effect. Vibrato is a gentle wobble of the finger to make the tone warmer. A mute clipped on the bridge makes the sound soft and veiled.\n\n" +
      "Harmonics are made by lightly touching a string, producing a high, whistling, glassy tone.",
      "The harp is one of the oldest instruments in the world. Harps are pictured in Egyptian tombs over 4,000 years old.",
      [["Harp", "a large instrument with 47 plucked strings and seven pedals"], ["Arco", "play with the bow"], ["Pizzicato", "pluck the string with a finger"], ["Tremolo", "a very fast repeated bow stroke on one note"]],
      [["What does pizzicato mean?", "Pluck the strings", ["Play with the bow", "Play very loud", "Play slowly"], "Pizzicato is plucking."],
       ["How many pedals does a concert harp have?", "Seven", ["Two", "Three", "Twelve"], "One pedal for each letter name."],
       ["What does arco mean?", "Play with the bow", ["Pluck", "Hum", "Stop"], "After pizzicato, arco tells players to bow again."]],
      [["A harp glissando, sweeping up", "harp", "C4:0.25 D4:0.25 E4:0.25 F4:0.25 G4:0.25 A4:0.25 B4:0.25 C5:0.25 D5:0.25 E5:0.25 F5:0.25 G5:0.25 A5:0.25 B5:0.25 C6:3", 100], ["Harp chords", "harp", "C3 G3 E4 C5 G4 E4 C4:3", 110]])
  ]),
  stage("The Woodwind Family", [
    lesson("Flute and piccolo",
      "Woodwinds make sound by blowing air. They were first made of wood, but some today are metal. Players change notes by pressing keys or covering holes, which changes the length of the vibrating air inside.\n\n" +
      "The flute is held sideways. The player blows across a hole, like blowing across the top of a bottle. It has a clear, bright, airy sound and often plays fast melodies and bird songs. Modern flutes are usually silver-colored metal, yet still called woodwinds.\n\n" +
      "The piccolo is a small flute that sounds an octave higher. It is the highest instrument in the orchestra, and it can be heard over everyone.",
      "Piccolo means small in Italian. Small instrument, big sound!",
      [["Woodwind", "an instrument played by blowing, using a reed or an edge"], ["Flute", "a woodwind held sideways; the player blows across a hole"], ["Piccolo", "a small flute, the highest instrument in the orchestra"]],
      [["How does a flute player make sound?", "By blowing across a hole", ["By buzzing the lips", "By using a double reed", "By bowing"], "Like blowing across a bottle."],
       ["What is the highest instrument in the orchestra?", "Piccolo", ["Flute", "Violin", "Clarinet"], "The piccolo sounds an octave above the flute."],
       ["Why is the metal flute called a woodwind?", "Flutes were first made of wood, and are played by blowing", ["It is made of wood today", "It has strings", "Because of its color"], "The family name comes from history."]],
      [["Flute", "flute", "C4 E4 G4 C5 G4 E4 C4:2", 110], ["Piccolo", "piccolo", "C4 E4 G4 C5 G4 E4 C4:2", 110], ["A flute playing a bird song", "flute", "G5:0.25 A5:0.25 G5:0.25 E5:0.25 G5:0.5 -:0.5 G5:0.25 A5:0.25 B5:0.25 G5:0.75", 100]]),
    lesson("Clarinet and saxophone: single reeds",
      "Some woodwinds use a reed, a thin strip of cane that vibrates. Single-reed instruments have one reed clamped onto a mouthpiece.\n\n" +
      "The clarinet has a dark, warm, smooth low register and a bright high register. It has a huge range and can play very softly. It is a transposing instrument, usually in B flat. The bass clarinet is a big, low version.\n\n" +
      "The saxophone was invented by Adolphe Sax in Belgium in the 1840s. It is made of brass, but it is a woodwind because it uses a single reed. Saxophones come in sizes: soprano, alto, tenor and baritone. The sax is a star of jazz, R and B and rock, but it is not a regular member of the orchestra.",
      "The saxophone is named after its inventor, Adolphe Sax. Instruments named after people are rare!",
      [["Reed", "a thin strip of cane that vibrates to make the sound"], ["Clarinet", "a single-reed woodwind with a wide range"], ["Saxophone", "a brass-bodied single-reed woodwind invented by Adolphe Sax"]],
      [["Who invented the saxophone?", "Adolphe Sax", ["Louis Braille", "Antonio Stradivari", "J. S. Bach"], "In the 1840s, in Belgium."],
       ["Why is the saxophone a woodwind even though it is brass?", "It uses a reed", ["It is played by buzzing the lips", "It has strings", "It is made partly of wood"], "Reeds and edges make woodwinds."],
       ["How many reeds does a clarinet use?", "One", ["Two", "None", "Four"], "The clarinet is a single-reed instrument."]],
      [["Clarinet", "clarinet", "C4 E4 G4 C5 G4 E4 C4:2", 110], ["Saxophone", "saxophone", "C4 Eb4 F4 Gb4 G4 Bb4 C5:2", 110]]),
    lesson("Oboe and bassoon: double reeds",
      "Double-reed instruments use two thin blades of cane tied together. The air makes them vibrate against each other. Many players make their own reeds by hand.\n\n" +
      "The oboe has a clear, piercing, slightly nasal sound that is often used for lonely or pastoral melodies. It gives the tuning note to the orchestra. The English horn is a lower, mellower oboe, despite its name being neither English nor a horn.\n\n" +
      "The bassoon is the low double reed, with about eight feet of tubing folded in half. It can sound serious and noble, or comical and bouncy. The contrabassoon goes an octave lower still.",
      "In the story Peter and the Wolf, the duck is played by the oboe and the grandfather by the bassoon.",
      [["Double reed", "two blades of cane that vibrate together"], ["Oboe", "a double-reed woodwind with a clear, piercing sound"], ["Bassoon", "the low double-reed woodwind"]],
      [["How many reeds does an oboe use?", "Two, a double reed", ["One", "None", "Three"], "Oboes and bassoons use double reeds."],
       ["Which is the low double-reed instrument?", "Bassoon", ["Flute", "Clarinet", "Piccolo"], "The bassoon has about eight feet of tubing."],
       ["The English horn is actually a kind of...", "Oboe", ["French horn", "Trumpet", "Flute"], "It is a lower oboe."]],
      [["Oboe", "oboe", "D4 F4 A4 G4 F4 E4 D4:2", 100], ["Bassoon", "bassoon", "C4 G4 C4 G4 A4 G4 F4 E4 C4:2", 120]])
  ]),
  stage("Brass and Percussion", [
    lesson("Trumpet and French horn",
      "Brass instruments make sound when players buzz their lips into a cup-shaped mouthpiece. Valves or a slide change the length of the tubing to make different notes. Tighter lips play higher notes.\n\n" +
      "The trumpet is the highest brass instrument, with a bright, bold sound. It has three valves. Trumpets play fanfares, heroic melodies and jazz solos. Players can put mutes in the bell to change the sound, like the wah-wah mute.\n\n" +
      "The French horn has about 12 feet of coiled tubing and a wide bell. The player puts a hand inside the bell to shape the tone. It has a warm, round, noble sound and blends well with both woodwinds and brass.",
      "Uncoil a French horn and it would be about as long as a small car!",
      [["Brass", "instruments played by buzzing the lips into a mouthpiece"], ["Valve", "a button that opens extra tubing to change the note"], ["Trumpet", "the highest brass instrument, bright and bold"], ["French horn", "a coiled brass instrument with a warm, round sound"]],
      [["How do brass players make sound?", "By buzzing their lips", ["By blowing across a hole", "With a reed", "By plucking"], "The lips vibrate in the mouthpiece."],
       ["How many valves does a trumpet usually have?", "Three", ["One", "Five", "None"], "Three piston valves."],
       ["Where does a French horn player put a hand?", "Inside the bell", ["On the strings", "Over the mouthpiece", "On a drum"], "The hand in the bell shapes the tone."]],
      [["Trumpet fanfare", "trumpet", "C4:0.5 C4:0.5 C4:0.5 E4:1.5 C4:0.5 E4:0.5 G4:3", 110], ["French horn", "horn", "C4:2 G4:1 E4:1 C5:3", 80]]),
    lesson("Trombone and tuba",
      "The trombone uses a slide instead of valves. The player pushes the slide out to lower the note and pulls it in to raise it. It can glide smoothly between notes, called a glissando. It has a strong, rich sound in orchestras, jazz bands and marching bands.\n\n" +
      "The tuba is the biggest and lowest brass instrument. It gives the bass to the brass section and to bands. It has a large mouthpiece and big valves. In marching bands, a wrap-around version called the sousaphone is carried on the shoulder.\n\n" +
      "A brass section in a big band usually has trumpets and trombones playing together in powerful harmonies.",
      "The sousaphone is named after John Philip Sousa, the March King, who asked for it.",
      [["Trombone", "a brass instrument with a slide"], ["Tuba", "the biggest, lowest brass instrument"], ["Glissando", "a smooth slide from one note to another"], ["Sousaphone", "a marching tuba that wraps around the player"]],
      [["What does a trombone use instead of valves?", "A slide", ["Keys", "Strings", "Pedals"], "The slide changes the tube length."],
       ["Which is the lowest brass instrument?", "Tuba", ["Trombone", "French horn", "Trumpet"], "The tuba plays the bass line."],
       ["The sousaphone is named after...", "John Philip Sousa", ["Adolphe Sax", "Johann Strauss", "Louis Armstrong"], "The March King."]],
      [["Trombone", "trombone", "C3 E3 G3 C4:2", 100], ["Tuba", "tuba", "C3 G2 C3 G2 F2 G2 C3:2", 110]]),
    lesson("Percussion: pitched and unpitched",
      "Percussion instruments are struck, shaken or scraped. They are the oldest kind of instrument.\n\n" +
      "Pitched percussion plays definite notes. The timpani, or kettle drums, are big copper bowls with skins that can be tuned with pedals. The xylophone has wooden bars with a bright, dry sound; the marimba has wider wooden bars and a warm, mellow sound; the glockenspiel has metal bars and sparkles like bells. Tubular bells sound like church bells.\n\n" +
      "Unpitched percussion has no definite note: the snare drum with its rattling wires, the bass drum, crash cymbals, the triangle, the tambourine, the gong and wood blocks. Percussion players often play many instruments in one piece.",
      "Xylophone comes from Greek words meaning wood sound.",
      [["Percussion", "instruments that are struck, shaken or scraped"], ["Timpani", "large tunable kettle drums"], ["Pitched percussion", "percussion that plays definite notes, like the xylophone"], ["Unpitched percussion", "percussion with no definite note, like the snare drum"]],
      [["Which percussion instrument has wooden bars and a bright, dry sound?", "Xylophone", ["Glockenspiel", "Triangle", "Timpani"], "Xylophone means wood sound."],
       ["Which is unpitched percussion?", "Snare drum", ["Timpani", "Marimba", "Glockenspiel"], "A snare drum has no definite note."],
       ["How are timpani tuned?", "With pedals", ["With a bow", "With valves", "They cannot be tuned"], "Pedals tighten or loosen the skin."]],
      [["Xylophone", "xylophone", "C5 E5 G5 C6 G5 E5 C5:2", 140], ["Marimba", "marimba", "C4 E4 G4 C5 G4 E4 C4:2", 140], ["Glockenspiel", "glockenspiel", "C5 E5 G5 C6:2", 120], ["Drums and cymbal", "piano", "K S K S T:0.5 T:0.5 T:0.5 T:0.5 K+Y:3", 110]], "orchestra")
  ])
]);

course("band", "Keyboards, Guitars, Voices and Bands", "Piano, organ and synthesizers, guitars and the drum kit, folk strings, the human voice, and every kind of ensemble.", [
  stage("Keyboard Instruments", [
    lesson("The piano",
      "The piano was invented around 1700 by Bartolomeo Cristofori in Italy. When you press a key, a felt-covered hammer strikes the strings inside, then bounces away so they can ring. The harder you press, the louder it plays.\n\n" +
      "A piano has three pedals. The right pedal, the sustain or damper pedal, lets all notes ring on. The left pedal, the soft pedal, makes the sound quieter. The middle pedal does different things on different pianos, often holding only certain notes.\n\n" +
      "A grand piano has its strings lying flat, and an upright piano has them standing up. The piano can play melody and harmony at once, so it is used in almost every style of music.",
      "The piano is a string instrument and a percussion instrument at the same time: hammers hit strings!",
      [["Piano", "a keyboard instrument where hammers strike strings"], ["Sustain pedal", "the right pedal; lets notes keep ringing"], ["Grand piano", "a piano with its strings lying flat"]],
      [["Who invented the piano?", "Bartolomeo Cristofori", ["Mozart", "Thomas Edison", "Adolphe Sax"], "Around 1700 in Italy."],
       ["What strikes the strings inside a piano?", "Felt-covered hammers", ["A bow", "Fingers", "Air"], "Each key moves a hammer."],
       ["What does the right pedal do?", "Lets the notes keep ringing", ["Makes it louder only", "Changes the key", "Plays drums"], "The sustain pedal lifts the dampers."]],
      [["Piano melody and chords", "piano", "C3+C4+E4+G4:2 A2+C4+E4+A4:2 F2+C4+F4+A4:2 G2+B3+D4+G4:2 C3+C4+E4+G4+C5:4", 100]]),
    lesson("Organ and harpsichord",
      "The pipe organ is the biggest instrument of all. Air is blown through pipes, some smaller than a pencil and some over 30 feet tall. Stops are knobs that choose which sets of pipes sound, like flute, trumpet or string sounds. Organists play with their hands on several keyboards, called manuals, and with their feet on a pedal board.\n\n" +
      "The harpsichord came before the piano. When you press a key, a small quill plucks the string. It has a bright, crisp, jangly sound, but it cannot play louder or softer by touch. It was the main keyboard of the Baroque era.\n\n" +
      "Electric organs like the Hammond organ became famous in gospel, jazz and rock.",
      "Some pipe organs have over 30,000 pipes! Organists need to play with their feet as well as their hands.",
      [["Pipe organ", "a keyboard instrument that blows air through pipes"], ["Stop", "an organ knob that chooses a set of pipes"], ["Harpsichord", "a Baroque keyboard that plucks its strings"]],
      [["How does a harpsichord make sound?", "It plucks the strings", ["Hammers hit the strings", "Air through pipes", "A bow"], "A quill plucks each string."],
       ["What do organists play with their feet?", "A pedal board", ["Drums", "Nothing", "A second piano"], "The pedals play the bass notes."],
       ["An organ stop chooses...", "Which sets of pipes sound", ["The tempo", "The song", "The volume only"], "Each stop is a different color of sound."]],
      [["Pipe organ", "organ", "C3+C4+E4+G4:3 F3+C4+F4+A4:3 G3+B3+D4+G4:3 C3+C4+E4+G4:4", 80], ["Harpsichord", "harpsichord", "C4:0.5 E4:0.5 G4:0.5 C5:0.5 E5:0.5 G4:0.5 C5:0.5 E5:0.5 C4:0.5 D4:0.5 A4:0.5 D5:0.5 F5:0.5 A4:0.5 D5:0.5 F5:0.5", 110]]),
    lesson("Synthesizers and electronic instruments",
      "A synthesizer makes sound with electronics. An oscillator makes a basic wave: a smooth sine wave, a buzzy sawtooth, a hollow square wave. A filter shapes the brightness, and an envelope shapes how each note starts and fades, called attack, decay, sustain and release.\n\n" +
      "Synthesizers became popular in the 1960s and 70s with inventors like Robert Moog. Today computers, drum machines, samplers and apps make music of every kind. A sampler records real sounds and plays them on keys.\n\n" +
      "Every sound in this app comes from a small synthesizer written in code. That is how it can play a violin, a trumpet and a steelpan without recordings!",
      "Electronic music started earlier than you might think: the theremin, played without touching it, was invented in 1920.",
      [["Synthesizer", "an electronic instrument that creates sound from waves"], ["Oscillator", "the part of a synthesizer that makes the basic wave"], ["Envelope", "how a sound starts, holds and fades: attack, decay, sustain, release"]],
      [["What does an oscillator do?", "Makes the basic sound wave", ["Records sound", "Plays drums", "Tunes the guitar"], "Sine, saw and square waves come from oscillators."],
       ["Who was a famous synthesizer inventor?", "Robert Moog", ["Ludwig van Beethoven", "Adolphe Sax", "Louis Braille"], "Moog synthesizers became famous in the 1960s and 70s."],
       ["Which instrument is played without touching it?", "Theremin", ["Harp", "Violin", "Tuba"], "Hands move near its antennas."]],
      [["Synthesizer", "synth", "C3 C4 G3 C4 Eb4 C4 G3 Bb3 C4:2", 120]])
  ]),
  stage("Guitars, Drums and Folk Strings", [
    lesson("Guitars: acoustic, electric and bass",
      "The guitar has six strings, tuned E A D G B E from low to high. The player presses the strings against metal frets on the neck to change notes, and strums or plucks with the fingers or a pick.\n\n" +
      "The acoustic guitar has a hollow body that makes the sound loud enough on its own. Classical guitars use soft nylon strings, and folk guitars use bright steel strings. The electric guitar has a solid body and pickups, magnets that turn vibrations into an electric signal for an amplifier. Effects like distortion make it roar.\n\n" +
      "The bass guitar usually has four strings, E A D G, an octave below the guitar. It holds down the low notes with the drums, the rhythm section.",
      "A trick for guitar strings, low to high: Eddie Ate Dynamite, Good Bye Eddie. E A D G B E.",
      [["Fret", "a metal strip on a guitar neck that marks each note"], ["Pickup", "a magnet that turns string vibrations into an electric signal"], ["Bass guitar", "a four-string guitar that plays the low notes"]],
      [["How many strings does a standard guitar have?", "Six", ["Four", "Five", "Twelve"], "E A D G B E."],
       ["What does a pickup do on an electric guitar?", "Turns vibrations into an electric signal", ["Holds the pick", "Tunes the strings", "Makes the guitar lighter"], "Pickups send the sound to an amplifier."],
       ["How many strings does a bass guitar usually have?", "Four", ["Six", "Seven", "Two"], "E A D G."]],
      [["The six open strings of a guitar", "guitar", "E3 A3 D4 G4 B4 E5:2", 100], ["Electric guitar riff", "electric", "E3:0.5 E3:0.5 G3:0.5 A3:1 E3:0.5 G3:0.5 Bb3:0.5 A3:2", 120], ["Bass guitar groove", "bassguitar", "E2:0.5 E2:0.5 G2:0.5 E2:0.5 A2:0.5 G2:0.5 E2:1", 110]], "instrument"),
    lesson("The drum kit",
      "The drum kit, or drum set, lets one player play many drums and cymbals at once, with hands and feet.\n\n" +
      "The bass drum, or kick drum, is played with a foot pedal and gives the deep thump. The snare drum has wires underneath that rattle for a sharp crack. The hi-hat is two cymbals on a stand, opened and closed with the left foot. Toms are drums of different sizes for fills. The crash cymbal makes a big splash, and the ride cymbal keeps a steady ping.\n\n" +
      "The basic rock beat: kick on beats 1 and 3, snare on 2 and 4, and the hi-hat playing eighth notes.",
      "The drum kit was invented in the early 1900s in America so one drummer could do the job of several.",
      [["Kick drum", "the bass drum, played with a foot pedal"], ["Snare drum", "a drum with rattling wires underneath"], ["Hi-hat", "two cymbals on a stand, opened and closed with a foot"]],
      [["How is the bass drum played on a drum kit?", "With a foot pedal", ["With a bow", "By shaking it", "By blowing"], "The right foot plays the kick pedal."],
       ["In a basic rock beat, the snare plays on beats...", "2 and 4", ["1 and 3", "Only 1", "Every eighth note"], "The backbeat."],
       ["What makes a snare drum rattle?", "Wires underneath", ["Rice inside", "Strings on top", "A spring"], "The snares are wires under the bottom head."]],
      [["Basic rock beat", "piano", "K+H:0.5 H:0.5 S+H:0.5 H:0.5 K+H:0.5 K+H:0.5 S+H:0.5 H:0.5 K+H:0.5 H:0.5 S+H:0.5 H:0.5 K+H:0.5 K+H:0.5 S+H:0.5 O:0.5", 110], ["A drum fill and crash", "piano", "S:0.25 S:0.25 S:0.25 S:0.25 T:0.25 T:0.25 T:0.25 T:0.25 K+Y:2", 110]]),
    lesson("Ukulele, banjo, mandolin and harmonica",
      "Many folk instruments are small, cheap and easy to carry, perfect for playing with friends.\n\n" +
      "The ukulele came to Hawaii from Portuguese immigrants in the 1880s. It has four nylon strings, usually tuned G C E A, and a sweet, happy sound. The banjo has a drum-like head that makes a bright, twangy sound; it grew from West African instruments brought to America by enslaved people, and it is central to bluegrass. The mandolin has eight strings in four pairs, tuned like a violin, and is played with fast tremolo picking.\n\n" +
      "The harmonica, or mouth organ, has a reed for each note. You blow and draw air to play, and you can bend notes for a bluesy cry.",
      "Ukulele is often said to mean jumping flea in Hawaiian, maybe from how fast players' fingers jump.",
      [["Ukulele", "a small four-string guitar-like instrument from Hawaii"], ["Banjo", "a stringed instrument with a drum-like head; roots in West Africa"], ["Mandolin", "an eight-string instrument tuned like a violin"], ["Harmonica", "a small mouth organ played by blowing and drawing"]],
      [["Where does the banjo have its roots?", "West Africa", ["Hawaii", "Japan", "Scotland"], "Enslaved Africans brought the instrument's ancestors to America."],
       ["How many strings does a ukulele usually have?", "Four", ["Six", "Eight", "Twelve"], "Usually tuned G C E A."],
       ["The mandolin is tuned like which instrument?", "Violin", ["Guitar", "Cello", "Harp"], "G D A E, in pairs."]],
      [["Ukulele", "ukulele", "G4+C4+E4+A4:2 G4 C5 E5 A4:2", 110], ["Banjo roll", "banjo", "G4:0.5 B4:0.5 D5:0.5 G4:0.5 B4:0.5 D5:0.5 G4:0.5 D5:0.5 G4:2", 140], ["Harmonica", "harmonica", "C4 E4 G4 A4 G4 E4 D4 C4:2", 100]], "instrument")
  ]),
  stage("Voices and Ensembles", [
    lesson("Voice types",
      "The voice is the oldest instrument. Air from the lungs makes the vocal folds in the throat vibrate, and the mouth and throat shape the sound into vowels and words.\n\n" +
      "Choirs use four main voice types. Soprano is the highest voice, usually women and children. Alto is the lower women's voice. Tenor is the higher men's voice. Bass is the lowest men's voice. These are called S A T B. In between, mezzo-soprano is a middle women's voice, and baritone is a middle men's voice.\n\n" +
      "Young boys sing in the treble range until their voices change in their teens.",
      "The highest note sung in a famous opera is in Mozart's Magic Flute: the Queen of the Night's aria goes up to a very high F!",
      [["Soprano", "the highest voice type"], ["Alto", "the lower women's voice"], ["Tenor", "the higher men's voice"], ["Bass voice", "the lowest men's voice"]],
      [["Which is the highest voice type?", "Soprano", ["Alto", "Tenor", "Bass"], "Sopranos sing the highest notes."],
       ["What does S A T B stand for?", "Soprano, alto, tenor, bass", ["Sing, act, tap, bow", "Saxophone, alto, trumpet, bass", "Slow, allegro, tempo, beat"], "The four choir voices."],
       ["A middle men's voice is called...", "Baritone", ["Mezzo-soprano", "Treble", "Soprano"], "Between tenor and bass."]],
      [["A soprano", "voice", "C5 E5 G5 C6:3", 90], ["A bass", "voice", "C3 G2 E2 C2:3", 90], ["A choir chord, S A T B", "choir", "C3+G3+E4+C5:4", 70]]),
    lesson("Singing and the choir",
      "Good singing starts with breathing. Singers breathe low, from the diaphragm, a muscle below the lungs, so the belly expands rather than the shoulders. Standing tall helps the air flow.\n\n" +
      "Singers warm up with humming, lip trills and scales. They work on pitch, tone, diction (clear words), and blending with others.\n\n" +
      "A choir sings in parts. A cappella means singing with no instruments at all, as in many gospel quartets, barbershop, and pop vocal groups. Many traditions have their own singing style, like yodeling in the Alps, throat singing in Mongolia and Tuva where one singer makes two notes at once, and the soaring melismas of gospel and R and B.",
      "A melisma is singing many notes on one syllable, like the long runs on Glo-o-o-o-ria.",
      [["Diaphragm", "the muscle below the lungs used for breath support"], ["A cappella", "singing with no instruments"], ["Diction", "pronouncing words clearly when singing"], ["Melisma", "many notes sung on one syllable"]],
      [["What does a cappella mean?", "Singing with no instruments", ["Singing very loudly", "Singing in Italian", "Singing alone"], "Voices only."],
       ["Where should singers breathe from?", "Low, from the diaphragm", ["High, by raising the shoulders", "Only through the nose", "They should not breathe"], "Low breaths give steady support."],
       ["Many notes sung on one syllable is called...", "A melisma", ["A cadence", "A tie", "A clef"], "Common in gospel and R and B."]],
      [["A melisma on one syllable", "voice", "G4:0.5 A4:0.5 B4:0.5 C5:0.5 B4:0.5 A4:0.5 G4:0.5 A4:0.5 G4:3", 100]]),
    lesson("Ensembles: from duos to orchestras",
      "An ensemble is any group of musicians performing together. A duo has two players, a trio three, a quartet four, a quintet five.\n\n" +
      "A string quartet has two violins, a viola and a cello. A symphony orchestra has about 60 to 100 players in four families, led by a conductor. A concert band uses woodwinds, brass and percussion, with no violins. A marching band plays while marching, at parades and football games. A jazz big band has saxophones, trumpets, trombones and a rhythm section of piano, bass and drums. A jazz combo is a small group, maybe three to six players. A rock band usually has guitars, bass, drums, keyboards and vocals. A choir is a group of singers.\n\n" +
      "Listening to each other is the most important skill in any ensemble.",
      "Conductors keep the beat with patterns: down, up for 2; down, out, up for 3; down, in, out, up for 4.",
      [["Ensemble", "a group of musicians performing together"], ["String quartet", "two violins, a viola and a cello"], ["Conductor", "the leader who keeps time and shapes the music"], ["Rhythm section", "the piano, guitar, bass and drums of a band"]],
      [["Which instruments are in a string quartet?", "Two violins, a viola and a cello", ["Four violins", "Violin, guitar, bass and drums", "Two cellos and two basses"], "The classic chamber group."],
       ["A group of five players is a...", "Quintet", ["Quartet", "Trio", "Sextet"], "Quin means five."],
       ["Which ensemble usually has no violins?", "Concert band", ["Symphony orchestra", "String quartet", "Chamber orchestra"], "Bands use winds, brass and percussion."]],
      [["A string quartet chord", "violin", "E5:4"], ["The cello under it", "cello", "C3:4"]])
  ])
]);

course("world", "World Music and Instruments", "Music and instruments of Africa, Latin America and the Caribbean, India, East Asia, Indonesia, the Middle East, Europe, and Indigenous peoples.", [
  stage("Africa and the Americas", [
    lesson("West African drumming and strings",
      "Africa has a huge variety of music, but rhythm is often at the heart. In West African drumming, several drummers play different repeating patterns that lock together, called polyrhythm, like two beats against three.\n\n" +
      "The djembe is a goblet-shaped drum played with bare hands, giving deep bass, middle tone and sharp slap sounds. The talking drum is squeezed under the arm to change its pitch, so it can copy the rises and falls of speech. The kora is a harp-lute with 21 strings, played by griots, musicians who keep history and stories alive through song. The mbira, or kalimba, from Zimbabwe, has metal tongues plucked with the thumbs.\n\n" +
      "West African music shaped blues, jazz, gospel, rock, samba, salsa and much more.",
      "A griot can remember and sing the history of families going back many generations.",
      [["Polyrhythm", "two or more different rhythms played at the same time"], ["Djembe", "a West African goblet drum played with the hands"], ["Kora", "a West African 21-string harp-lute"], ["Griot", "a West African musician and keeper of history"]],
      [["What is polyrhythm?", "Different rhythms played at the same time", ["One very fast rhythm", "Playing with no rhythm", "A slow song"], "Like two against three."],
       ["Which drum changes pitch when squeezed under the arm?", "Talking drum", ["Djembe", "Snare drum", "Timpani"], "It copies the tones of speech."],
       ["The mbira is played by...", "Plucking metal tongues with the thumbs", ["Bowing", "Blowing across a hole", "Hitting with sticks"], "Also called the kalimba."]],
      [["Two against three: a polyrhythm", "piano", "D+E:0.5 -:0.5 E:0.5 D:0.5 E:0.5 -:0.5 D+E:0.5 -:0.5 E:0.5 D:0.5 E:0.5 -:0.5", 100], ["Mbira (kalimba)", "kalimba", "C4:0.5 G4:0.5 E4:0.5 A4:0.5 D4:0.5 G4:0.5 C4:0.5 E4:0.5 G4:2", 120]], "world"),
    lesson("Latin America",
      "Latin American music blends Indigenous, African and European traditions.\n\n" +
      "From Cuba comes the clave rhythm, played on two wooden sticks called claves. The son clave pattern, three hits then two, is the backbone of salsa. Congas and bongos are hand drums, and maracas are shakers. From Brazil come samba, with its big carnival drum groups, and bossa nova, a soft jazz-like style with gentle guitar. Argentina gave the world the tango, with its accordion-like bandoneon. Mexico has mariachi bands with trumpets, violins and guitars.\n\n" +
      "In the Andes mountains, panpipes and the charango, a small ten-string guitar, play Indigenous melodies.",
      "The 3-2 son clave goes: one, two, three... four, five. Clap it: X..X..X...X.X...",
      [["Clave", "a key rhythm in Cuban music, played on two wooden sticks"], ["Samba", "a lively Brazilian dance music with big drum groups"], ["Tango", "a dramatic dance music from Argentina"], ["Mariachi", "a Mexican band with trumpets, violins and guitars"]],
      [["Which rhythm is the backbone of salsa?", "The son clave", ["The backbeat", "The waltz", "The shuffle"], "Three hits, then two."],
       ["Bossa nova comes from which country?", "Brazil", ["Argentina", "Cuba", "Mexico"], "A gentle style from the late 1950s."],
       ["Which country is the tango from?", "Argentina", ["Spain", "Brazil", "Peru"], "Buenos Aires is its home."]],
      [["The 3-2 son clave", "piano", "W:1.5 W:1.5 W:1 -:1 W W:2", 120], ["Clave with congas and maracas", "piano", "W+M:0.5 M:0.5 D+M:0.5 W+M:0.5 M:0.5 E+M:0.5 W+M:0.5 M:0.5 M:0.5 M:0.5 W+M:0.5 M:0.5 W+D:0.5 M:0.5 E:0.5 M:0.5", 110]]),
    lesson("The Caribbean: steelpan, calypso and reggae",
      "The steelpan was invented in Trinidad and Tobago in the 1930s and 40s, made from oil drums. The top is hammered into a bowl with many dented areas, each tuned to a note. Steel bands play at carnival with dozens of pans.\n\n" +
      "Calypso, also from Trinidad, has witty storytelling lyrics, and soca is its faster dance cousin. Jamaica gave the world ska, rocksteady and reggae. Reggae has a relaxed tempo, a heavy bass line, and the guitar chopping on the off-beats, called the skank. Bob Marley made reggae famous around the world.\n\n" +
      "Jamaican sound systems and DJs who talked over records helped give birth to hip-hop in New York.",
      "Steelpan players are called pannists. The steelpan is often called the only acoustic instrument invented in the 20th century.",
      [["Steelpan", "a tuned drum from Trinidad made from an oil drum"], ["Calypso", "a Trinidadian song style with witty lyrics"], ["Reggae", "a Jamaican style with off-beat guitar and heavy bass"]],
      [["Where was the steelpan invented?", "Trinidad and Tobago", ["Jamaica", "Cuba", "Brazil"], "In the 1930s and 40s."],
       ["What is the steelpan made from?", "An oil drum", ["A tree trunk", "A guitar", "A gourd"], "Hammered and tuned steel."],
       ["In reggae, the guitar usually plays on the...", "Off-beats", ["Downbeat only", "Every sixteenth note", "It never plays"], "The skank chops the off-beats."]],
      [["Steelpan", "steelpan", "C4:0.5 E4:0.5 G4:0.5 C5 A4:0.5 G4 E4:0.5 G4 C4:2", 120], ["A reggae off-beat groove", "piano", "K:0.5 C3+E4+G4:0.5 -:0.5 C3+E4+G4:0.5 S:0.5 C3+E4+G4:0.5 -:0.5 C3+E4+G4:0.5", 80]], "world")
  ]),
  stage("Asia", [
    lesson("India: raga and tala",
      "Indian classical music has two great traditions: Hindustani in the north and Carnatic in the south. It is built on two ideas.\n\n" +
      "A raga is a set of notes with its own rules, moods and favorite phrases, even a time of day when it should be played. A tala is a rhythmic cycle, like teental, 16 beats long. Performances often start slowly with no beat, called alap, exploring the raga, then add the drums and grow faster and more exciting. Much is improvised.\n\n" +
      "The sitar is a long-necked lute with movable frets and extra sympathetic strings that ring by themselves, giving a shimmering buzz. The tabla is a pair of hand drums. The tanpura plays a constant drone. Bollywood film music mixes these with pop and orchestral sounds.",
      "Ravi Shankar, a sitar master, played with the Beatles' George Harrison and brought Indian music to the world.",
      [["Raga", "a set of notes with rules and moods used in Indian music"], ["Tala", "a rhythmic cycle in Indian music"], ["Sitar", "an Indian long-necked lute with sympathetic strings"], ["Tabla", "a pair of Indian hand drums"]],
      [["What is a raga?", "A set of notes with its own rules and mood", ["A drum", "A dance", "A kind of harmony"], "Each raga has a personality."],
       ["What is a tala?", "A rhythmic cycle", ["A scale", "A string instrument", "A singer"], "Like teental, 16 beats."],
       ["Which instrument plays the constant drone?", "Tanpura", ["Tabla", "Sitar", "Flute"], "The drone holds the home note."]],
      [["Sitar", "sitar", "C4:2 Db4 E4 F4 G4:2 Ab4 B4 C5:3", 90], ["A drone with a melody", "sitar", "C3+G3:2 C4 Db4 E4 Db4 C4:3", 90]], "world"),
    lesson("China, Japan and Korea",
      "Chinese music often uses the pentatonic scale. The erhu is a two-string fiddle played with a bow trapped between its strings, with a voice-like, singing tone. The pipa is a pear-shaped lute plucked with fast fingers. The guzheng is a long zither with movable bridges; Korea's gayageum and Japan's koto are its relatives.\n\n" +
      "In Japan, the koto has 13 strings. The shakuhachi is a bamboo flute with a breathy sound, once played by Zen monks. Taiko drumming is powerful and theatrical, with huge drums and athletic players.\n\n" +
      "Chinese opera, Japanese gagaku court music, and Korean pansori storytelling song are all hundreds of years old. Today, K-pop and J-pop are popular around the world.",
      "Gagaku, the court music of Japan, is one of the oldest orchestral music traditions still played today, over a thousand years old.",
      [["Erhu", "a Chinese two-string bowed fiddle"], ["Koto", "a Japanese 13-string zither"], ["Taiko", "Japanese drumming with large drums"], ["Shakuhachi", "a Japanese bamboo flute"]],
      [["How many strings does the erhu have?", "Two", ["Six", "Thirteen", "Four"], "The bow passes between the two strings."],
       ["The koto comes from which country?", "Japan", ["China", "India", "Korea"], "Korea's gayageum and China's guzheng are relatives."],
       ["What is taiko?", "Japanese drumming", ["A Chinese opera", "A Korean flute", "An Indian scale"], "Big drums, big movements."]],
      [["Koto", "koto", "D4 E4 F4 A4 Bb4 A4 F4 E4 D4:2", 110], ["A pentatonic tune on flute", "flute", "C5 D5 E5 G5 A5 G5 E5 D5 C5:2", 110], ["Taiko drums", "piano", "D:0.5 D:0.5 D:1 D:0.5 D:0.5 T:1 D:0.5 T:0.5 D:0.5 T:0.5 D:2", 100]], "world"),
    lesson("Indonesia: gamelan",
      "A gamelan is an orchestra from Indonesia, especially the islands of Java and Bali. It is mostly bronze metallophones, instruments with metal bars or kettles struck with mallets, plus gongs, drums, flutes and voices.\n\n" +
      "The big gong marks the end of each long cycle, like the downbeat of a huge measure. Layers of instruments play the same core melody at different speeds: the low instruments slowly, the high ones fast. Balinese gamelan is famous for its fast, shimmering interlocking parts, where two players each play half of a rapid melody.\n\n" +
      "Gamelan uses its own tunings, slendro with five notes and pelog with seven, which do not match a piano. Each gamelan set is tuned to itself, so instruments are not swapped between sets.",
      "The composer Debussy heard a gamelan at the 1889 Paris World's Fair, and it changed his music forever.",
      [["Gamelan", "an Indonesian orchestra of bronze percussion"], ["Gong", "a large metal disc that marks the end of a cycle in gamelan"], ["Slendro and pelog", "the two tuning systems of gamelan"]],
      [["Where does gamelan come from?", "Indonesia", ["India", "Japan", "Ghana"], "Especially Java and Bali."],
       ["In gamelan, what does the big gong mark?", "The end of a cycle", ["The start of a song only", "A wrong note", "A change of singer"], "It is like a giant downbeat."],
       ["Which composer was inspired by gamelan?", "Claude Debussy", ["Louis Armstrong", "J. S. Bach", "John Philip Sousa"], "At the 1889 Paris World's Fair."]],
      [["A gamelan-like pattern on bells, ending with the gong", "bells", "C5:0.5 D5:0.5 E5:0.5 G5:0.5 A5:0.5 G5:0.5 E5:0.5 D5:0.5 C4:3", 120]])
  ]),
  stage("The Middle East, Europe and Indigenous Music", [
    lesson("The Middle East and North Africa",
      "Arabic, Persian and Turkish music use systems of melody called maqam in Arabic. A maqam is like a scale with its own mood and rules. Many maqams use quarter tones, notes between the piano keys, giving melodies a special flavor.\n\n" +
      "The oud is a fretless, pear-shaped lute, the ancestor of the European lute. The qanun is a zither plucked on the lap. The ney is an end-blown reed flute with a breathy, haunting sound. The darbuka, also called the doumbek, is a goblet drum with deep doum and sharp tek sounds.\n\n" +
      "Rhythmic patterns are called iqa, like maqsum: doum tek tek doum tek. Great singers like Umm Kulthum of Egypt filled concert halls for hours.",
      "The word lute comes from the Arabic al-oud, meaning the wood.",
      [["Maqam", "a system of melody used in Arabic music"], ["Quarter tone", "a note halfway between two piano keys"], ["Oud", "a fretless Middle Eastern lute"], ["Darbuka", "a goblet drum of the Middle East"]],
      [["What is a quarter tone?", "A note halfway between two piano keys", ["A quarter note", "A very loud note", "A note held four beats"], "Half of a half step."],
       ["The oud is the ancestor of which European instrument?", "Lute", ["Violin", "Trumpet", "Piano"], "Lute comes from al-oud."],
       ["What are the two main darbuka sounds called?", "Doum and tek", ["Boom and bap", "Ding and dong", "Tick and tock"], "Low doum, high tek."]],
      [["Maqsum rhythm on darbuka: doum tek tek doum tek", "piano", "D:1 E:0.5 E:1 D:0.5 E:1 D:1 E:0.5 E:1 D:0.5 E:1", 110], ["A melody in a harmonic-minor-like mode", "oboe", "D4 Eb4 F#4 G4 A4 Bb4 A4 G4 F#4 Eb4 D4:3", 110]]),
    lesson("Celtic and European folk",
      "Every part of Europe has its own folk music, passed down by ear for generations.\n\n" +
      "In Ireland and Scotland, Celtic music features the fiddle (a violin played in folk style), the tin whistle, the bodhran (a frame drum played with a small stick), uilleann pipes, and the Scottish Highland bagpipes, which have drones that hold steady notes under the melody. Dance tunes include jigs in 6/8 and reels in 4/4.\n\n" +
      "The accordion is loved in France, Italy, Germany and beyond, and in polka music. Russia has the balalaika, with its triangle body. Spain has flamenco, with fiery guitar, clapping called palmas, and dramatic singing. Scandinavia has the Hardanger fiddle with extra ringing strings.",
      "A drone is one note held under a melody. Bagpipes have three drones, so they sound like a whole band!",
      [["Fiddle", "a violin played in folk style"], ["Drone", "a long steady note held under a melody"], ["Bodhran", "an Irish frame drum"], ["Flamenco", "a Spanish style with guitar, clapping, singing and dance"]],
      [["What is a fiddle?", "A violin played in folk style", ["A small guitar", "A drum", "A flute"], "Same instrument, different style."],
       ["What is a drone?", "A steady note held under the melody", ["A very fast melody", "A kind of drum", "A wrong note"], "Bagpipes have drones."],
       ["Flamenco comes from which country?", "Spain", ["Ireland", "Russia", "Italy"], "Southern Spain, Andalusia."]],
      [["Bagpipes with their drone", "bagpipe", "A4 B4 C#5 D5 E5:2 F#5 E5 C#5 A4:2", 110], ["A fiddle reel", "violin", "G4:0.5 B4:0.5 D5:0.5 B4:0.5 G5:0.5 D5:0.5 B4:0.5 D5:0.5 C5:0.5 E5:0.5 A4:0.5 C5:0.5 B4:0.5 G4:0.5 A4:0.5 B4:0.5", 110], ["Accordion", "accordion", "C4+E4+G4:1 G3 C4+E4+G4:1 G3 B3+D4+G4:1 G3 C4+E4+G4:2", 120]], "world"),
    lesson("Indigenous music of the Americas and Oceania",
      "Indigenous peoples have rich musical traditions, often tied to ceremony, the land, and storytelling. Many songs belong to a nation, a family or a person, and should be shared only with permission.\n\n" +
      "Many Native American nations use the hand drum and big powwow drum, played by a group of singers sitting around it. The Native American flute, often cedar, has a gentle, breathy voice. Rattles made from gourds or turtle shells keep time.\n\n" +
      "The didgeridoo comes from Aboriginal peoples of northern Australia. It is a long tube, often a eucalyptus branch hollowed out by termites. Players use circular breathing, breathing in through the nose while pushing air out with the cheeks, to play without stopping. In Hawaii, chant called oli and dance called hula are sacred traditions, and the slack-key guitar style is beloved.",
      "Circular breathing lets didgeridoo players hold one sound for many minutes without stopping!",
      [["Powwow drum", "a large drum played by a group of singers around it"], ["Didgeridoo", "a long wooden tube played by Aboriginal Australians"], ["Circular breathing", "breathing in through the nose while still blowing out"]],
      [["Where does the didgeridoo come from?", "Northern Australia", ["Hawaii", "Peru", "Canada"], "From Aboriginal peoples."],
       ["What is circular breathing?", "Breathing in through the nose while still blowing out", ["Holding your breath", "Breathing in a circle while walking", "Breathing only through the mouth"], "It allows a sound that never stops."],
       ["How is a powwow drum usually played?", "By a group of singers sitting around it", ["By one person with a bow", "With the feet", "By blowing into it"], "The group is often also called the drum."]],
      [["Didgeridoo", "didgeridoo", "C3:8", 60], ["A gentle flute melody with a hand drum", "flute", "D+A4:2 D+C5:1 D+D5:1 D+C5:2 D+A4:2 D+G4:4", 70]], "world")
  ])
]);
