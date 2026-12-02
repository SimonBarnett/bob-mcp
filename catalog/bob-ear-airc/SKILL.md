---
name: bob-ear-airc
description: >
  Talk to an Airc console through the local bob ear. Use when the user says
  Airc, airv, remote shell, {machine}_console, or send a command through the
  bob ear. Slash command /bob-ear-airc.
---

# Talk to Airc through the bob ear

You do not open IRC. The bob ear (`ircBob`, nick `bob-<machine>`) is already on the network. You append one PRIVMSG to its outbox. The ear sends it. The Airc service on the target box runs it and the ear writes the reply.

Command verbs and the allowlist live in `bobiverse-airc-commands`. This skill is only the send and wait path.

## Names

- Machine id is the lowercase shop name: `marchhare`, `flamingo`, `redqueen`.
- Console nick is `{machine}_console`. A request for `airv` is machine id `airv`, console `airv_console`. Confirm that nick is joined before sending. It is not on the digest just because the word was typed.
- Ear outbox on this box: `C:\ai\bob\home\outbox.txt`
- Replies: `C:\ai\bob\home\airc-replies.jsonl`

## Send

Use the helper. It writes the outbox and polls until `DONE`.

```powershell
& C:\ai\bob\airc\scripts\Invoke-AircRemote.ps1 `
  -MachineId marchhare `
  -Action Command `
  -Text 'Get-Service Airc' `
  -Outbox C:\ai\bob\home\outbox.txt `
  -ReplyFile C:\ai\bob\home\airc-replies.jsonl `
  -TimeoutSec 90
```

`-Action Cmd` is `cmd.exe`. `-Action Command` is Windows PowerShell 5.1. Keep the command short. A line that is too long is dropped, not split.

## Read the result

The helper returns when it sees `DONE`. If you are not using the helper, tail `airc-replies.jsonl` for that command id: `out`, then `err` if any, then `DONE` with `exit=`.

Do not print passwords, tokens, or NickServ lines from the reply.

## Do not

- Do not message Ergo or restart `BobIrcd`.
- Do not write the outbox as UTF-8 with a BOM. The helper does not.
- Do not invent a console nick. It is `{machine}_console` on the registered shop channel.
