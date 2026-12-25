// SPDX-License-Identifier: AGPL-3.0-or-later
// Music Theory With Josh & Carol for Linux: GTK 3, run with GJS.
// Copyright (C) 2026 Carol and Josh (jhdrummer3).
// The courses, quizzes, matching game, study guide and sounds are shared with
// the phone, Windows and web app (in ../www).
imports.gi.versions.Gtk = "3.0";
imports.gi.versions.Gdk = "3.0";
imports.gi.versions.Atk = "1.0";
const { Gtk, Gdk, GLib, Gio, Atk } = imports.gi;
const Cairo = imports.cairo;
const System = imports.system;
let Gst = null;
try { imports.gi.versions.Gst = "1.0"; Gst = imports.gi.Gst; Gst.init(null); } catch (e) { Gst = null; }

const APP_ID = "org.sona.MusicTheory";
const HERE = GLib.path_get_dirname(System.programPath || System.programInvocationName);
const WWW = GLib.getenv("MUSIC_THEORY_WWW") || GLib.build_filenamev([HERE, "..", "www"]);
const SILENT = !!GLib.getenv("MUSIC_THEORY_SILENT");   // tests: no speech, no sound
function readText(path) { const [, bytes] = GLib.file_get_contents(path); return new TextDecoder().decode(bytes); }
const FILES = ["sounds.js", "theory.js", "courses1.js", "courses2.js", "courses3.js", "courses4.js", "gallery.js"];
const NS = (0, eval)(FILES.map(f => readText(GLib.build_filenamev([WWW, f]))).join("\n;\n") +
  "\n;({ GALLERY, courseGallery, galleryFor, galleryQuiz, VERSION, APP_NAME, COURSES, SK, HELP_TEXT, allLessons, findLesson, findStage, findCourse, nextLesson, paragraphs, lessonText, listenClip, lessonQuiz, stageQuiz, finalExam, makeRng, newProgress, fixProgress, recordQuiz, lessonDone, courseStats, courseSummary, nextUp, overall, badgeList, newBadges, matchSets, newMatch, matchPick, matchScore, studyNotes, scaleClip, chordClip, intervalClip, SCALES, CHORD_TYPES, INTERVALS, NOTE_NAMES, spokenNote, midiName, PASS })");
const NAME = NS.APP_NAME;

// ---- Settings and learners ---------------------------------------------------------------
const CONFIG_DIR = GLib.build_filenamev([GLib.get_user_config_dir(), "music-theory-with-josh-and-carol"]);
const PROFILES = GLib.build_filenamev([CONFIG_DIR, "learners.json"]);
const DEFAULTS = { speech: true, speakMenus: null, readLessons: null, rate: 165, sounds: true, effectsVolume: 80, examplesVolume: 100, instrument: "piano", large: false, contrast: false };
function loadStore() { try { const st = JSON.parse(readText(PROFILES)); st.users = st.users || {}; return st; } catch (e) { return { last: null, users: {} }; } }
function saveStore(st) { try { GLib.mkdir_with_parents(CONFIG_DIR, 0o700); GLib.file_set_contents(PROFILES, JSON.stringify(st, null, 1)); GLib.chmod(PROFILES, 0o600); return true; } catch (e) { return false; } }
function hashPin(pin, salt) { return GLib.compute_checksum_for_string(GLib.ChecksumType.SHA256, salt + ":" + pin, -1); }
let readerCache = null;
function screenReaderRunning() {
  if (readerCache !== null) return readerCache;
  try { const [, out] = GLib.spawn_command_line_sync("pgrep -f -i -c /linda-|orca"); readerCache = parseInt(new TextDecoder().decode(out), 10) > 0; } catch (e) { readerCache = false; }
  return readerCache;
}
function fillSettings(s) {
  s = s || {};
  for (const k in DEFAULTS) if (!(k in s)) s[k] = DEFAULTS[k];
  for (const k of Object.keys(s)) if (!(k in DEFAULTS)) delete s[k];
  // With a screen reader, it reads buttons and lessons itself; the app still speaks results.
  if (s.speakMenus === null) s.speakMenus = !screenReaderRunning();
  if (s.readLessons === null) s.readLessons = !screenReaderRunning();
  if (!NS.SK.INSTRUMENTS[s.instrument]) s.instrument = "piano";
  return s;
}

// ---- Speech and sound ---------------------------------------------------------------------
class Speaker {
  constructor() { this.pipe = null; this.proc = null; if (SILENT) return; try { this.proc = Gio.Subprocess.new(["python3", GLib.build_filenamev([HERE, "speak_helper.py"])], Gio.SubprocessFlags.STDIN_PIPE); this.pipe = this.proc.get_stdin_pipe(); } catch (e) { this.proc = null; } }
  send(line) { if (!this.pipe) return; try { this.pipe.write_all(new TextEncoder().encode(line + "\n"), null); } catch (e) { this.pipe = null; } }
  say(text, urgent, rate) { this.send("SAY " + Math.round(rate || 165) + " " + (urgent ? 1 : 0) + " 0 " + String(text).replace(/\s+/g, " ")); }
  stop() { this.send("STOP"); }
  close() { this.stop(); if (this.proc) this.proc.force_exit(); }
}
class Audio {
  constructor(settings) {
    this.settings = settings; this.playing = new Set(); this.clipBin = null;
    this.dir = GLib.build_filenamev([GLib.get_user_cache_dir(), "music-theory-with-josh-and-carol", "sounds-" + NS.VERSION]);
    this.ok = Gst !== null && Gst.ElementFactory.find("playbin") !== null && !SILENT;
    if (this.ok) { try { this.maker = Gio.Subprocess.new(["gjs", GLib.build_filenamev([HERE, "makesounds.js"]), this.dir, WWW], Gio.SubprocessFlags.NONE); } catch (e) { this.maker = null; } }
  }
  path(name) { return GLib.build_filenamev([this.dir, name + ".wav"]); }
  has(name) { return GLib.file_test(this.path(name), GLib.FileTest.EXISTS); }
  start(name, vol, track) {
    const pb = Gst.ElementFactory.make("playbin", null); if (!pb) return null;
    pb.set_property("uri", GLib.filename_to_uri(this.path(name), null)); pb.set_property("volume", Math.max(0, Math.min(1.5, vol)));
    const bus = pb.get_bus(); bus.add_signal_watch();
    bus.connect("message", (_b, msg) => { if (msg.type === Gst.MessageType.EOS || msg.type === Gst.MessageType.ERROR) { pb.set_state(Gst.State.NULL); bus.remove_signal_watch(); this.playing.delete(pb); if (this.clipBin === pb) this.clipBin = null; } });
    this.playing.add(pb); pb.set_state(Gst.State.PLAYING);
    return pb;
  }
  play(name, vol) {
    if (!this.ok || !this.settings.sounds || this.playing.size > 20 || !this.has(name)) return;
    this.start(name, (vol === undefined ? 1 : vol) * this.settings.effectsVolume / 100);
  }
  // A music example: made the first time it is needed (24-bit, 48 kHz, stereo), then kept.
  clip(spec) {
    if (!this.ok || !spec) return false;
    const name = "clip_" + NS.SK.clipKey(spec);
    if (!this.has(name)) { try { GLib.mkdir_with_parents(GLib.build_filenamev([this.dir]), 0o755); GLib.file_set_contents(this.path(name), NS.SK.wavBytes(NS.SK.makeClip(spec))); } catch (e) { return false; } }
    this.stopClip();
    this.clipBin = this.start(name, this.settings.examplesVolume / 100);
    try { const info = Gio.File.new_for_path(this.path(name)).query_info("standard::size", 0, null); return Math.max(0.3, (info.get_size() - 44) / 6 / NS.SK.SOUND_RATE); } catch (e) { return 2; }
  }
  stopClip() { if (this.clipBin) { this.clipBin.set_state(Gst.State.NULL); this.playing.delete(this.clipBin); this.clipBin = null; } }
  stopAll() { for (const pb of this.playing) pb.set_state(Gst.State.NULL); this.playing.clear(); if (this.maker) this.maker.force_exit(); }
}

