Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
projectDir = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName))
logDir = projectDir & "\.cache"
logPath = logDir & "\startup.log"
If Not fso.FolderExists(logDir) Then fso.CreateFolder logDir
command = "cmd /c cd /d " & Chr(34) & projectDir & Chr(34) & " && npm run docker:up > " & Chr(34) & logPath & Chr(34) & " 2>&1"
exitCode = shell.Run(command, 0, True)
If exitCode <> 0 Then
  answer = MsgBox("UX Focus V2 failed to start (exit code " & exitCode & ")." & vbCrLf & vbCrLf & _
    "Startup log:" & vbCrLf & logPath & vbCrLf & vbCrLf & "Open the log now?", _
    vbYesNo + vbExclamation, "UX Focus V2")
  If answer = vbYes Then shell.Run "notepad.exe " & Chr(34) & logPath & Chr(34), 1, False
End If
