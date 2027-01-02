; pemasang Windows 64-bit, untuk pengguna ini saja (tanpa hak administrator). makensis pasang.nsi
Unicode true
!include "MUI2.nsh"
!include "x64.nsh"
!include "WinVer.nsh"
!include "FileFunc.nsh"
!define N "Gaming Sanctuary"
!ifndef V
!define V "5.4"
!endif
!define K "Software\Microsoft\Windows\CurrentVersion\Uninstall\GamingSanctuary"
Name "${N}"
OutFile "keluar\Gaming-Sanctuary-${V}-Windows-64-bit.exe"
InstallDir "$LOCALAPPDATA\Programs\${N}"
RequestExecutionLevel user
SetCompressor /SOLID lzma
SetCompressorDictSize 64
BrandingText "© 2026 Hamza Agung Sedayu"
!define MUI_ICON "ikon\gs.ico"
!define MUI_UNICON "ikon\gs.ico"
!define MUI_FINISHPAGE_RUN "$INSTDIR\${N}.exe"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Indonesian"
!insertmacro MUI_LANGUAGE "English"
!ifndef V4
!define V4 "${V}.0.0"
!endif
VIProductVersion "${V4}"
VIAddVersionKey /LANG=0 "ProductName" "${N}"
VIAddVersionKey /LANG=0 "CompanyName" "Hamza Agung Sedayu"
VIAddVersionKey /LANG=0 "LegalCopyright" "© 2026 Hamza Agung Sedayu"
VIAddVersionKey /LANG=0 "FileDescription" "Pemasang ${N}"
VIAddVersionKey /LANG=0 "FileVersion" "${V}"
VIAddVersionKey /LANG=0 "ProductVersion" "${V}"
Function .onInit
  ${IfNot} ${RunningX64}
    MessageBox MB_ICONSTOP "Gaming Sanctuary membutuhkan Windows 64-bit."
    Abort
  ${EndIf}
  ${IfNot} ${AtLeastWin10}
    MessageBox MB_ICONSTOP "Gaming Sanctuary membutuhkan Windows 10 atau yang lebih baru."
    Abort
  ${EndIf}
FunctionEnd
Section
  nsExec::Exec 'taskkill /IM "${N}.exe" /F'
  Sleep 600
  SetOutPath "$INSTDIR"
  RMDir /r "$INSTDIR\resources"
  File /r "hasil\Gaming Sanctuary-win32-x64\*.*"
  WriteUninstaller "$INSTDIR\Hapus ${N}.exe"
  CreateShortCut "$SMPROGRAMS\${N}.lnk" "$INSTDIR\${N}.exe"
  CreateShortCut "$DESKTOP\${N}.lnk" "$INSTDIR\${N}.exe"
  WriteRegStr HKCU "${K}" "DisplayName" "${N}"
  WriteRegStr HKCU "${K}" "DisplayVersion" "${V}"
  WriteRegStr HKCU "${K}" "Publisher" "Hamza Agung Sedayu"
  WriteRegStr HKCU "${K}" "DisplayIcon" "$INSTDIR\${N}.exe"
  WriteRegStr HKCU "${K}" "UninstallString" '"$INSTDIR\Hapus ${N}.exe"'
  WriteRegDWORD HKCU "${K}" "NoModify" 1
  WriteRegDWORD HKCU "${K}" "NoRepair" 1
  ; dipasang dari Get Update: aplikasi dibuka lagi
  ${GetParameters} $0
  ClearErrors
  ${GetOptions} $0 "/BUKA" $1
  ${IfNot} ${Errors}
    Exec '"$INSTDIR\${N}.exe"'
  ${EndIf}
SectionEnd
Section "Uninstall"
  nsExec::Exec 'taskkill /IM "${N}.exe" /F'
  Sleep 600
  Delete "$SMPROGRAMS\${N}.lnk"
  Delete "$DESKTOP\${N}.lnk"
  RMDir /r "$INSTDIR\resources"
  RMDir /r "$INSTDIR\locales"
  Delete "$INSTDIR\*.*"
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "${K}"
SectionEnd