// ---- The window --------------------------------------------------------------------------------
const TABS = [["courses", "_Courses"], ["match", "_Matching Game"], ["study", "S_tudy Guide"], ["lab", "Music _Lab"], ["progress", "My _Progress"], ["account", "Sign _In"], ["settings", "Setti_ngs"]];
const PIANO_KEYS = { a: 0, w: 1, s: 2, e: 3, d: 4, f: 5, t: 6, g: 7, y: 8, h: 9, u: 10, j: 11, k: 12 };
class Win {
  constructor(app) {
    this.store = loadStore(); this.user = null; this.signedIn = false;
    this.settings = fillSettings({}); this.guest = NS.newProgress();
    this.speaker = new Speaker(); this.audio = new Audio(this.settings);
    this.rng = NS.makeRng((Date.now() ^ 0x5eed) >>> 0);
    this.win = new Gtk.ApplicationWindow({ application: app, title: NAME, default_width: 1000, default_height: 760 });
    this.css = new Gtk.CssProvider();
    Gtk.StyleContext.add_provider_for_screen(Gdk.Screen.get_default(), this.css, Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION);
    const outer = new Gtk.Box({ orientation: Gtk.Orientation.VERTICAL });
    this.stack = new Gtk.Stack({ vexpand: true });
    this.status = new Gtk.Label({ label: "", wrap: true, xalign: 0, margin: 8, selectable: true });
    this.status.get_style_context().add_class("status");
    outer.pack_start(this.stack, true, true, 0); outer.pack_start(this.status, false, false, 0);
    this.win.add(outer);
    this.win.connect("key-press-event", (_w, ev) => this.onKey(ev));
    this.win.connect("set-focus", (_w, widget) => this.onFocus(widget));
    this.win.connect("delete-event", () => { this.quit(); return false; });
    this.labOctave = 4;
    this.applyStyle();
    this.signInPage(true);
    this.win.show_all();
  }
  // ---- helpers
  say(text, urgent) { if (!text) return; this.lastText = text; this.status.set_text(text); if (this.settings.speech) this.speaker.say(text, urgent, this.settings.rate); }
  name(widget, name, desc) {
    const acc = widget.get_accessible();
    if (acc) { if (name) Atk.Object.prototype.set_name.call(acc, name); if (desc) Atk.Object.prototype.set_description.call(acc, desc); }
    if (desc) widget.set_tooltip_text(desc);
    return widget;
  }
  button(label, fn, desc, spoken) {
    const b = Gtk.Button.new_with_mnemonic(label);
    b.connect("clicked", () => { this.audio.play("click", 0.5); fn(); });
    this.name(b, spoken || label.replace(/_/g, ""), desc);
    const l = b.get_child(); if (l instanceof Gtk.Label) { l.set_line_wrap(true); l.set_xalign(0); }
    return b;
  }
  label(text, cls) { const l = new Gtk.Label({ label: text, wrap: true, xalign: 0, selectable: false }); if (cls) l.get_style_context().add_class(cls); return l; }
  reading(text) { const l = new Gtk.Label({ label: text, wrap: true, xalign: 0, selectable: true, can_focus: true }); l.get_style_context().add_class("reading"); return l; }
  combo(labelText, items, active, onChange) {
    const box = new Gtk.Box({ spacing: 8 }), c = new Gtk.ComboBoxText(), l = Gtk.Label.new_with_mnemonic(labelText);
    items.forEach(it => c.append_text(it)); c.set_active(Math.max(0, active)); l.set_mnemonic_widget(c); this.name(c, labelText.replace(/_/g, "").replace(/:$/, ""));
    if (onChange) c.connect("changed", () => onChange(c.get_active()));
    box.pack_start(l, false, false, 0); box.pack_start(c, false, false, 0); return [box, c];
  }
  entry(labelText, secret) {
    const box = new Gtk.Box({ spacing: 8 }), e = new Gtk.Entry({ visibility: !secret }), l = Gtk.Label.new_with_mnemonic(labelText);
    l.set_mnemonic_widget(e); this.name(e, labelText.replace(/_/g, "").replace(/:$/, ""));
    box.pack_start(l, false, false, 0); box.pack_start(e, true, true, 0); return [box, e];
  }
  navBar(current) {
    const bar = new Gtk.FlowBox({ selection_mode: Gtk.SelectionMode.NONE, max_children_per_line: 7, min_children_per_line: 2 });
    TABS.forEach(([id, label], i) => {
      const b = this.button(label + (id === current ? " (open)" : ""), () => this.openTab(id), "Control+" + (i + 1), label.replace(/_/g, "") + " tab" + (id === current ? ", open" : ""));
      if (id === current) b.get_style_context().add_class("current");
      bar.add(b);
    });
    return bar;
  }
  page(id, title, widgets, focus, back, tab) {
    this.audio.stopClip(); this.stopTour();
    const old = this.stack.get_child_by_name(id); if (old) this.stack.remove(old);
    const box = new Gtk.Box({ orientation: Gtk.Orientation.VERTICAL, spacing: 8, margin: 18 });
    if (tab !== null && this.signedIn) box.pack_start(this.navBar(tab || ""), false, false, 0);
    const h = this.label(title, "title"); box.pack_start(h, false, false, 0);
    for (const w of widgets) if (w) box.pack_start(w, false, false, 0);
    const scroll = new Gtk.ScrolledWindow({ hscrollbar_policy: Gtk.PolicyType.NEVER }); scroll.add(box);
    this.stack.add_named(scroll, id); scroll.show_all(); this.stack.set_visible_child_name(id);
    this.pageId = id; this.backFn = back || null; this.win.set_title(title + " - " + NAME);
    if (focus) { this.quiet = true; focus.grab_focus(); this.quiet = false; }
  }
  onFocus(widget) {
    if (!widget || this.quiet || !this.settings.speech || !this.settings.speakMenus) return;
    const acc = widget.get_accessible(); let text = acc ? Atk.Object.prototype.get_name.call(acc) || "" : "";
    if (widget instanceof Gtk.CheckButton) text += widget.get_active() ? ", on" : ", off";
    if (widget instanceof Gtk.Scale) text += ", " + Math.round(widget.get_value());
    if (widget instanceof Gtk.Label && widget.get_selectable()) text = widget.get_text().slice(0, 300);
    const desc = acc ? Atk.Object.prototype.get_description.call(acc) : ""; if (desc && !(widget instanceof Gtk.Label)) text += ". " + desc;
    if (text) { this.audio.play("click", 0.3); this.speaker.say(text, true, this.settings.rate); }
  }
  applyStyle() {
    const size = this.settings.large ? 24 : 17;
    const colors = this.settings.contrast
      ? "window, scrolledwindow, viewport, box, label, flowbox, flowboxchild { background: #000; color: #fff; } button { background: #000; color: #ff0; border: 3px solid #ff0; } button:focus { background: #ff0; color: #000; } button label { background: transparent; color: inherit; } .current { border-width: 6px; }"
      : "window, viewport { background: #f4f0ff; } button { background: #ffffff; border: 2px solid #5b3fa8; border-radius: 12px; } button:focus { background: #e2d8ff; outline: 4px solid #1c71d8; } .current { background: #d9ccff; font-weight: bold; } .status { background: #e6defa; } .reading { background: #ffffff; padding: 12px; }";
    this.css.load_from_data(`* { font-size: ${size}px; } .title { font-size: ${size + 10}px; font-weight: bold; } .big { font-size: ${size + 4}px; font-weight: bold; } button { padding: 8px; } ${colors}`);
  }
  persist() { if (this.user) saveStore(this.store); }
  prog() { const u = this.user ? this.store.users[this.user] : null; if (!u) { this.guest = NS.fixProgress(this.guest); return this.guest; } u.progress = NS.fixProgress(u.progress); return u.progress; }
  celebrate(after) {
    const got = NS.newBadges(this.prog()); this.persist();
    if (!got.length) return "";
    GLib.timeout_add(GLib.PRIORITY_DEFAULT, 900, () => { this.audio.play("badge"); return false; });
    return " New badge" + (got.length > 1 ? "s" : "") + ": " + got.map(b => b.name).join(", ") + "!";
  }
  play(spec) { const d = this.audio.clip(spec); if (!d && !SILENT && this.settings.speech) this.say("Sound is not available on this computer.", true); return d; }
  playGallery(g) { const p = this.prog(); p.heard++; this.status.set_text(g.name + ". " + g.about); if (p.heard % 25 === 0) { const b = this.celebrate(); if (b) this.say(b.trim(), false); } else this.persist(); return this.play(g.clip); }
  openTab(id) {
    if (!this.signedIn) return;
    ({ courses: () => this.coursesPage(), match: () => this.matchMenu(), study: () => this.studyPage(), lab: () => this.labPage(), progress: () => this.progressPage(), account: () => this.accountPage(), settings: () => this.settingsPage() })[id]();
  }

