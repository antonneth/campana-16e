Set WshShell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
appDir = fso.GetParentFolderName(WScript.ScriptFullName)
rootDir = fso.GetParentFolderName(appDir)
pythonExe = rootDir & "\.venv\Scripts\python.exe"
scriptPath = appDir & "\campana16e_ajedrez_desktop.py"

If fso.FileExists(pythonExe) Then
  WshShell.Run """" & pythonExe & """ """ & scriptPath & """", 0, False
Else
  WshShell.Run "pythonw """ & scriptPath & """", 0, False
End If
