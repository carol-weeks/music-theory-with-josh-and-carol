// SPDX-License-Identifier: AGPL-3.0-or-later
// Music Theory With Josh & Carol: courses 11 to 13 (Music History, Popular Styles, Ear Training).
// Copyright (C) 2026 Carol and Josh (jhdrummer3).
"use strict";

course("history", "Music History", "From medieval chant to film and game music: the eras of classical music, their great composers, and what makes each sound special.", [
  stage("Early Music", [
    lesson("The Middle Ages",
      "The Medieval era lasted roughly from the year 500 to 1400. Much of the music we know from it was sung in churches. Gregorian chant is a single melody line, monophony, sung in Latin with a free, flowing rhythm and no instruments.\n\n" +
      "Hildegard of Bingen, a German abbess in the 1100s, was a composer, writer and scientist, and one of the first composers we know by name. A monk named Guido of Arezzo, around the year 1000, invented a way of naming notes that led to do re mi, and helped develop the staff.\n\n" +
      "Outside the church, traveling poet-musicians called troubadours sang songs of love and adventure, with instruments like the lute, the fiddle-like vielle, and the recorder. Later, composers began adding more voices, the start of polyphony.",
      "Guido named the notes ut re mi fa sol la from the first syllables of lines in a Latin hymn. Ut later became do.",
      [["Gregorian chant", "single-line Latin church singing of the Middle Ages"], ["Hildegard of Bingen", "a medieval abbess, composer and writer"], ["Troubadour", "a medieval traveling poet-musician"]],
      [["Gregorian chant has which texture?", "Monophony, one melody", ["Polyphony", "Homophony", "Heterophony"], "A single melody with no harmony."],
       ["Who was Hildegard of Bingen?", "A medieval abbess and composer", ["A Baroque violinist", "A jazz singer", "An opera star of the 1800s"], "She lived in the 1100s."],
       ["Which monk helped invent the system that became do re mi?", "Guido of Arezzo", ["Johann Sebastian Bach", "Antonio Vivaldi", "Francis of Assisi"], "Around the year 1000."]],
      [["A chant-like melody", "voice", "D4 F4 G4 A4:2 A4 G4 A4 C5 A4 G4 F4:2 E4 D4:4", 100], ["A medieval-style tune with drone", "bagpipe", "D4 E4 F4 E4 D4 C4 D4:2", 110]]),
    lesson("The Renaissance",
      "The Renaissance, about 1400 to 1600, was a time of rebirth in art and learning across Europe. Music became richer, with smooth polyphony: four, five or six voices weaving together, each equally important. Consonant thirds and sixths became common.\n\n" +
      "Josquin des Prez and Giovanni Pierluigi da Palestrina wrote beautiful masses and motets for church choirs. The madrigal was a popular song for several singers, often about love or nature, with word painting: music that illustrates the words, like rising notes on the word heaven.\n\n" +
      "The printing press made printed music available for the first time, so more people could learn and share songs. Instruments like the lute, viols, recorders and the sackbut, an early trombone, were popular.",
      "Word painting is fun to spot: composers made the music run on the word running, and sigh on the word sigh.",
      [["Renaissance", "the era from about 1400 to 1600"], ["Madrigal", "a Renaissance song for several voices"], ["Word painting", "music that illustrates the meaning of the words"], ["Palestrina", "a famous Renaissance composer of church music"]],
      [["About when was the Renaissance in music?", "1400 to 1600", ["1600 to 1750", "1750 to 1820", "1900 to 2000"], "Between the Middle Ages and the Baroque."],
       ["What is word painting?", "Music that illustrates the words", ["Painting on sheet music", "Writing lyrics in color", "A kind of chant"], "Like rising notes on the word heaven."],
       ["Which invention helped music spread in the Renaissance?", "The printing press", ["The radio", "The phonograph", "The piano"], "Printed music could be shared widely."]],
      [["Renaissance-style polyphony", "choir", "C4+G4 D4+F4 E4+G4 F4+A4 G4+B4 E4+C5:2 D4+B4 C4+C5:3", 90]]),
    lesson("The Baroque era",
      "The Baroque era, about 1600 to 1750, loved drama, decoration and contrast. Opera was born around 1600 in Italy. Composers used basso continuo: a bass line with chords, played by a harpsichord or organ with a cello or bassoon, under almost every piece.\n\n" +
      "Johann Sebastian Bach wrote amazing fugues, cantatas, and the Brandenburg Concertos. George Frideric Handel wrote Messiah, with its Hallelujah chorus. Antonio Vivaldi wrote The Four Seasons, violin concertos that paint spring, summer, autumn and winter. A concerto features a soloist with an orchestra.\n\n" +
      "Baroque music often has a steady, driving rhythm, and the melody is decorated with ornaments, such as the trill, a fast wobble between two notes.",
      "Bach had 20 children, and several became famous composers too!",
      [["Baroque", "the era from about 1600 to 1750"], ["Basso continuo", "a bass line with chords that accompanies Baroque music"], ["Concerto", "a piece for a soloist and orchestra"], ["Trill", "a fast alternation between two neighboring notes"]],
      [["Who wrote The Four Seasons?", "Antonio Vivaldi", ["J. S. Bach", "Mozart", "Handel"], "Four violin concertos."],
       ["Which work contains the Hallelujah chorus?", "Handel's Messiah", ["Bach's Brandenburg Concertos", "Vivaldi's Four Seasons", "Beethoven's Fifth"], "Handel, 1741."],
       ["What is basso continuo?", "A bass line with chords under the music", ["A very loud bass drum", "A kind of opera singer", "A fast tempo"], "Played by harpsichord with a low instrument."]],
      [["A Baroque-style harpsichord line with a trill", "harpsichord", "C5:0.5 D5:0.25 C5:0.25 D5:0.25 C5:0.25 B4:0.5 C5:0.5 G4:0.5 E4:0.5 G4:0.5 C5:2", 90], ["Basso continuo: bass and chords", "harpsichord", "C3+E4+G4 B2+D4+G4 A2+C4+E4 G2+B3+D4 F2+A3+C4 G2+B3+D4 C3+C4+E4:2", 100]])
  ]),
  stage("Classical and Romantic", [
    lesson("The Classical era",
      "The Classical era, about 1750 to 1820, valued balance, clarity and elegance. Melodies were tuneful, phrases were neat and even, and the harmony was simpler than in the Baroque. Homophony, a melody with accompaniment, became the main texture. The piano replaced the harpsichord.\n\n" +
      "Franz Joseph Haydn wrote over 100 symphonies and is called the father of the symphony and of the string quartet. Wolfgang Amadeus Mozart was a child prodigy who wrote operas, symphonies, concertos and more than 600 works. Ludwig van Beethoven began in the Classical style and then pushed into the Romantic.\n\n" +
      "The symphony, a large piece for orchestra, usually had four movements: fast, slow, a dance called a minuet, and a fast finale.",
      "Mozart was touring Europe and performing for kings and queens when he was only six years old.",
      [["Classical era", "the era from about 1750 to 1820"], ["Symphony", "a large orchestral piece, often in four movements"], ["Movement", "a complete section of a longer work"], ["Haydn", "the father of the symphony"]],
      [["Who is called the father of the symphony?", "Haydn", ["Bach", "Chopin", "Debussy"], "He wrote over 100 symphonies."],
       ["About when was the Classical era?", "1750 to 1820", ["1400 to 1600", "1600 to 1750", "1900 to 1950"], "After the Baroque."],
       ["A Classical symphony usually has how many movements?", "Four", ["One", "Two", "Ten"], "Fast, slow, minuet, fast."]],
      [["A Classical-style melody with Alberti bass", "piano", "C5+C3:0.5 G3:0.5 E3:0.5 G3:0.5 E5+C3:0.5 G3:0.5 E3:0.5 G3:0.5 G5+B2:0.5 G3:0.5 D3:0.5 G3:0.5 F5+B2:0.5 G3:0.5 D3:0.5 G3:0.5 E5+C3:2", 120]]),
    lesson("Beethoven and the Romantic era",
      "Beethoven's music grew bigger, stormier and more personal. His Fifth Symphony and Ninth Symphony, with its Ode to Joy finale for choir, changed what music could be. Amazingly, Beethoven began losing his hearing in his twenties, and was almost completely deaf when he wrote the Ninth.\n\n" +
      "The Romantic era, about 1820 to 1900, was all about emotion, imagination and nature. Orchestras grew larger, harmonies grew richer, and pieces grew longer. Frederic Chopin wrote poetic piano music. Franz Schubert wrote over 600 songs. Clara Schumann was a star pianist and composer. Peter Tchaikovsky wrote The Nutcracker and Swan Lake.\n\n" +
      "Program music tells a story or paints a picture without words, like a symphony about a journey or a storm.",
      "At the first performance of the Ninth Symphony, Beethoven could not hear the applause. A singer turned him around so he could see the cheering crowd.",
      [["Romantic era", "the era from about 1820 to 1900, focused on emotion"], ["Program music", "instrumental music that tells a story or paints a picture"], ["Beethoven", "the composer who bridged the Classical and Romantic eras"]],
      [["Which Beethoven symphony ends with Ode to Joy?", "The Ninth", ["The Fifth", "The First", "The Third"], "With choir and soloists."],
       ["What challenge did Beethoven face?", "He lost his hearing", ["He lost his sight", "He could not read music", "He never learned piano"], "He kept composing while deaf."],
       ["Who wrote The Nutcracker?", "Tchaikovsky", ["Chopin", "Schubert", "Bach"], "A famous ballet from 1892."]],
      [["Ode to Joy melody", "violin", "E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:0.5 D4:2", 120]]),
    lesson("Nationalism and opera",
      "In the late 1800s, many composers used the folk songs and dances of their own countries in their music. This is called nationalism. Antonin Dvorak of Czechia, Edvard Grieg of Norway, and the Russian composers known as the Mighty Handful all did this. Dvorak also visited America and encouraged composers there to use spirituals and Native American melodies.\n\n" +
      "Opera is a play that is sung, with orchestra, costumes and scenery. Italian composer Giuseppe Verdi wrote dramatic operas like Aida. German composer Richard Wagner wrote enormous operas, using a leitmotif, a short theme linked to each character or idea. Giacomo Puccini wrote emotional operas like La Boheme.\n\n" +
      "An aria is a song for one singer in an opera. Recitative is sung speech that moves the story along.",
      "Leitmotifs are used in many movie scores today: each hero or villain gets their own theme!",
      [["Nationalism", "using a country's folk music in classical works"], ["Opera", "a play that is sung, with orchestra"], ["Aria", "a solo song in an opera"], ["Leitmotif", "a short theme linked to a character or idea"]],
      [["What is an aria?", "A solo song in an opera", ["A kind of drum", "A dance", "A chord"], "Arias show a character's feelings."],
       ["Who used leitmotifs in huge operas?", "Richard Wagner", ["Mozart", "Vivaldi", "Haydn"], "Each character or idea had a theme."],
       ["What is nationalism in music?", "Using a country's folk music", ["Writing only national anthems", "Playing very loudly", "Banning foreign music"], "Composers celebrated their homelands."]],
      [["A folk-like tune in a Romantic style", "cello", "G3 B3 D4 E4:2 D4 B3 A3 G3:3", 90]])
  ]),
  stage("Modern Times", [
    lesson("Impressionism",
      "Around 1900, French composers like Claude Debussy and Maurice Ravel created a dreamy new sound called Impressionism, named after the painters like Monet who painted the impression of light.\n\n" +
      "Impressionist music blurs the edges. It uses the whole tone scale, pentatonic scales and modes, chords that float without needing to resolve, and lots of pedal on the piano. Instruments like the harp, flute and muted strings add shimmering colors. Titles often describe nature, like Debussy's Clair de lune, moonlight, and La mer, the sea.\n\n" +
      "Ravel's Bolero repeats one melody again and again, growing louder over about 15 minutes, as different instruments take turns.",
      "The whole tone scale has only whole steps. With no half steps, it has no home note, so it sounds like floating in a dream.",
      [["Impressionism", "a dreamy style of about 1900, focused on color and atmosphere"], ["Whole tone scale", "a scale made only of whole steps"], ["Debussy", "the leading French Impressionist composer"]],
      [["Who wrote Clair de lune?", "Debussy", ["Beethoven", "Bach", "Verdi"], "Clair de lune means moonlight."],
       ["Impressionism in music was named after...", "A style of painting", ["A kind of piano", "A city", "A dance"], "Painters like Monet."],
       ["The whole tone scale uses only...", "Whole steps", ["Half steps", "Fifths", "Black keys"], "Six whole steps fill the octave."]],
      [["The whole tone scale", "harp", "C4 D4 E4 F#4 G#4 A#4 C5:3", 140], ["Floating chords", "piano", "C4+E4+G4+B4+D5:3 D4+F#4+A4+C#5+E5:3 C4+E4+G4+B4+D5:4", 70]]),
    lesson("The 20th century and today",
      "The 1900s brought huge variety. Igor Stravinsky's ballet The Rite of Spring, in 1913, shocked audiences with pounding, irregular rhythms and harsh dissonance. Arnold Schoenberg invented the twelve-tone method, using all 12 notes equally so that no key is home, called atonality.\n\n" +
      "Aaron Copland created an open, American sound in works like Appalachian Spring. Florence Price became the first African American woman to have a symphony played by a major American orchestra, in 1933. George Gershwin mixed jazz and classical in Rhapsody in Blue.\n\n" +
      "Minimalism, from composers like Steve Reich and Philip Glass, builds music from short patterns repeated many times with slow, small changes. Today composers mix every style, along with electronics.",
      "Some people say the audience at The Rite of Spring premiere got so noisy that the dancers could barely hear the orchestra!",
      [["Atonality", "music with no home key"], ["Twelve-tone method", "Schoenberg's system using all 12 notes equally"], ["Minimalism", "music built from short repeated patterns that change slowly"]],
      [["Which ballet shocked audiences in 1913?", "The Rite of Spring", ["Swan Lake", "The Nutcracker", "Appalachian Spring"], "By Igor Stravinsky."],
       ["Who invented the twelve-tone method?", "Arnold Schoenberg", ["Aaron Copland", "Philip Glass", "Claude Debussy"], "No key is home."],
       ["Minimalism is built from...", "Short repeated patterns", ["Very long melodies", "No rhythm", "Only drums"], "Small changes over time."]],
      [["A minimalist pattern", "marimba", "E4:0.5 F#4:0.5 B4:0.5 C#5:0.5 D5:0.5 F#4:0.5 E4:0.5 C#5:0.5 B4:0.5 F#4:0.5 D5:0.5 C#5:0.5 E4:0.5 F#4:0.5 B4:0.5 C#5:0.5", 150]]),
    lesson("Film, TV and video game music",
      "Music in movies tells us how to feel. A film score is the music composed for a film. Composers use leitmotifs, big orchestras, synthesizers, and silence to build suspense, excitement, sadness and joy.\n\n" +
      "John Williams wrote famous scores full of heroic brass themes. Hans Zimmer blends orchestra and electronics for huge, powerful sounds. Underscore is background music the characters cannot hear, and diegetic music is music the characters can hear, like a radio in the scene.\n\n" +
      "Video game music has its own challenge: it must loop smoothly and change as you play. Early game music used simple chip sounds; Koji Kondo's music for Nintendo games became some of the most recognized music in the world. Today game soundtracks are played by full orchestras in concert halls.",
      "Two notes, low and creeping, alternating faster and faster, can make a whole audience afraid to go in the water.",
      [["Film score", "music composed for a film"], ["Underscore", "background music the characters cannot hear"], ["Diegetic music", "music the characters can hear, part of the story world"], ["Looping", "music that repeats smoothly, used in games"]],
      [["What is a film score?", "Music composed for a film", ["A movie review", "The number of tickets sold", "A list of actors"], "Composed to fit the story."],
       ["Music the characters can hear is called...", "Diegetic music", ["Underscore", "An overture", "A cadenza"], "Like a band playing in the scene."],
       ["Why must game music loop smoothly?", "Players can stay in one place for a long time", ["Games have no sound", "It saves paper", "It must be very short"], "The music repeats without a bump."]],
      [["Suspense: two low notes, faster and faster", "cello", "E2:2 F2:2 E2:1 F2:1 E2:0.5 F2:0.5 E2:0.5 F2:0.5 E2:0.25 F2:0.25 E2:0.25 F2:0.25 E2:0.25 F2:0.25 E2:0.25 F2:0.25 E2+Y:2", 90], ["A heroic brass theme", "trumpet", "G3:0.5 C4:1.5 G4:2 F4:0.333 E4:0.333 D4:0.334 C5:2 G4:2", 100], ["A looping chip-tune style melody", "synth", "C5:0.5 E5:0.5 G5:0.5 E5:0.5 F5:0.5 A5:0.5 G5:1 E5:0.5 C5:0.5 D5:0.5 B4:0.5 C5:2", 140]])
  ])
]);