  // ---- sign in
  signInPage(first) {
    this.signedIn = false;
    const names = Object.keys(this.store.users).sort((a, b) => (b === this.store.last) - (a === this.store.last) || a.localeCompare(b));
    const people = names.map(n => { const p = NS.fixProgress(this.store.users[n].progress), o = NS.overall(p); return this.button(n.replace(/_/g, "__"), () => this.signIn(n), (this.store.users[n].salt ? "Has a password. " : "") + o.done + " lessons done, " + o.points + " points", "Learn as " + n); });
    const fresh = this.button("_New learner", () => this.newProfilePage(), "Make a learner so your progress is saved");
    this.page("signin", "Welcome to " + NAME, [this.label(names.length ? "Who is learning today? Choose your name. Your lessons, quiz scores, badges, notes and settings are saved for you." : "Make a new learner to save your progress, or learn as a guest."),
      ...people, fresh, this.button("Learn as a _guest", () => this.useProfile(null), "Nothing is saved"), this.button("_Help", () => this.helpPage(() => this.signInPage())), this.button("_Quit", () => this.quit())], people[0] || fresh, null, null);
    this.audio.play("hello");
    this.say((first ? "Welcome to " + NAME + "! " : "") + "Who is learning today? Choose your name, make a new learner, or learn as a guest. Press F1 for help.", false);
  }
  signIn(name) {
    const u = this.store.users[name]; if (!u.salt) { this.useProfile(name); return; }
    const [box, e] = this.entry("_Password:", true);
    const ok = this.button("_Sign in", () => { if (hashPin(e.get_text(), u.salt) === u.hash) this.useProfile(name); else { this.audio.play("wrong"); this.say("That password is not right. Try again.", true); e.set_text(""); e.grab_focus(); } });
    e.connect("activate", () => ok.clicked());
    this.page("password", "Password for " + name, [box, ok, this.button("_Back", () => this.signInPage())], e, () => this.signInPage(), null);
    this.say("Type the password for " + name + ", then press Enter.", true);
  }
  newProfilePage(keepGuest) {
    const [nb, name] = this.entry("_Name:", false), [pb, pin] = this.entry("_Password (you can leave it empty):", true), [pb2, pin2] = this.entry("_Type the password again:", true);
    const make = this.button("_Make my learner", () => {
      const n = name.get_text().trim(); let err = "";
      if (!n) err = "Type your name first."; else if (n.length > 30) err = "Use a shorter name, 30 letters or fewer.";
      else if (Object.keys(this.store.users).some(k => k.toLowerCase() === n.toLowerCase())) err = "There is already a learner called " + n + ".";
      else if (pin.get_text() !== pin2.get_text()) err = "The two passwords are not the same.";
      if (err) { this.audio.play("wrong"); this.say(err, true); return; }
      const salt = pin.get_text() ? GLib.uuid_string_random() : "";
      this.store.users[n] = { salt: salt, hash: salt ? hashPin(pin.get_text(), salt) : "", settings: fillSettings({}), progress: keepGuest && !this.user ? this.guest : NS.newProgress() };
      if (!saveStore(this.store)) this.say("Your learner could not be saved to disk.", true);
      this.useProfile(n, true);
    });
    name.connect("activate", () => pin.grab_focus());
    this.page("newprofile", "New learner", [nb, pb, pb2, make, this.button("_Back", () => (this.signedIn ? this.accountPage() : this.signInPage()))], name, () => (this.signedIn ? this.accountPage() : this.signInPage()), null);
    this.say("Make a new learner. Type your name. A password is only needed if you want one. Then press Make my learner.", true);
  }
  useProfile(name, fresh) {
    this.user = name; this.signedIn = true;
    if (name) { const u = this.store.users[name]; u.settings = fillSettings(u.settings); u.progress = NS.fixProgress(u.progress); this.settings = u.settings; this.store.last = name; saveStore(this.store); }
    else { this.settings = fillSettings({}); this.guest = NS.newProgress(); }
    this.audio.settings = this.settings; this.applyStyle();
    this.coursesPage(name ? (fresh ? "Welcome, " + name + "! Josh and Carol are happy you are here." : "Welcome back, " + name + "!") : "Hi, guest! Your progress will not be saved. Choose Sign In to make a learner.");
  }

