; SPDX-License-Identifier: AGPL-3.0-or-later
Unicode true
!include "MUI2.nsh"
Name "Music Theory With Josh & Carol"
OutFile "${OUT}"
InstallDir "$LOCALAPPDATA\Programs\Music Theory With Josh & Carol"
RequestExecutionLevel user
SetCompressor /SOLID lzma
!define UKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\MusicTheoryJC"
!define MUI_ICON "${SRC}/resources/app/icon.ico"
!insertmacro MUI_PAGE_LICENSE "${SRC}/LICENSE-MUSIC-THEORY.txt"
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_RUN "$INSTDIR\MusicTheoryJC.exe"
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
Section
  SetOutPath "$INSTDIR"
  File /r "${SRC}/*"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateShortcut "$SMPROGRAMS\Music Theory With Josh & Carol.lnk" "$INSTDIR\MusicTheoryJC.exe" "" "$INSTDIR\resources\app\icon.ico"
  CreateShortcut "$DESKTOP\Music Theory With Josh & Carol.lnk" "$INSTDIR\MusicTheoryJC.exe" "" "$INSTDIR\resources\app\icon.ico"
  WriteRegStr HKCU "${UKEY}" "DisplayName" "Music Theory With Josh & Carol"
  WriteRegStr HKCU "${UKEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UKEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
SectionEnd
Section "Uninstall"
  Delete "$SMPROGRAMS\Music Theory With Josh & Carol.lnk"
  Delete "$DESKTOP\Music Theory With Josh & Carol.lnk"
  RMDir /r "$LOCALAPPDATA\Programs\Music Theory With Josh & Carol"
  DeleteRegKey HKCU "${UKEY}"
SectionEnd
