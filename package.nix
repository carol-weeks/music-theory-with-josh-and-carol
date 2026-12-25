# SPDX-License-Identifier: AGPL-3.0-or-later
# Music Theory With Josh & Carol. Copyright (C) 2026 Carol and Josh (jhdrummer3).
{ lib, stdenv, gjs, gtk3, gobject-introspection, wrapGAppsHook3, gst_all_1, at-spi2-core
, gsettings-desktop-schemas, python3, espeak-ng, procps }:

stdenv.mkDerivation {
  pname = "music-theory-with-josh-and-carol";
  version = "1.0.0";
  src = lib.cleanSource ./.;
  nativeBuildInputs = [ wrapGAppsHook3 gobject-introspection ];
  buildInputs = [ gjs gtk3 at-spi2-core gsettings-desktop-schemas gst_all_1.gstreamer gst_all_1.gst-plugins-base gst_all_1.gst-plugins-good ];
  dontBuild = true;
  installPhase = ''
    runHook preInstall
    d=$out/share/music-theory-with-josh-and-carol
    mkdir -p $d/www $d/linux $out/bin
    cp www/sounds.js www/theory.js www/courses1.js www/courses2.js www/courses3.js www/courses4.js www/gallery.js $d/www/
    cp linux/main.js linux/makesounds.js linux/speak_helper.py linux/app_voices.py $d/linux/
    cat > $out/bin/music-theory-with-josh-and-carol <<SH
    #!${stdenv.shell}
    exec ${gjs}/bin/gjs $d/linux/main.js "\$@"
    SH
    chmod +x $out/bin/music-theory-with-josh-and-carol
    install -Dm644 data/org.sona.MusicTheory.desktop $out/share/applications/org.sona.MusicTheory.desktop
    install -Dm644 data/org.sona.MusicTheory.svg $out/share/icons/hicolor/scalable/apps/org.sona.MusicTheory.svg
    runHook postInstall
  '';
  preFixup = ''
    gappsWrapperArgs+=(--prefix PATH : ${lib.makeBinPath [ python3 espeak-ng procps gjs ]})
  '';
  meta = {
    description = "Music Theory With Josh & Carol: music theory courses, quizzes, matching game and study guide for blind and sighted learners";
    license = lib.licenses.agpl3Plus;
    mainProgram = "music-theory-with-josh-and-carol";
    platforms = lib.platforms.linux;
  };
}