  // ---- courses
  coursesPage(greet) {
    const p = this.prog(), o = NS.overall(p);
    const items = NS.COURSES.map((c, i) => this.button((i + 1) + ". " + c.title + ": " + NS.courseStats(p, c).percent + " percent", () => this.coursePage(c), c.about));
    this.page("courses", "Courses", [this.label(o.done + " of " + o.lessons + " lessons done. " + o.points + " points. " + p.badges.length + " badges.", "big"), ...items], items[0], null, "courses");
    this.say((greet ? greet + " " : "") + "Courses. " + NS.COURSES.length + " courses, each with 3 stages of lessons and quizzes. " + o.done + " of " + o.lessons + " lessons done. Choose a course.", true);
  }
  coursePage(c) {
    const p = this.prog(), up = NS.nextUp(p, c), items = [this.label(c.about), this.label(NS.courseSummary(p, c), "big")];
    let first = null;
    if (up) { first = this.button("_Continue: " + (up.lesson ? up.lesson.title : up.stage ? "Stage quiz: " + up.stage.title : "Final test"), () => (up.lesson ? this.lessonPage(up.lesson) : up.stage ? this.startQuiz("stage", up.stage) : this.startQuiz("final", c))); items.push(first); }
    c.stages.forEach(s => { const done = s.lessons.filter(l => NS.lessonDone(p, l.id)).length, b = this.button("Stage " + s.number + ": " + s.title + ". " + done + " of 3 lessons" + (p.stages[s.id] ? ", quiz best " + p.stages[s.id] + " percent" : ""), () => this.stagePage(s)); items.push(b); first = first || b; });
    items.push(this.button("_Final test for " + c.title + (p.finals[c.id] ? ", best " + p.finals[c.id] + " percent" : ""), () => this.startQuiz("final", c), "15 questions from the whole course"));
    items.push(this.button("Sound Ga_llery: " + NS.courseGallery(c).length + " sounds of " + c.title, () => this.galleryPage(c), "Hear each instrument or kind of music, named"));
    items.push(this.button("Study _guide for this course", () => this.studyCoursePage(c)), this.button("_Back to courses", () => this.coursesPage()));
    this.page("course", c.title, items, first, () => this.coursesPage(), "courses");
    this.say(c.title + ". " + NS.courseSummary(p, c) + "." + (up ? " Choose Continue to go on where you left off." : " You finished this course!"), true);
  }
  stagePage(s) {
    const p = this.prog(), items = [];
    s.lessons.forEach(l => items.push(this.button("Lesson " + l.number + ": " + l.title + (NS.lessonDone(p, l.id) ? ", done, best " + p.lessons[l.id] + " percent" : p.lessons[l.id] ? ", quiz best " + p.lessons[l.id] + " percent" : p.read[l.id] ? ", read" : ""), () => this.lessonPage(l))));
    items.push(this.button("Stage _quiz: " + s.title + (p.stages[s.id] ? ", best " + p.stages[s.id] + " percent" : ""), () => this.startQuiz("stage", s), "Up to 10 questions from all 3 lessons"));
    items.push(this.button("_Back to " + s.course.title, () => this.coursePage(s.course)));
    this.page("stage", s.course.title + ", stage " + s.number + ": " + s.title, items, items[0], () => this.coursePage(s.course), "courses");
    this.say("Stage " + s.number + ": " + s.title + ". Three lessons and a stage quiz.", true);
  }
  lessonPage(l) {
    const p = this.prog(); p.read[l.id] = true; this.persist();
    const text = NS.lessonText(l), body = this.reading(text);
    this.name(body, l.title, "Lesson text");
    const items = [this.label(l.course.title + ", stage " + l.stage.number + ", lesson " + l.number + " of 3. With " + l.who + ".")];
    items.push(body);
    const gs = NS.galleryFor(l);
    if (l.listen.length || gs.length) { items.push(this.label("Listen:", "big")); l.listen.forEach(li => items.push(this.button("Listen: " + li[0], () => this.play(NS.listenClip(li)), "Plays a music example"))); gs.forEach(g => items.push(this.button("Listen: " + g.name, () => this.playGallery(g), g.about))); }
    if (l.terms.length) items.push(this.label("Words to know: " + l.terms.map(t => t[0]).join(", ") + "."));
    const quiz = this.button("Take the lesson _quiz", () => this.startQuiz("lesson", l), "Pass with 60 percent to finish the lesson");
    items.push(quiz, this.button("_Read aloud", () => this.say(l.title + ". " + text, true)), this.button("_Stop reading", () => this.speaker.stop()),
      this.button("Study _notes for this lesson", () => this.studyLessonPage(l, () => this.lessonPage(l))));
    const nx = NS.nextLesson(l); if (nx) items.push(this.button("Ne_xt lesson: " + nx.title, () => this.lessonPage(nx)));
    items.push(this.button("_Back to stage " + l.stage.number, () => this.stagePage(l.stage)));
    this.page("lesson", l.title, items, this.settings.readLessons ? quiz : body, () => this.stagePage(l.stage), "courses");
    this.audio.play("page", 0.6);
    if (this.settings.readLessons) this.say(l.title + ". " + text + " " + (l.listen.length || gs.length ? "Press the Listen buttons to hear the examples. " : "") + "Then take the lesson quiz.", true);
    else this.say(l.title + ". The lesson text has focus. Read it with your screen reader, or press Read aloud.", true);
  }

