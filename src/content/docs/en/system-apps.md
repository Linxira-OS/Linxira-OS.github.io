---
title: "System Components"
section: apps
order: 2
---

# System components

Linxira ships a set of first-party components. They are **part of the system**, not store apps. Organised by "who do I ask when something breaks".

## One-line responsibilities

| Component | Responsibility | Entry point |
|---|---|---|
| `linxira-config` | Configuration hub: mirrors, SSH, network, security, env vars, diagnostics, system workspace | `linxira-config` / `linxira-config tui` |
| `linxira-components` | **The only** transactional install/remove: plan, confirm, privileged apply, receipt | `linxira-components` |
| `linxira-package-center` | GUI for the catalog and installed state | app menu |
| `linxira-component-manager` | GUI for components and capabilities | app menu |
| `linxira-update` | System updates and tray | tray / `linxira-update` |
| `linxira-welcome` | First-run guidance and status | auto on first login |
| `linxira-crash-watch` | Crash capture, tagged log excerpts, accumulate/batch sessions, periodic archive, debug workspace | `linxira-crash` / notification actions |
| `linxira-recovery-diagnostics` | Recovery readiness and repair plans | recovery entry |
| `linxira-kernel-manager` | Kernel policy and boot state | settings |
| `linxira-hardware-driver-manager` | Driver policy, DKMS reports | settings |
| `linxira-hwd-detector` | **Read-only** hardware detection | called by other components |
| `linxira-gaming-manager` | Game library, compatibility launch, user backups | app menu |
| `linxira-completion-agent` | Post-first-online completion plan | automatic/manual |
| `linxira-catalog` | Catalog data (JSON), not a UI | read by others |

## Which one to use

| Goal | Use | Avoid |
|---|---|---|
| Install/remove software | `linxira-components` | `pacman -S` bypassing the transaction record |
| Switch mirrors | `linxira-config mirror` | editing `mirrorlist` |
| Enable SSH | `linxira-config ssh on` | `systemctl enable sshd` |
| System status | `linxira-config status` | — |
| Broken boot | `linxira-recovery-diagnostics` | repeated reboots |
| App crashes / repair the system | `linxira-crash` (debug workspace) | screenshots only |
| Ask Zeta to change the system | `linxira-config agent open system` (system workspace) | handing passwords to an agent |

## Permission model

- Read-only commands (`status`, `list`, `show`) never need root
- Writes go through `linxira-components`; polkit prompts each time
- Do not call these components' write paths via `sudo`/`su`/`doas`/`run0`

## What runs at login

Autostart covers `linxira-welcome` (first run), the update tray, and
`linxira-crash-watch.service`, enabled by its user preset. Crash Watch only
captures, records and notifies at zero token cost; Zeta starts only when the
user explicitly triggers it from a notification or the CLI.

## Zeta workspaces

Desktop editions bundle Zeta (`zetacode`). Two fixed workspaces are provided;
both are ordinary user-owned directories, not privileged landing places and not
a sandbox for Zeta:

| Workspace | Path | Purpose | Entry point |
|---|---|---|---|
| `system` | `~/Linxira/system` | Help the user inspect and change the system | `linxira-config agent open system` |
| `debug` | `~/Linxira/debug` | Repair the system and diagnose crashes | `linxira-crash open` / `linxira-crash investigate <id>` |

Welcome's Home page also provides fixed entries for both workspaces: each has an
"Open folder" button and an "Open new Zeta session" button. Every Zeta click
opens a fresh terminal and starts an independent Zeta process and session; it
never reuses an existing window.

```bash
linxira-config agent status --json   # list both fixed workspaces
linxira-crash open                   # start Zeta in the debug workspace
linxira-config agent open system     # start Zeta in the system workspace
```

Zeta runs as the current user and can reach the network and `~/.zeta` normally;
root-requiring changes are still authenticated by the user in a terminal.
Crash Watch asks the systemd user manager for an independent transient unit to
run notification-triggered Zeta, so it does not inherit the capture service's
restrictions.

Crash notifications offer "Solve now", "Accumulate", and "Process together":
solve the current crash in its own session, accumulate crashes in the backlog,
or use `linxira-crash batch` to process all accumulated items in one session.
Each event captures journal and pacman log excerpts for its time window and
records them with tags in `logs[]` (no boolean field) so the agent can judge
whether changes in one period caused several consecutive problems. After a fix,
`linxira-crash resolve <id>` closes the event, and the daemon periodically moves
closed old batches into `~/Linxira/debug/archive/`.

## Related

- Command reference: [linxira-config cookbook](/en/docs/config-hub-examples/)
- Design boundaries: [Wiki project overview](https://linxira-os.github.io/linxira-wiki/项目总览/)