course("styles", "Popular Styles", "Spirituals, gospel, blues and jazz; country, bluegrass and rock; R and B, soul, funk, hip-hop, pop, electronic, Latin pop and K-pop.", [
  stage("Roots: Spirituals, Blues and Jazz", [
    lesson("Spirituals and gospel",
      "Spirituals are religious folk songs created by enslaved African Americans. They combined African musical traditions, like call and response and strong rhythm, with Christian hymns and Bible stories. Songs like Swing Low, Sweet Chariot, Go Down Moses and Wade in the Water expressed faith, hope and longing for freedom. Some may have carried hidden messages about escape.\n\n" +
      "Gospel music grew from spirituals and hymns in the early 1900s in Black churches. Thomas A. Dorsey is called the father of gospel music, and Mahalia Jackson was its most famous voice. Gospel features powerful choirs, piano and Hammond organ, handclaps, and soaring solo singing.\n\n" +
      "Gospel singing style shaped soul, R and B, rock and pop singers ever since.",
      "The Fisk Jubilee Singers, students from Fisk University, toured the world from 1871 and made spirituals famous everywhere.",
      [["Spiritual", "a religious folk song created by enslaved African Americans"], ["Gospel", "joyful Christian music from Black churches, grown from spirituals"], ["Thomas A. Dorsey", "the father of gospel music"]],
      [["Who created spirituals?", "Enslaved African Americans", ["Medieval monks", "Viennese composers", "Rock bands"], "Blending African traditions and hymns."],
       ["Who is called the father of gospel music?", "Thomas A. Dorsey", ["Louis Armstrong", "Elvis Presley", "Ray Charles"], "He wrote Precious Lord, Take My Hand."],
       ["Which group made spirituals famous worldwide from 1871?", "The Fisk Jubilee Singers", ["The Beatles", "The Mormon Tabernacle Choir", "The Supremes"], "Students of Fisk University."]],
      [["A gospel-style chord progression on organ", "organ", "C3+C4+E4+G4:2 C3+Bb3+E4+G4:2 F3+A3+C4+F4:2 F3+Ab3+C4+F4:2 C3+C4+E4+G4:4", 80], ["A gospel choir Amen", "choir", "F3+A3+C4+F4:3 C3+G3+C4+E4:4", 70]]),
    lesson("The blues",
      "The blues was born in the Mississippi Delta and the American South around 1900, from African American work songs, field hollers and spirituals. Blues songs tell stories of hard times, love, and trouble, but singing them helps people feel better.\n\n" +
      "Most blues uses the 12-bar blues form: I I I I, IV IV I I, V IV I I. Lyrics often use an A A B pattern: a line, the line repeated, then an answering line. Blue notes, the bent flat 3rd, flat 5th and flat 7th, give the blues its crying sound, and the shuffle rhythm gives it swing.\n\n" +
      "Robert Johnson, Bessie Smith, Muddy Waters and B. B. King are blues legends. When blues players went north to Chicago and plugged in electric guitars, Chicago blues was born, and it led straight to rock and roll.",
      "B. B. King named his guitar Lucille, and played the same kind of guitar named Lucille for most of his life.",
      [["Blues", "an African American style with 12-bar form and blue notes"], ["A A B lyrics", "a line, the line repeated, and an answer"], ["Delta blues", "early acoustic blues from the Mississippi Delta"]],
      [["Where was the blues born?", "The American South, especially the Mississippi Delta", ["Vienna", "Liverpool", "Jamaica"], "Around 1900."],
       ["What lyric pattern does the blues often use?", "A A B", ["A B C D", "A B A B", "No pattern at all"], "A line, repeated, then answered."],
       ["Who named his guitar Lucille?", "B. B. King", ["Muddy Waters", "Chuck Berry", "Elvis Presley"], "The King of the Blues."]],
      [["A blues shuffle riff", "electric", "C3:0.667 E3:0.333 G3:0.667 A3:0.333 Bb3:0.667 A3:0.333 G3:0.667 E3:0.333", 100], ["A blues lick with the blue note", "guitar", "C4:0.5 Eb4:0.5 E4:0.5 G4:0.5 Bb4:0.5 G4:0.5 Gb4:0.5 F4:0.5 Eb4:0.5 C4:1.5", 100]]),
    lesson("Jazz",
      "Jazz was born in New Orleans around 1900, mixing blues, ragtime, brass band music and Caribbean rhythms. Its heart is improvisation: making up music on the spot. Jazz also uses swing rhythm, blue notes, and rich seventh chords.\n\n" +
      "Louis Armstrong, a trumpeter and singer, made the improvised solo the center of jazz. In the 1930s and 40s, swing big bands led by Duke Ellington and Count Basie filled dance halls. Ella Fitzgerald and Billie Holiday were legendary singers; Ella was famous for scat singing, improvising with nonsense syllables. In the 1940s, bebop, led by Charlie Parker and Dizzy Gillespie, was fast and complex. Miles Davis and John Coltrane later explored cool jazz, modal jazz, and more.\n\n" +
      "A typical jazz tune: everyone plays the melody, called the head, then players take turns improvising solos over the chords, and then the head returns.",
      "In scat singing, the voice becomes a horn: doo-bee-doo-bah! Ella Fitzgerald could scat as well as any trumpet player could solo.",
      [["Improvisation", "making up music on the spot"], ["Scat singing", "improvising with nonsense syllables instead of words"], ["Bebop", "fast, complex jazz of the 1940s"], ["Head", "the main melody of a jazz tune"]],
      [["Where was jazz born?", "New Orleans", ["New York", "Chicago", "Paris"], "Around 1900."],
       ["What is the heart of jazz?", "Improvisation", ["Reading every note exactly", "Only singing", "Very slow tempos"], "Making music up on the spot."],
       ["Scat singing uses...", "Nonsense syllables", ["Only Latin words", "No voice at all", "Spoken poetry"], "Like doo-bee-doo-bah."]],
      [["A swinging jazz line on saxophone", "saxophone", "C4:0.667 E4:0.333 G4:0.667 Bb4:0.333 A4:0.667 G4:0.333 E4:0.667 D4:0.333 C4:2", 140], ["Jazz chords: ii V I", "piano", "D3+F4+A4+C5:2 G2+F4+B4+E5:2 C3+E4+A4+D5:4", 90], ["Swing ride cymbal and walking bass", "bassguitar", "C3+O:1 E3+O:0.667 O:0.333 G3+O:1 A3+O:0.667 O:0.333 Bb3+O:1 A3+O:0.667 O:0.333 G3+O:1 E3+O:1", 140]])
  ]),
  stage("Country and Rock", [
    lesson("Country and bluegrass",
      "Country music grew from the folk songs of the rural American South and the Appalachian mountains, from British and Irish ballads, and from African American blues. Its home is Nashville, Tennessee. Country songs tell stories about everyday life, love, family, faith and home.\n\n" +
      "The Carter Family and Jimmie Rodgers made the first big country records in 1927. Hank Williams, Patsy Cline, Johnny Cash and Dolly Parton became legends. The steel guitar, with its sliding, crying sound, and the fiddle are signatures of country.\n\n" +
      "Bluegrass, created by Bill Monroe in the 1940s, is fast acoustic music with banjo, mandolin, fiddle, guitar and upright bass, with players taking quick turns soloing and singing in high, close harmony.",
      "Bluegrass is named after Bill Monroe's band, the Blue Grass Boys, named after his home state of Kentucky, the Bluegrass State.",
      [["Country music", "American music from rural Southern folk traditions, centered in Nashville"], ["Bluegrass", "fast acoustic music with banjo, mandolin and fiddle"], ["Steel guitar", "a guitar played with a sliding steel bar"]],
      [["Which city is the home of country music?", "Nashville", ["New Orleans", "Detroit", "Seattle"], "Nashville, Tennessee, Music City."],
       ["Who created bluegrass?", "Bill Monroe", ["Johnny Cash", "Dolly Parton", "Hank Williams"], "With his Blue Grass Boys."],
       ["Which instruments are central to bluegrass?", "Banjo, mandolin and fiddle", ["Synthesizer and drum machine", "Tuba and harp", "Sitar and tabla"], "All acoustic."]],
      [["A bluegrass banjo and fiddle", "banjo", "G4:0.5 D5:0.5 B4:0.5 G4:0.5 D5:0.5 B4:0.5 G4:0.5 D5:0.5 C5:0.5 E5:0.5 C5:0.5 A4:0.5 G4:2", 150], ["A country boom-chick bass and strum", "guitar", "G2 G3+B3+D4 D2 G3+B3+D4 C3 C4+E4+G4 G2 C4+E4+G4", 120]]),
    lesson("Rock and roll",
      "Rock and roll exploded in the 1950s, combining rhythm and blues, gospel, boogie-woogie piano and country. Its driving backbeat, electric guitar and youthful energy changed popular music forever.\n\n" +
      "Sister Rosetta Tharpe, a gospel singer and electric guitarist, is called the godmother of rock and roll. Chuck Berry's guitar riffs, Little Richard's wild piano and singing, Fats Domino, Buddy Holly, and Elvis Presley made rock and roll a worldwide craze.\n\n" +
      "In the 1960s, British bands like the Beatles and the Rolling Stones took rock in new directions, along with Jimi Hendrix, whose electric guitar playing amazed everyone. Many rock songs are built on the 12-bar blues.",
      "Sister Rosetta Tharpe was playing distorted electric guitar in the 1940s, before rock and roll even had a name!",
      [["Rock and roll", "1950s music combining R and B, gospel and country with a strong backbeat"], ["Riff", "a short repeated musical phrase, often on guitar"], ["Sister Rosetta Tharpe", "the godmother of rock and roll"]],
      [["When did rock and roll explode?", "The 1950s", ["The 1850s", "The 1920s", "The 1990s"], "Combining R and B, gospel and country."],
       ["Who is called the godmother of rock and roll?", "Sister Rosetta Tharpe", ["Patsy Cline", "Bessie Smith", "Madonna"], "A gospel guitarist and singer."],
       ["What is a riff?", "A short repeated phrase", ["A whole song", "A kind of drum", "A slow ballad"], "Riffs are catchy building blocks."]],
      [["A rock and roll guitar riff", "electric", "A2+E3:0.5 A2+E3:0.5 A2+F#3:0.5 A2+F#3:0.5 A2+G3:0.5 A2+G3:0.5 A2+F#3:0.5 A2+F#3:0.5", 150], ["Boogie-woogie piano", "piano", "C3:0.5 E3:0.5 G3:0.5 A3:0.5 Bb3:0.5 A3:0.5 G3:0.5 E3:0.5", 150]]),
    lesson("Rock grows up: metal, punk and alternative",
      "Rock split into many styles. Heavy metal, from bands like Black Sabbath in the 1970s, uses loud, distorted guitars, power chords, fast drumming and powerful vocals. Progressive rock wrote long, complex pieces with classical influences.\n\n" +
      "Punk rock, in the mid 1970s, went the other way: short, fast, loud, simple songs with three chords and do-it-yourself attitude. Grunge and alternative rock in the 1990s, like Nirvana, mixed punk energy with heavy guitars and personal lyrics. Christian rock and worship music grew too.\n\n" +
      "Rock bands usually have a lead singer, lead and rhythm guitars, bass, drums and sometimes keyboards. Rock has stayed one of the world's biggest kinds of music.",
      "Distortion was first discovered by accident, from broken or overloaded amplifiers. Guitarists loved the sound and kept it!",
      [["Heavy metal", "loud rock with distorted guitars and power chords"], ["Punk rock", "fast, short, simple, loud rock with do-it-yourself attitude"], ["Distortion", "a fuzzy, overdriven guitar sound"]],
      [["Which style is known for short, fast, simple songs?", "Punk rock", ["Progressive rock", "Opera", "Smooth jazz"], "Three chords and energy."],
       ["How was distortion first discovered?", "By accident, from overloaded amplifiers", ["In a science lab on purpose", "From a violin", "By Mozart"], "Players liked the sound."],
       ["Which band was a leader of 1990s grunge?", "Nirvana", ["The Beatles", "ABBA", "The Supremes"], "From Seattle."]],
      [["A heavy metal power chord riff", "electric", "E2+B2:0.5 E2+B2:0.5 G2+D3:0.5 E2+B2:0.5 A2+E3:1 G2+D3:0.5 Bb2+F3:0.5 A2+E3:2", 140], ["A fast punk beat", "piano", "K+H:0.5 S+H:0.5 K+H:0.5 S+H:0.5 K+H:0.5 S+H:0.5 K+H:0.5 S+H:0.5", 180]])
  ]),
  stage("Today's Sounds", [
    lesson("R and B, soul, funk and Motown",
      "Rhythm and blues, or R and B, began in the 1940s as Black popular dance music, with a strong beat, blues, and saxophones. In the 1960s, soul music mixed R and B with gospel's passion. Ray Charles, Aretha Franklin, the Queen of Soul, Otis Redding and Sam Cooke were soul giants.\n\n" +
      "Motown Records in Detroit, founded by Berry Gordy in 1959, created a polished sound and stars like Stevie Wonder, the Supremes, Marvin Gaye and the Jackson 5. Funk, led by James Brown, put the focus on the groove: tight syncopated bass lines, choppy guitar, horn hits, and the first beat of the bar, the one, hit hard.\n\n" +
      "Modern R and B blends soul with hip-hop beats and smooth, decorated singing.",
      "Stevie Wonder, blind since infancy, signed with Motown at age 11 and became one of the greatest musicians of all time.",
      [["R and B", "rhythm and blues; Black popular music since the 1940s"], ["Soul", "1960s music mixing R and B with gospel"], ["Funk", "groove-based music with syncopated bass and choppy guitar"], ["Motown", "the Detroit record label with a polished sound"]],
      [["Who is called the Queen of Soul?", "Aretha Franklin", ["Diana Ross", "Ella Fitzgerald", "Mahalia Jackson"], "Respect!"],
       ["Which city is Motown from?", "Detroit", ["Memphis", "Nashville", "Los Angeles"], "Motown means Motor Town."],
       ["Who is called the Godfather of Soul and led funk?", "James Brown", ["Stevie Wonder", "Marvin Gaye", "Ray Charles"], "He made the groove king."]],
      [["A funk groove", "bassguitar", "E2+K:0.5 E2:0.25 -:0.25 E3+S:0.25 -:0.25 G2:0.5 A2+K:0.25 A2:0.25 -:0.5 E3+S:0.25 D3:0.25 B2:0.5", 100], ["Choppy funk guitar", "electric", "E4+G4+B4:0.25 -:0.25 E4+G4+B4:0.25 -:0.75 E4+G4+B4:0.25 -:0.25 E4+G4+B4:0.25 E4+G4+B4:0.25 -:0.5", 100]]),
    lesson("Hip-hop and rap",
      "Hip-hop was born in the Bronx, New York, in the 1970s. DJ Kool Herc, a Jamaican-born DJ, played the break, the drum solo part of funk records, over and over using two turntables, and dancers danced to it. MCs began rhyming over the beats: that is rap.\n\n" +
      "Hip-hop culture has four elements: DJing, MCing or rapping, breakdancing, and graffiti art. Producers build beats by sampling, taking small pieces of other recordings, and by using drum machines like the Roland TR-808. Rappers use rhyme, rhythm, wordplay and storytelling, called flow.\n\n" +
      "From Grandmaster Flash and Run-DMC to Queen Latifah, Tupac, and today's stars, hip-hop has become one of the most popular music styles in the world.",
      "The 808 drum machine's deep, booming bass drum is heard in thousands of hip-hop songs.",
      [["Hip-hop", "a culture and music style born in the Bronx in the 1970s"], ["Sampling", "using small pieces of other recordings in new music"], ["Flow", "the rhythm and style of a rapper's delivery"], ["Break", "the drum solo section of a record"]],
      [["Where was hip-hop born?", "The Bronx, New York", ["Detroit", "Los Angeles", "London"], "In the 1970s."],
       ["What is sampling?", "Using pieces of other recordings", ["Tasting food", "Tuning a guitar", "Singing scales"], "Producers build beats from samples."],
       ["Which is one of the four elements of hip-hop culture?", "Breakdancing", ["Ballet", "Opera", "Marching"], "DJing, MCing, breakdancing and graffiti."]],
      [["A hip-hop beat", "piano", "K:0.75 K:0.25 S:1 -:0.5 K:0.5 K:0.5 S:0.5 H:0.5", 90], ["A boom-bap beat with keys", "piano", "K+A3+C4+E4:0.75 K:0.25 S+H:1 K+F3+A3+C4:0.5 K:0.5 S+H:1", 90]]),
    lesson("Pop, electronic, Latin pop and K-pop",
      "Pop means popular music: songs made to be catchy and enjoyed by many people. Pop borrows from every style. Pop songs usually use verse-chorus form, strong hooks, and polished production. Michael Jackson, the King of Pop, Madonna, Whitney Houston and many more topped charts around the world.\n\n" +
      "Electronic dance music, or EDM, grew from disco, Chicago house music and Detroit techno in the 1980s. It is made with synthesizers, drum machines and computers, usually around 120 to 130 BPM, with a build-up and a drop, when the full beat crashes back in.\n\n" +
      "Latin pop and reggaeton, from Puerto Rico and beyond, mix Latin rhythms with pop and hip-hop. K-pop from South Korea combines catchy songs, tight harmonies, rap, and spectacular dance routines.",
      "Disco's steady four-on-the-floor beat, a kick drum on every beat, is still the heartbeat of dance music today.",
      [["Pop music", "catchy popular music made for a wide audience"], ["EDM", "electronic dance music made with synthesizers and computers"], ["Four on the floor", "a kick drum on every beat"], ["The drop", "the moment in EDM when the full beat returns"]],
      [["What does EDM stand for?", "Electronic dance music", ["Every day music", "Early dance melody", "Electric drum machine"], "Made with electronics."],
       ["What is four on the floor?", "A kick drum on every beat", ["Four singers on stage", "A four-chord song", "A slow dance"], "From disco."],
       ["Which country is K-pop from?", "South Korea", ["Japan", "China", "Kenya"], "K stands for Korean."]],
      [["Four on the floor dance beat", "synth", "K+C3:0.5 H:0.5 K+C+C3:0.5 H:0.5 K+Eb3:0.5 H:0.5 K+C+G2:0.5 O:0.5", 124], ["A build-up and the drop", "synth", "W:0.5 W:0.5 W:0.5 W:0.5 W:0.25 W:0.25 W:0.25 W:0.25 W:0.25 W:0.25 W:0.25 W:0.25 K+Y+C3+C4+Eb4+G4:1 K:1 K+C3+C4+Eb4+G4:1 K:1", 124]])
  ])
]);