  // ---- quizzes
  startQuiz(kind, obj) {
    const qs = kind === "lesson" ? NS.lessonQuiz(obj, this.rng) : kind === "stage" ? NS.stageQuiz(obj, this.rng) : kind === "gallery" ? NS.galleryQuiz(obj, this.rng, 10) : NS.finalExam(obj, this.rng);
    const title = kind === "lesson" ? "Lesson quiz: " + obj.title : kind === "stage" ? "Stage quiz: " + obj.title : kind === "gallery" ? "Name That Sound: " + obj.title : "Final test: " + obj.title;
    const back = kind === "lesson" ? () => this.lessonPage(obj) : kind === "stage" ? () => this.stagePage(obj) : kind === "gallery" ? () => this.galleryPage(obj) : () => this.coursePage(obj);
    this.quiz = { kind: kind, obj: obj, id: obj.id, title: title, qs: qs, i: 0, right: 0, streak: 0, back: back };
    this.questionPage(true);
  }
  questionPage(first) {
    const z = this.quiz, q = z.qs[z.i], items = [this.label("Question " + (z.i + 1) + " of " + z.qs.length + ". " + z.right + " right so far.")];
    const ql = this.reading(q.q); items.push(ql);
    let focus = null;
    if (q.clip) { focus = this.button("_Play the sound", () => this.play(q.clip), "Listen, then answer"); items.push(focus); }
    q.choices.forEach((c, i) => { const b = this.button((i + 1) + ". " + c, () => this.answer(c), null, c); items.push(b); focus = focus || b; });
    items.push(this.button("_Leave the quiz", () => z.back(), "Your answers so far are not saved"));
    this.page("quiz", z.title, items, focus, () => z.back(), "courses");
    this.say((first ? z.title + ". " + z.qs.length + " questions. " : "") + "Question " + (z.i + 1) + ". " + q.q + (q.clip ? " Press Play the sound first." : "") + " Choices: " + q.choices.join("; ") + ".", true);
  }
  answer(choice) {
    const z = this.quiz, q = z.qs[z.i], right = choice === q.answer, p = this.prog();
    let extra = "";
    if (right) { z.right++; z.streak++; if (q.ear) p.earRight++; if (z.streak > p.bestStreak) p.bestStreak = z.streak; this.audio.play(z.streak > 0 && z.streak % 3 === 0 ? "streak" : "right"); if (z.streak % 3 === 0) extra = " " + z.streak + " in a row!"; }
    else { z.streak = 0; this.audio.play("wrong"); }
    const text = (right ? "Right!" + extra : "Not quite. The answer is " + q.answer + ".") + " " + q.why;
    const last = z.i + 1 >= z.qs.length;
    const next = this.button(last ? "_See my score" : "_Next question", () => { if (last) this.quizDone(); else { z.i++; this.questionPage(false); } });
    const items = [this.label("Question " + (z.i + 1) + " of " + z.qs.length + ": " + q.q), this.reading(text), next];
    if (q.clip) items.push(this.button("_Play the sound again", () => this.play(q.clip)));
    this.page("quiz", z.title, items, next, () => z.back(), "courses");
    this.say(text, true);
  }
  quizDone() {
    const z = this.quiz, p = this.prog(), r = NS.recordQuiz(p, z.kind, z.id, z.right, z.qs.length);
    const badge = this.celebrate();
    this.audio.play(r.passed ? "fanfare" : "page");
    if (r.stars) GLib.timeout_add(GLib.PRIORITY_DEFAULT, 2300, () => { this.audio.play("star"); return false; });
    let text = "You got " + z.right + " of " + z.qs.length + " right: " + r.pct + " percent. " + (r.stars ? r.stars + " star" + (r.stars > 1 ? "s" : "") + "! " : "") +
      (r.passed ? (z.kind === "lesson" ? "Lesson finished! Your study notes are ready in the Study Guide." : z.kind === "stage" ? "Stage passed!" : z.kind === "gallery" ? "Great listening!" : "You passed the final test. Congratulations, graduate!") : "You need 60 percent to pass. Try again; you can do it!") +
      (r.better ? " A new best!" : "") + badge + (this.user ? " Saved." : "");
    const items = [this.reading(text)];
    let focus;
    if (z.kind === "lesson") {
      const nx = NS.nextLesson(z.obj);
      if (r.passed) { focus = this.button("Study _notes for this lesson", () => this.studyLessonPage(z.obj, () => this.lessonPage(z.obj))); items.push(focus); if (nx) items.push(this.button("Ne_xt lesson: " + nx.title, () => this.lessonPage(nx))); else items.push(this.button("Stage _quiz: " + z.obj.stage.title, () => this.startQuiz("stage", z.obj.stage))); }
      if (z.obj.number === 3 && r.passed && nx) items.push(this.button("Stage _quiz: " + z.obj.stage.title, () => this.startQuiz("stage", z.obj.stage)));
      items.push(this.button("_Try the quiz again", () => this.startQuiz("lesson", z.obj)), this.button("Back to the _lesson", () => this.lessonPage(z.obj)));
    } else if (z.kind === "stage") {
      const c = z.obj.course, nextStage = c.stages[z.obj.number];
      if (r.passed) { focus = nextStage ? this.button("Start stage " + nextStage.number + ": " + nextStage.title, () => this.stagePage(nextStage)) : this.button("Take the _final test", () => this.startQuiz("final", c)); items.push(focus); }
      items.push(this.button("_Try the quiz again", () => this.startQuiz("stage", z.obj)), this.button("_Back to the stage", () => this.stagePage(z.obj)));
    } else if (z.kind === "gallery") items.push(this.button("_Try again", () => this.startQuiz("gallery", z.obj)), this.button("_Back to the Sound Gallery", () => this.galleryPage(z.obj)));
    else items.push(this.button("_Try again", () => this.startQuiz("final", z.obj)), this.button("_Back to the course", () => this.coursePage(z.obj)));
    focus = focus || items[1];
    this.page("result", "Your score", items, focus, () => z.back(), "courses");
    this.say(text, true);
  }

  // ---- sound gallery
  galleryPage(c) {
    const p = this.prog(), g = NS.courseGallery(c);
    const tour = this.button("Play _all, with names", () => this.startTour(c, 0), "Says each name, then plays its sound. Escape stops.");
    const items = [this.label("Each button plays one sound of " + c.title + " and says what to listen for."), tour, this.button("S_top", () => { this.stopTour(); this.audio.stopClip(); this.speaker.stop(); this.say("Stopped.", true); }),
      this.button("_Name That Sound quiz" + (p.gallery[c.id] !== undefined ? ", best " + p.gallery[c.id] + " percent" : ""), () => this.startQuiz("gallery", c), "10 sounds: choose what each one is")];
    g.forEach((it, i) => items.push(this.button((i + 1) + ". " + it.name, () => this.playGallery(it), it.about, it.name + ". " + it.about)));
    items.push(this.button("Match the _sounds", () => this.matchPage({ id: "gallery-" + c.id, title: "Sounds: " + c.title })), this.button("_Back to " + c.title, () => this.coursePage(c)));
    this.page("gallery", "Sound Gallery: " + c.title, items, tour, () => this.coursePage(c), "courses");
    this.say("Sound Gallery for " + c.title + ". " + g.length + " sounds. Choose a sound to hear it, play them all with their names, or take the Name That Sound quiz.", true);
  }
  startTour(c, i) {
    const g = NS.courseGallery(c); this.stopTour(); if (i >= g.length) { this.say("That was every sound of " + c.title + ".", true); return; }
    const it = g[i], id = ++this.tourId;
    this.say((i + 1) + ". " + it.name + ".", true);
    const wait = this.settings.speech ? Math.round(700 + 60 * it.name.length * 165 / this.settings.rate) : 300;
    this.tourTimer = GLib.timeout_add(GLib.PRIORITY_DEFAULT, wait, () => {
      this.tourTimer = 0; if (id !== this.tourId) return false;
      const d = this.playGallery(it) || 2;
      this.tourTimer = GLib.timeout_add(GLib.PRIORITY_DEFAULT, Math.round(d * 1000) + 700, () => { this.tourTimer = 0; if (id === this.tourId) this.startTour(c, i + 1); return false; });
      return false;
    });
  }
  stopTour() { this.tourId = (this.tourId || 0) + 1; if (this.tourTimer) { GLib.source_remove(this.tourTimer); this.tourTimer = 0; } }

  // ---- matching game
  matchMenu() {
    const p = this.prog(), items = [this.label("Match each item in the first list with its partner in the second list. Words sets match music words to their meanings. Sound sets match a sound to its name.")];
    NS.matchSets().forEach(s => items.push(this.button(s.title + (p.match[s.id] !== undefined ? ", best score " + p.match[s.id] : ""), () => this.matchPage(s))));
    this.page("matchmenu", "Matching Game", items, items[1], () => this.coursesPage(), "match");
    this.say("Matching Game. Choose a set. " + p.matchWins + " games won so far.", true);
  }
  matchPage(set) {
    const m = NS.newMatch(set.id, this.rng); this.match = m;
    const leftBtns = [], rightBtns = [];
    const label = (side, i) => { const c = m[side][i]; return c.label + (m.matched[c.pair] !== undefined ? " (matched)" : m.chosen && m.chosen.side === side && m.chosen.i === i ? " (chosen)" : ""); };
    const refresh = () => { leftBtns.forEach((b, i) => { b.set_label(label("left", i)); this.name(b, label("left", i)); }); rightBtns.forEach((b, i) => { b.set_label(label("right", i)); this.name(b, label("right", i)); }); };
    const pickIt = (side, i) => {
      const res = NS.matchPick(m, side, i);
      if (res.clip) this.play(res.clip);
      if (!res.clip || res.sound !== "flip") this.audio.play(res.sound);
      refresh();
      let text = res.say;
      if (m.done) { const p = this.prog(), score = NS.matchScore(m); p.matchWins++; p.points += 5; if (p.match[set.id] === undefined || score > p.match[set.id]) p.match[set.id] = score; text += " Score " + score + "." + this.celebrate() + (this.user ? " Saved." : ""); again.grab_focus(); }
      this.say(text, true);
    };
    m.left.forEach((c, i) => { const b = new Gtk.Button({ label: c.label }); b.connect("clicked", () => pickIt("left", i)); this.name(b, c.label); leftBtns.push(b); });
    m.right.forEach((c, i) => { const b = new Gtk.Button({ label: c.label }); b.get_child().set_line_wrap(true); b.connect("clicked", () => pickIt("right", i)); this.name(b, c.label); rightBtns.push(b); });
    const again = this.button("_Play again", () => this.matchPage(set)), back = this.button("_Back to the sets", () => this.matchMenu());
    this.page("match", "Matching: " + set.title, [this.label("First list" + (m.sound ? ": sounds. Choosing one plays it." : ": words."), "big"), ...leftBtns, this.label("Second list: " + (m.sound ? "names." : "meanings."), "big"), ...rightBtns, again, back], leftBtns[0], () => this.matchMenu(), "match");
    this.say("Matching " + set.title + ". " + m.total + " pairs. Choose an item in the first list, then its match in the second list.", true);
  }

