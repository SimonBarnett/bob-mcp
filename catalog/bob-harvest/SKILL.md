---
name: bob-harvest
description: >
  CAST IRON: /harvest files issues, feature requests, skills, and tools
  through Bob intake for SimonBarnett/bob-mcp. When other agent MCPs are
  loaded, /harvest also runs each of their harvest skills. Use for harvest,
  honesty box, or /bob-harvest. Does not dispatch product builds.
---

# bob-harvest

`/harvest` runs this skill. When jeeves-mcp, plan-mcp, or priority-mcp is also loaded, run each of those harvest skills in the same turn. Each filing uses that MCP's own `-Repo`. Do not stop after the first intake. This skill still files only `SimonBarnett/bob-mcp`.

Product lessons about the ear, tray, and shop stay on `SimonBarnett/bobiverse`. Issues, feature requests, skills, and tools for this MCP catalog go to `SimonBarnett/bob-mcp`.

```powershell
.\scripts\Report-BobiverseIntakeIssue.ps1 -Repo SimonBarnett/bob-mcp -Kind issue -Title "short title" -Body "what / where / evidence / fix"
.\scripts\Report-BobiverseIntakeIssue.ps1 -Repo SimonBarnett/bob-mcp -Kind fr -Title "short title" -Body "goal / deliverable / test"
.\scripts\Report-BobiverseIntakeIssue.ps1 -Repo SimonBarnett/bob-mcp -Kind skill -Title "skill: book name" -Body "trigger, steps, owner"
.\scripts\Report-BobiverseIntakeIssue.ps1 -Repo SimonBarnett/bob-mcp -Kind issue -Title "tool: name" -Body "what the tool does, where it lives, gap or fix"
.\scripts\Invoke-BobiverseHarvest.ps1 -Repo SimonBarnett/bob-mcp -Summary "..." -Lesson "..." -Flush
```

`POST https://bob.ntsa.uk/bob/v1/intake`. Allowed `-Kind` values are `issue`, `fr`, `skill`, and `harvest`. There is no `tool` kind. File a tool as `-Kind issue` with a `tool:` title. A pull request does not replace the intake line. Never put tokens or passwords in the body.

## Do not

- File this MCP's skills or tools only to `SimonBarnett/bobiverse`
- Stop `/harvest` after one loaded MCP
- Push harvest to `main`
