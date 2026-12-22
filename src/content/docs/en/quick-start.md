---
title: "Quick Start"
section: start
order: 3
---

<h1>Quick Start</h1>
<p class="note">First time using Linux? Start with the <a href="/en/docs/newbie/">Beginner's Guide</a> — terminal basics, looking things up, and the Chinese environment.</p>
<p>First steps after installation: enable the signed repository, install software, and start working.</p>

<h2>1. Enable the official signed repository [linxira]</h2>
<p>First-party software is hosted on the signed repository <a href="https://github.com/Linxira-OS/linxira-packages/tree/main/x86_64" target="_blank">[linxira]</a>. It is configured automatically on install; to add it manually, append to <code>/etc/pacman.conf</code>:</p>

```
[linxira]
Server = https://linxira.github.io/linxira-packages/x86_64
SigLevel = Required DatabaseOptional
```


<h3>Import and trust the signing key</h3>
<p>Installing the <code>linxira-keyring</code> package imports and locally signs the release key automatically:</p>

```
sudo pacman-key --init
sudo pacman -Sy linxira-keyring
```

<p>Installing <code>linxira-keyring</code> makes pacman import and trust the release key automatically; fingerprints are not published on this site.</p>

<h2>2. Update the system</h2>

```
sudo pacman -Syu
```

<p>Checking and updating are handled by <code>linxira-update</code> (hourly automatic checks, a snapshot before every pacman transaction, optional fully-automatic updates); for manual methods, snapshots and GRUB rollback see <a href="/en/docs/updates/">Updates &amp; Rollback</a>.</p>

<h2>3. Install software</h2>
<p>Choose from the <a href="/en/docs/ecosystem/">Software Ecosystem</a> (107 catalog entries, 77 reviewed) or install directly with pacman:</p>

```
sudo pacman -S firefox libreoffice-fresh vlc
```


<h2>4. Configure mirrors (optional)</h2>
<p>Use <code>linxira-config</code> to manage mirrors for each language ecosystem, with auto speed-testing:</p>

```
linxira-config mirror pip auto
linxira-config mirror arch list
linxira-config mirror npm auto
```

- `linxira-config mirror pip auto` — auto-pick fastest PyPI mirror
- `linxira-config mirror arch list` — list Arch mirrors
- `linxira-config mirror npm auto` — auto-pick fastest npm mirror (run this if npmjs.org is slow)


<h2>5. Terminal and shell</h2>
<p>bash is the default login shell; fish ships in the default offline image, while zsh / nushell are optional. All four profiles and the Starship dark/light themes come from the reviewed <a href="https://github.com/Linxira-OS/linxira-shell" target="_blank">linxira-shell</a> repository.</p>

```
# Install optional shells (or use Welcome's Terminal page)
sudo pacman -S fish zsh nushell

# Change only your user's login shell; log out and back in
chsh -s /usr/bin/fish

# Apply the reviewed profiles manually (existing files are backed up as *.linxira-backup)
git clone https://github.com/Linxira-OS/linxira-shell.git
cd linxira-shell
./apply.sh fish linxira-dark
```

<p>Dark is the default theme; use <code>./apply.sh fish linxira-light</code> for the light variant. See <a href="/en/docs/shell/">Terminal &amp; Shell</a>.</p>

<h2>6. Enable remote access (optional)</h2>
<p>Turn the machine into a server:</p>

```
sudo linxira-config ssh on
linxira-config ssh key generate
linxira-config ssh key show
# after the key is authorized and key-only login works:
sudo linxira-config ssh harden
```

<p>See <a href="/en/docs/remote-access/">Remote Access (SSH)</a>.</p>

<h2>7. One-click AI CLI tools (optional)</h2>
<p>Linxira OS's standard target baseline and WSL manifest now include Node.js, npm and Bun (effective from the next image build; older images can run <code>sudo pacman -S nodejs npm bun</code> first), so the npm commands below are ready to use.</p>
<p>Switch the npm mirror first for faster installs:</p>

```
linxira-config mirror npm auto
```

<p>Then install the coding agents you need (all official npm packages):</p>

```
npm i -g @anthropic-ai/claude-code@latest
npm i -g @openai/codex@latest
npm i -g @google/gemini-cli@latest
npm i -g @xai-official/grok@latest
npm i -g opencode-ai@latest
npm i -g openclaw@latest
```

- `npm i -g @anthropic-ai/claude-code@latest` — Claude Code
- `npm i -g @openai/codex@latest` — Codex
- `npm i -g @google/gemini-cli@latest` — Gemini CLI
- `npm i -g @xai-official/grok@latest` — Grok Build
- `npm i -g opencode-ai@latest` — OpenCode
- `npm i -g openclaw@latest` — OpenClaw

<p>Other terminal agents: Hermes via <code>curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash</code> (CN mirror <code>res1.hermesagent.org.cn</code>); Pi / OMP via <code>curl -fsSL https://omp.sh/install | sh</code>.</p>