  // ---- study guide
  studyPage() {
    const p = this.prog(), items = [this.label("Notes for every lesson: the words to know, a tip, and the answers to remember. Lessons you finished are marked done. You can add your own notes too.")];
    NS.COURSES.forEach(c => { const done = c.stages.reduce((n, s) => n + s.lessons.filter(l => NS.lessonDone(p, l.id)).length, 0); items.push(this.button(c.title + ": " + done + " of 9 lessons done", () => this.studyCoursePage(c))); });
    this.page("study", "Study Guide", items, items[1], () => this.coursesPage(), "study");
    this.say("Study Guide. Choose a course to study its notes.", true);
  }
  studyCoursePage(c) {
    const p = this.prog(), items = [this.button("Read _all notes for " + c.title, () => this.studyAllPage(c))];
    c.stages.forEach(s => { items.push(this.label("Stage " + s.number + ": " + s.title, "big")); s.lessons.forEach(l => items.push(this.button(l.title + (NS.lessonDone(p, l.id) ? ", done" : ", not done yet") + (p.notes[l.id] ? ", has my notes" : ""), () => this.studyLessonPage(l, () => this.studyCoursePage(c))))); });
    items.push(this.button("_Back to the Study Guide", () => this.studyPage()));
    this.page("studycourse", "Study Guide: " + c.title, items, items[0], () => this.studyPage(), "study");
    this.say("Study Guide for " + c.title + ". Choose a lesson, or read all notes.", true);
  }
  studyAllPage(c) {
    const p = this.prog(), text = c.stages.map(s => s.lessons.map(l => NS.studyNotes(l, p)).join("\n\n")).join("\n\n");
    const body = this.reading(text); this.name(body, "All notes for " + c.title);
    this.page("studyall", "All notes: " + c.title, [body, this.button("_Read aloud", () => this.say(text, true)), this.button("_Stop reading", () => this.speaker.stop()), this.button("_Back", () => this.studyCoursePage(c))], body, () => this.studyCoursePage(c), "study");
    this.say("All notes for " + c.title + ". The notes have focus. Read them with your screen reader, or press Read aloud.", true);
  }
  studyLessonPage(l, back) {
    const p = this.prog(), text = NS.studyNotes(l, p), body = this.reading(text);
    this.name(body, "Study notes: " + l.title);
    const view = new Gtk.TextView({ wrap_mode: Gtk.WrapMode.WORD_CHAR, accepts_tab: false, height_request: 110 });
    view.get_buffer().set_text(p.notes[l.id] || "", -1);
    this.name(view, "My notes for " + l.title, "Type your own note. Press Tab to move on.");
    const lab = Gtk.Label.new_with_mnemonic("_My notes:"); lab.set_mnemonic_widget(view); lab.set_xalign(0);
    const frame = new Gtk.Frame(); frame.add(view);
    const save = this.button("Sa_ve my note", () => { const b = view.get_buffer(), [s, e] = b.get_bounds(); const t = b.get_text(s, e, false).trim(); if (t) p.notes[l.id] = t; else delete p.notes[l.id]; this.audio.play("star"); this.say((t ? "Your note is saved." : "Your note is removed.") + (this.user ? "" : " You are a guest, so it is kept only until you close the app.") + this.celebrate(), true); });
    this.page("studylesson", "Study notes: " + l.title, [body, lab, frame, save, this.button("_Read aloud", () => this.say(text, true)), this.button("Open the _lesson", () => this.lessonPage(l)), this.button("_Back", back)], body, back, "study");
    this.say("Study notes for " + l.title + ". The notes have focus. Read them with your screen reader, or press Read aloud. You can add your own note below.", true);
  }