course("ear", "Ear Training", "Listening practice: high and low, same and different, melodic direction, intervals, chords, scales, meter, tempo, dynamics and instruments. Every quiz question here is something to hear.", [
  stage("High, Low and Same", [
    lesson("High or low?",
      "Ear training teaches your ears to notice what is happening in music. We start with the most basic skill: is a note higher or lower than another?\n\n" +
      "In this lesson, each question plays two notes. Listen carefully, then decide if the second note is higher or lower than the first. Some will be far apart and easy; some will be close together and tricky.\n\n" +
      "Tip: hum the first note in your head, then notice which way your voice would need to move to sing the second.",
      "Even trained musicians started here. Small steps make big ears!",
      [], [], [["Example: low, then high", "piano", "C4:1.5 G4:2", 80], ["Example: high, then low", "piano", "A4:1.5 D4:2", 80]], "highlow"),
    lesson("Same or different?",
      "Now listen for whether two notes are exactly the same, or different. This is the skill musicians use to tune their instruments and to sing in tune with others.\n\n" +
      "When notes are very close, they can be hard to tell apart. Listen to the whole sound, and let it ring in your mind.",
      "Singers in a choir listen like this all the time, to match the people beside them.",
      [], [], [["Example: the same note twice", "piano", "E4:1.5 E4:2", 80], ["Example: a half step apart", "piano", "E4:1.5 F4:2", 80]], "samediff"),
    lesson("Up, down or the same?",
      "A melody is many notes in a row. Here, you will hear five notes. Does the melody climb up, step down, or stay on one note?\n\n" +
      "Picture walking up or down stairs as you listen. This skill helps when learning songs by ear.",
      "When you learn songs by ear, always notice the direction first, then the distance.",
      [], [], [["Example: going up", "flute", "C5 D5 E5 F5 G5", 120], ["Example: going down", "flute", "G5 F5 E5 D5 C5", 120]], "direction")
  ]),
  stage("Intervals and Chords", [
    lesson("Seconds and thirds",
      "Seconds and thirds are small intervals that make up most melodies. A minor second is 1 half step, a major second 2, a minor third 3, and a major third 4.\n\n" +
      "A minor second sounds tense and close. A major second sounds like a normal step in a scale, like do to re. A minor third sounds a little sad. A major third sounds bright, like the first two notes of a major chord.",
      "Song helper: the major second starts Happy Birthday, and the major third starts Oh When the Saints.",
      [], [], [["Minor second", "piano", "C4:1.5 Db4:2", 90], ["Major second", "piano", "C4:1.5 D4:2", 90], ["Minor third", "piano", "C4:1.5 Eb4:2", 90], ["Major third", "piano", "C4:1.5 E4:2", 90]], "int1"),
    lesson("Fourths, fifths, sixths and octaves",
      "Bigger intervals have their own sound. The perfect fourth (5 half steps) sounds strong and open, like Here Comes the Bride. The perfect fifth (7) sounds hollow and powerful, like Twinkle Twinkle. The major sixth (9) sounds sweet and wide, like My Bonnie. The octave (12) sounds like the same note, higher.",
      "If two notes almost melt into one, it is probably an octave.",
      [], [], [["Perfect fourth", "piano", "C4:1.5 F4:2", 90], ["Perfect fifth", "piano", "C4:1.5 G4:2", 90], ["Major sixth", "piano", "C4:1.5 A4:2", 90], ["Octave", "piano", "C4:1.5 C5:2", 90]], "int2"),
    lesson("Major and minor chords",
      "Telling major and minor chords apart is one of the most useful ear skills. Major chords sound bright, happy and confident. Minor chords sound darker, sadder or more serious.\n\n" +
      "Each question plays the three notes of a chord one at a time, then all together. Then try the bonus: diminished chords sound tense and small, and augmented chords sound stretched and dreamy.",
      "If a chord makes you want to smile, it is probably major. If it makes you thoughtful, it is probably minor.",
      [], [], [["Major chord", "piano", "C4 E4 G4 C4+E4+G4:3", 110], ["Minor chord", "piano", "C4 Eb4 G4 C4+Eb4+G4:3", 110], ["Diminished chord", "piano", "C4 Eb4 Gb4 C4+Eb4+Gb4:3", 110], ["Augmented chord", "piano", "C4 E4 G#4 C4+E4+G#4:3", 110]], ["chord2", "chord2", "chord2", "chord4", "chord4"])
  ]),
  stage("Scales, Rhythm and Color", [
    lesson("Major or minor scale?",
      "Now listen to whole scales. A major scale sounds bright from start to finish. A natural minor scale sounds darker, especially on its third note.\n\n" +
      "Advanced practice also includes the pentatonic scale, with only five notes and no half steps, and the chromatic scale, which plays every half step.",
      "Listen especially to the third note of the scale. It decides major or minor.",
      [], [], [["Major scale", "piano", "C4 D4 E4 F4 G4 A4 B4 C5:2", 160], ["Natural minor scale", "piano", "C4 D4 Eb4 F4 G4 Ab4 Bb4 C5:2", 160]], "scale4"),
    lesson("How many beats in a bar?",
      "Music is grouped in beats. The first beat of each bar is usually the strongest. Each question here plays clicks, with a louder, higher click on beat one. Count the beats from one loud click to the next.\n\n" +
      "Two beats feels like a march, three beats like a waltz, and four beats like most pop songs. Then, try the bonus questions on tempo: fast or slow?",
      "Count out loud with the clicks: ONE two three, ONE two three.",
      [], [], [["Two beats: ONE two", "piano", "A W A W A W A W", 120], ["Three beats: ONE two three", "piano", "A W W A W W A W W", 120], ["Four beats: ONE two three four", "piano", "A W W W A W W W", 120]], ["meter", "meter", "meter", "tempo", "tempo"]),
    lesson("Which instrument is it?",
      "Each instrument has its own timbre, or tone color. In this lesson the app's synthesizer plays instruments, and you name them. Listen to the start of each note: a pluck, a breath, a bow, or a hammer. Listen to how long it rings, and to whether it is bright or mellow.\n\n" +
      "Plucked and struck sounds like the piano, guitar, harp and xylophone fade away. Blown and bowed sounds like the flute, clarinet, trumpet and violin can hold steady.",
      "Real instruments have even more color than these synthesizer versions. Listen to real recordings too!",
      [], [], [["Flute", "flute", "C4 E4 G4 C5:2", 100], ["Trumpet", "trumpet", "C4 E4 G4 C5:2", 100], ["Violin", "violin", "C4 E4 G4 C5:2", 100], ["Guitar", "guitar", "C4 E4 G4 C5:2", 100]], "instrument")
  ])
]);
