Unicode true
!include "MUI2.nsh"
Name "სანდრის სამყარო"
OutFile "${OUTPUT}"
RequestExecutionLevel user
InstallDir "$LOCALAPPDATA\Programs\Funji"
SetCompressor /SOLID lzma
ManifestDPIAware true
!define MUI_ICON "Funji.ico"
!define MUI_UNICON "Funji.ico"
!define MUI_ABORTWARNING
!define MUI_WELCOMEPAGE_TITLE "სანდრის სამყარო"
!define MUI_WELCOMEPAGE_TEXT "თამაში თქვენს კომპიუტერზე დაინსტალირდება.$\r$\n$\r$\nსამუშაო მაგიდაზე გამოჩნდება თამაშის ხატულა. ის თამაშს ნაგულისხმევ ბრაუზერში გახსნის.$\r$\n$\r$\nთამაში გაშვებისას GitHub-ზე განახლებას შეამოწმებს. ინტერნეტის გარეშეც შეგიძლიათ თამაში."
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_RUN
!define MUI_FINISHPAGE_RUN_FUNCTION StartFunji
!define MUI_FINISHPAGE_RUN_TEXT "თამაშის გახსნა"
!define MUI_FINISHPAGE_TITLE "თამაში მზადაა!"
!define MUI_FINISHPAGE_TEXT "შემდეგში თამაში სამუშაო მაგიდაზე „სანდრის სამყაროს“ ხატულით გახსენით."
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Georgian"
!define UNKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\FunjiGame"
!ifdef TEST_INSTALL
 !define DESK "$INSTDIR\Desktop"
 !define MENU "$INSTDIR\Programs"
!else
 !define DESK "$DESKTOP"
 !define MENU "$SMPROGRAMS"
!endif
Section "Funji"
 SetShellVarContext current
 SetOutPath "$INSTDIR"
 IfFileExists "$INSTDIR\Funji.html" 0 +3
 Delete "${DESK}\ფუნჯი და მეგობრები.lnk"
 Delete "${MENU}\ფუნჯი და მეგობრები.lnk"
 File "Funji.ico"
 File "Funji.png"
 File "dist\Funji.html"
 WriteUninstaller "$INSTDIR\Uninstall.exe"
 !ifdef TEST_INSTALL
 CreateDirectory "${DESK}"
 CreateDirectory "${MENU}"
 !endif
 CreateShortcut "${DESK}\სანდრის სამყარო.lnk" "$INSTDIR\Funji.html" "" "$INSTDIR\Funji.ico"
 CreateShortcut "${MENU}\სანდრის სამყარო.lnk" "$INSTDIR\Funji.html" "" "$INSTDIR\Funji.ico"
 !ifndef TEST_INSTALL
 WriteRegStr HKCU "${UNKEY}" "DisplayName" "სანდრის სამყარო"
 WriteRegStr HKCU "${UNKEY}" "DisplayIcon" "$INSTDIR\Funji.ico"
 WriteRegStr HKCU "${UNKEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
 WriteRegStr HKCU "${UNKEY}" "InstallLocation" "$INSTDIR"
 WriteRegDWORD HKCU "${UNKEY}" "NoModify" 1
 WriteRegDWORD HKCU "${UNKEY}" "NoRepair" 1
 !endif
SectionEnd
Function StartFunji
 ExecShell "open" "$INSTDIR\Funji.html"
FunctionEnd
Section "Uninstall"
 SetShellVarContext current
 Delete "${DESK}\სანდრის სამყარო.lnk"
 Delete "${MENU}\სანდრის სამყარო.lnk"
 Delete "$INSTDIR\Funji.html"
 Delete "$INSTDIR\Funji.ico"
 Delete "$INSTDIR\Funji.png"
 Delete "$INSTDIR\Uninstall.exe"
 !ifndef TEST_INSTALL
 DeleteRegKey HKCU "${UNKEY}"
 !endif
 RMDir "$INSTDIR"
SectionEnd