  // ---- music lab
  labPage() {
    const st = this.settings, insts = NS.SK.INSTRUMENT_IDS, roots = NS.NOTE_NAMES.map(n => NS.spokenNote(NS.NOTE_NAMES.indexOf(n)));
    const scales = Object.keys(NS.SCALES), chords = Object.keys(NS.CHORD_TYPES);
    const [ib, ic] = this.combo("_Instrument:", insts.map(i => NS.SK.INSTRUMENTS[i].name), insts.indexOf(st.instrument), i => { st.instrument = insts[i]; this.persist(); this.labPlay({ inst: st.instrument, notes: "C4 E4 G4 C5:2", bpm: 110 }, NS.SK.INSTRUMENTS[st.instrument].name); });
    const [rb, rc] = this.combo("_Root note:", roots, 0);
    const [sb, sc] = this.combo("Sc_ale:", scales.map(s => NS.SCALES[s].name), 0);
    const [cb, cc] = this.combo("C_hord:", chords.map(c => NS.CHORD_TYPES[c].name), 0);
    const [vb, vc] = this.combo("Inter_val:", NS.INTERVALS.slice(1), 6);
    const root = () => 60 + rc.get_active();
    const piano = new Gtk.DrawingArea({ height_request: 170, hexpand: true, can_focus: true });
    this.name(piano, "Piano keyboard. Keys A W S E D F T G Y H U J K play the notes from C to C. Z and X change the octave.");
    piano.connect("draw", (_w, cr) => { this.drawPiano(cr, piano.get_allocated_width(), piano.get_allocated_height()); cr.$dispose(); return false; });
    piano.connect("key-press-event", (_w, ev) => {
      if (ev.get_state()[1] & (Gdk.ModifierType.CONTROL_MASK | Gdk.ModifierType.MOD1_MASK)) return false;
      const k = (Gdk.keyval_name(ev.get_keyval()[1]) || "").toLowerCase();
      if (PIANO_KEYS[k] !== undefined) { const m = 12 * (this.labOctave + 1) + PIANO_KEYS[k]; this.labKey = m; piano.queue_draw(); this.labPlay({ inst: st.instrument, notes: NS.midiName(m) + ":2", bpm: 100 }, null); if (st.speakMenus) this.speaker.say(NS.spokenNote(m), true, st.rate); this.status.set_text(NS.spokenNote(m) + " " + (this.labOctave)); return true; }
      if (k === "z" || k === "x") { this.labOctave = Math.max(1, Math.min(7, this.labOctave + (k === "x" ? 1 : -1))); this.say("Octave " + this.labOctave, true); piano.queue_draw(); return true; }
      return false;
    });
    piano.connect("button-press-event", (_w, ev) => { piano.grab_focus(); const [, x] = ev.get_coords(); const i = Math.floor(x / (piano.get_allocated_width() / 8)), m = 12 * (this.labOctave + 1) + [0, 2, 4, 5, 7, 9, 11, 12][Math.max(0, Math.min(7, i))]; this.labKey = m; piano.queue_draw(); this.labPlay({ inst: st.instrument, notes: NS.midiName(m) + ":2", bpm: 100 }, NS.spokenNote(m)); return true; });
    this.page("lab", "Music Lab", [this.label("Play notes, scales, chords and intervals on " + insts.length + " instruments. The sounds come from the app's own synthesizer."), ib, rb,
      this.button("Play the root _note", () => this.labPlay({ inst: st.instrument, notes: NS.midiName(root()) + ":3", bpm: 100 }, NS.spokenNote(root()))),
      sb, this.button("Play the _scale", () => { const t = scales[sc.get_active()]; this.labPlay(NS.scaleClip(root(), t, st.instrument), NS.spokenNote(root()) + " " + NS.SCALES[t].name); }),
      cb, this.button("Play the _chord", () => { const t = chords[cc.get_active()]; this.labPlay(NS.chordClip(root(), t, st.instrument, true), NS.spokenNote(root()) + " " + NS.CHORD_TYPES[t].name); }),
      vb, this.button("Play the _interval", () => { const s = vc.get_active() + 1; this.labPlay(NS.intervalClip(root(), s, st.instrument), NS.INTERVALS[s] + " from " + NS.spokenNote(root())); }),
      this.label("Piano keys: focus the keyboard below, then type A S D F G H J K for white keys and W E T Y U for black keys. Z and X change the octave.", "big"), piano], ic, () => this.coursesPage(), "lab");
    this.say("Music Lab. Choose an instrument, a root note, and play scales, chords and intervals. Or move to the piano keyboard and play with your computer keys.", true);
  }
  labPlay(spec, said) {
    const p = this.prog(); p.labPlays++;
    if (said) this.say(said, true);
    this.play(spec);
    if (p.labPlays % 10 === 0) { const b = this.celebrate(); if (b) this.say(b.trim(), false); } else this.persist();
  }
  drawPiano(cr, w, h) {
    const white = [0, 2, 4, 5, 7, 9, 11, 12], kw = w / 8, base = 12 * (this.labOctave + 1), hi = this.settings.contrast;
    white.forEach((s, i) => { const on = this.labKey === base + s; cr.setSourceRGB(...(on ? [1, 0.85, 0.2] : hi ? [0, 0, 0] : [1, 1, 1])); cr.rectangle(i * kw + 1, 0, kw - 2, h); cr.fill(); cr.setSourceRGB(...(hi ? [1, 1, 0] : [0.35, 0.25, 0.65])); cr.setLineWidth(2); cr.rectangle(i * kw + 1, 0, kw - 2, h); cr.stroke();
      cr.setSourceRGB(...(hi && !on ? [1, 1, 0] : [0.2, 0.1, 0.4])); cr.selectFontFace("Sans", Cairo.FontSlant.NORMAL, Cairo.FontWeight.BOLD); cr.setFontSize(18); cr.moveTo(i * kw + kw / 2 - 6, h - 14); cr.showText(NS.NOTE_NAMES[s % 12]); });
    [[1, 1], [3, 2], [6, 4], [8, 5], [10, 6]].forEach(([s, pos]) => { const on = this.labKey === base + s; cr.setSourceRGB(...(on ? [1, 0.6, 0.1] : [0.1, 0.1, 0.1])); cr.rectangle(pos * kw - kw * 0.3, 0, kw * 0.6, h * 0.6); cr.fill(); });
  }

  // ---- progress, account, settings, help
  progressPage() {
    const p = this.prog(), o = NS.overall(p), earned = NS.badgeList().filter(b => p.badges.indexOf(b.id) >= 0), todo = NS.badgeList().filter(b => p.badges.indexOf(b.id) < 0);
    const lines = [o.done + " of " + o.lessons + " lessons done.", o.finished + " of " + o.courses + " courses finished.", o.points + " points.", p.perfect + " perfect quizzes. Best streak: " + p.bestStreak + " right in a row.", p.matchWins + " matching games won. " + p.earRight + " listening questions right. " + p.labPlays + " sounds played in the Music Lab."];
    const items = lines.map(l => this.label(l, "big"));
    items.push(this.label("Courses:", "big")); NS.COURSES.forEach(c => items.push(this.button(c.title + ": " + NS.courseSummary(p, c), () => this.coursePage(c))));
    items.push(this.label("Badges earned (" + earned.length + "): " + (earned.length ? earned.map(b => b.name).join(", ") : "none yet") + ".", "big"));
    items.push(this.reading("Badges to earn:\n" + todo.map(b => b.name + ": " + b.about).join("\n")));
    this.page("progress", "My Progress", items, items[0], () => this.coursesPage(), "progress");
    this.say("My Progress. " + lines.join(" ") + " " + earned.length + " badges earned.", true);
  }
  accountPage() {
    const p = this.prog(), o = NS.overall(p), items = [];
    let text;
    if (this.user) {
      text = "You are signed in as " + this.user + ". Your progress saves by itself after every quiz, match and note. " + o.done + " lessons done, " + o.points + " points.";
      items.push(this.label(text), this.button("_Save now", () => { const okSaved = saveStore(this.store); this.audio.play(okSaved ? "star" : "wrong"); this.say(okSaved ? "Saved! Your progress is safe." : "Could not save. Is the disk full?", true); }),
        this.button("_Change my password", () => this.passwordPage()), this.button("S_witch learner", () => this.signInPage()), this.button("Make a _new learner", () => this.newProfilePage()));
    } else {
      text = "You are learning as a guest, so your progress is not saved yet. " + o.done + " lessons done. Make a learner to keep it.";
      items.push(this.label(text), this.button("_Make a learner and keep my progress", () => this.newProfilePage(true)), this.button("Sign _in as someone else", () => this.signInPage()));
    }
    items.push(this.label("Your progress is kept on this computer, in your own folder: " + PROFILES));
    this.page("account", "Sign In and Save Progress", items, items[1], () => this.coursesPage(), "account");
    this.say("Sign In and Save Progress. " + text, true);
  }
  passwordPage() {
    const u = this.store.users[this.user];
    const [ob, old] = this.entry("_Old password:", true), [pb, pin] = this.entry("_New password (empty for none):", true), [pb2, pin2] = this.entry("_Type the new password again:", true);
    const ok = this.button("_Change password", () => {
      if (u.salt && hashPin(old.get_text(), u.salt) !== u.hash) { this.audio.play("wrong"); this.say("The old password is not right.", true); return; }
      if (pin.get_text() !== pin2.get_text()) { this.audio.play("wrong"); this.say("The two new passwords are not the same.", true); return; }
      u.salt = pin.get_text() ? GLib.uuid_string_random() : ""; u.hash = u.salt ? hashPin(pin.get_text(), u.salt) : "";
      saveStore(this.store); this.accountPage(); this.say(u.salt ? "Your new password is saved." : "Your password is removed.", true);
    });
    this.page("password2", "Change my password", (u.salt ? [ob] : []).concat([pb, pb2, ok, this.button("_Back", () => this.accountPage())]), u.salt ? old : pin, () => this.accountPage(), "account");
    this.say("Change your password. " + (u.salt ? "Type your old password first." : "Type a new password, twice."), true);
  }
  settingsPage() {
    const st = this.settings;
    const check = (label, key, after) => { const c = Gtk.CheckButton.new_with_mnemonic(label); c.set_active(!!st[key]); this.name(c, label.replace(/_/g, "")); c.connect("toggled", () => { st[key] = c.get_active(); this.persist(); if (after) after(); this.audio.play("click"); }); return c; };
    const scale = (label, key, lo, hi) => { const box = new Gtk.Box({ spacing: 8 }), sc = Gtk.Scale.new_with_range(Gtk.Orientation.HORIZONTAL, lo, hi, 5); sc.set_value(st[key]); sc.set_hexpand(true);
      const l = Gtk.Label.new_with_mnemonic(label); l.set_mnemonic_widget(sc); this.name(sc, label.replace(/_/g, "").replace(/:$/, ""));
      sc.connect("value-changed", () => { st[key] = Math.round(sc.get_value()); this.persist(); }); box.pack_start(l, false, false, 0); box.pack_start(sc, true, true, 0); return box; };
    const first = check("_Voice (instructions, answers and results)", "speech");
    this.page("settings", "Settings", [first, check("Read _buttons aloud as I move", "speakMenus"), check("Read _lessons aloud when they open", "readLessons"), scale("Voice _speed:", "rate", 90, 300),
      check("Sound _effects", "sounds"), scale("Effects _volume:", "effectsVolume", 0, 100), scale("Music _examples volume:", "examplesVolume", 10, 150),
      check("_Large text", "large", () => this.applyStyle()), check("_High contrast", "contrast", () => this.applyStyle()),
      this.label(this.user ? "Settings are saved for " + this.user + "." : "You are a guest: settings are not saved."), this.button("_Help", () => this.helpPage(() => this.settingsPage()))], first, () => this.coursesPage(), "settings");
    this.say("Settings. Voice, reading, sounds, text size and contrast.", true);
  }
  helpPage(back) {
    const l = this.reading(NS.HELP_TEXT), b = this.button("_Back", back);
    this.page("help", "Help", [l, b], l, back, this.signedIn ? "" : null);
    this.say("Help. The help text has focus. Press Escape to go back. " + NS.HELP_TEXT.split("\n\n").slice(1, 3).join(" "), true);
  }

