Set WshShell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")

' 1. Determine SkinManager directory
strDir = fso.GetParentFolderName(WScript.ScriptFullName)
If Not fso.FileExists(strDir & "\cli.js") Then
  strDir = WshShell.ExpandEnvironmentStrings("%USERPROFILE%") & "\Antigravity-Liquid-Glass-Skin\SkinManager"
End If

' 2. Locate node.exe (check AppData local installation or system PATH)
nodeExe = "node.exe"
localNode = WshShell.ExpandEnvironmentStrings("%LOCALAPPDATA%") & "\Programs\nodejs\node.exe"
If fso.FileExists(localNode) Then
  nodeExe = localNode
End If

' 3. Launch daemon silently with zero window popups
If fso.FileExists(strDir & "\cli.js") Then
  WshShell.CurrentDirectory = strDir
  WshShell.Run """" & nodeExe & """ cli.js daemon", 0, False
End If