  // ---- keys
  onKey(ev) {
    const name = Gdk.keyval_name(ev.get_keyval()[1]) || "", st = this.settings, ctrl = ev.get_state()[1] & Gdk.ModifierType.CONTROL_MASK;
    if (name === "F1") { if (this.pageId !== "help") this.helpPage(this.signedIn ? () => this.coursesPage() : () => this.signInPage()); return true; }
    if (name === "F2") { st.speech = !st.speech; this.persist(); if (!st.speech) this.speaker.stop(); this.speaker.say(st.speech ? "Voice on." : "Voice off.", true, st.rate); return true; }
    if (name === "F3") { st.sounds = !st.sounds; this.persist(); this.say(st.sounds ? "Sound effects on." : "Sound effects off.", true); return true; }
    if (name === "F5") { if (this.lastText) this.say(this.lastText, true); return true; }
    if (ctrl && /^[1-7]$/.test(name) && this.signedIn) { this.openTab(TABS[parseInt(name, 10) - 1][0]); return true; }
    if (name === "Escape") { const touring = !!this.tourTimer; this.stopTour(); this.speaker.stop(); this.audio.stopClip(); if (touring) { this.say("Stopped.", true); return true; } if (this.backFn) this.backFn(); return true; }
    return false;
  }
  quit() { this.audio.stopAll(); this.speaker.close(); this.persist(); this.win.destroy(); }
}

// A check for tests: open every page on a hidden screen, take quizzes, match, study, then quit.
function selfTest(w) {
  const check = (c, m) => { if (!c) throw new Error("self test: " + m); };
  w.useProfile(null);
  for (const t of TABS) w.openTab(t[0]);
  const c = NS.COURSES[0], l = c.stages[0].lessons[0];
  w.coursePage(c); w.stagePage(c.stages[0]); w.lessonPage(l);
  w.startQuiz("lesson", l);
  while (w.pageId === "quiz") { const q = w.quiz.qs[w.quiz.i]; w.answer(q.answer); if (w.quiz.i + 1 >= w.quiz.qs.length) { w.quizDone(); break; } w.quiz.i++; w.questionPage(false); }
  check(NS.lessonDone(w.prog(), l.id) && w.prog().badges.indexOf("first") >= 0, "lesson quiz recorded with a badge");
  w.startQuiz("stage", c.stages[0]); w.answer("not an answer"); check(w.quiz.right === 0, "wrong answer counted");
  w.startQuiz("final", NS.COURSES[12]); check(w.quiz.qs.every(q => q.clip), "ear final has sounds");
  w.matchPage(NS.matchSets()[1]); const m = w.match;
  for (let i = 0; i < m.left.length; i++) { NS.matchPick(m, "left", i); NS.matchPick(m, "right", m.right.findIndex(r => r.pair === m.left[i].pair)); }
  check(m.done, "match finished");
  w.galleryPage(NS.COURSES[11]); w.startTour(NS.COURSES[11], 0); w.stopTour(); w.playGallery(NS.courseGallery(NS.COURSES[7])[0]);
  w.startQuiz("gallery", NS.COURSES[8]); check(w.quiz.qs.length === 10 && w.quiz.qs.every(q => q.clip), "gallery quiz");
  while (w.pageId === "quiz") { const q = w.quiz.qs[w.quiz.i]; w.answer(q.answer); if (w.quiz.i + 1 >= w.quiz.qs.length) { w.quizDone(); break; } w.quiz.i++; w.questionPage(false); }
  check(w.prog().gallery.band === 100, "gallery score saved");
  w.matchPage({ id: "gallery-world", title: "Sounds: World" }); check(w.match.sound && w.match.total === 6, "gallery matching");
  w.studyCoursePage(c); w.studyAllPage(c); w.studyLessonPage(l, () => w.studyPage()); w.labPage(); w.labPlay(NS.scaleClip(60, "major", "piano"), "scale");
  w.progressPage(); w.accountPage(); w.helpPage(() => {}); w.signInPage(); w.newProfilePage();
  print("SELFTEST OK " + NS.COURSES.length + " courses, " + NS.allLessons().length + " lessons");
  w.quit();
}
const app = new Gtk.Application({ application_id: APP_ID, flags: Gio.ApplicationFlags.FLAGS_NONE });
let main = null;
app.connect("activate", () => {
  if (main) { main.win.present(); return; }
  main = new Win(app);
  if (GLib.getenv("MUSIC_THEORY_SELFTEST")) GLib.timeout_add(GLib.PRIORITY_DEFAULT, 500, () => { try { selfTest(main); } catch (e) { print("SELFTEST FAILED " + e.message + "\n" + e.stack); main.quit(); } return false; });
});
app.run([System.programInvocationName].concat(ARGV));
