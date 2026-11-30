---
title: "Terminal & Shell"
section: start
order: 4
---

<h1>Terminal &amp; Shell</h1>
<p>Linxira does not replace your login shell or force one shell on everyone. The system baseline is <code>bash</code>; <code>fish</code> ships in the default offline image; <code>nushell</code> and <code>zsh</code> are optional. All four profiles and the Starship themes come from the reviewed <a href="https://github.com/Linxira-OS/linxira-shell" target="_blank">linxira-shell</a> repository.</p>

<h2>Defaults</h2>
<table>
<tr><th>Layer</th><th>Default</th><th>Notes</th></tr>
<tr><td>Login shell</td><td><code>bash</code></td><td>System, rescue and script fallback; always installed</td></tr>
<tr><td>Interactive shell</td><td><code>fish</code></td><td>Installed in the default offline image; not forced as login shell</td></tr>
<tr><td>Optional</td><td><code>zsh</code>, <code>nushell</code></td><td>Install from Welcome's Terminal page or pacman</td></tr>
<tr><td>Prompt</td><td><code>starship</code></td><td><code>linxira-dark</code> by default; <code>linxira-light</code> optional</td></tr>
</table>

<h2>Install and switch</h2>
<p>The Welcome Terminal page is the shortest path: pick fish / nushell / zsh and the install transaction stays in Quick System Runtime Setup. pacman works too:</p>

```
sudo pacman -S fish
sudo pacman -S zsh
sudo pacman -S nushell
```

<p>Installing does not change your login shell. After verifying the new shell, switch only your user:</p>

```
chsh -s /usr/bin/fish
chsh -s /usr/bin/zsh
chsh -s /usr/bin/nu
```

<p>Log out and back in. To check the login shell:</p>

```
echo "$SHELL"
getent passwd "$USER" | cut -d: -f7
```

<h2>Apply the reviewed Linxira profiles</h2>
<p>The ISO places the profiles in <code>/etc/skel</code>; new users get the bash / fish / zsh / nushell defaults and <code>/etc/linxira/shell/starship.toml</code> on first login. Existing users can apply the same source manually:</p>

```
git clone https://github.com/Linxira-OS/linxira-shell.git
cd linxira-shell
./apply.sh fish linxira-dark
```

<p><code>apply.sh</code> only writes inside the current user's home:</p>

<ul>
<li>Installs <code>~/.config/linxira/shell.sh</code>, <code>~/.config/linxira/starship.toml</code> and the chosen shell's config;</li>
<li>Backs up existing files as <code>*.linxira-backup</code>;</li>
<li>Never elevates and never runs <code>chsh</code>.</li>
</ul>

<p>Available themes:</p>

```
./apply.sh fish linxira-dark
./apply.sh nushell linxira-light
```

<h2>Starship and terminal colors</h2>
<p>Starship is the shared prompt layer; each shell keeps its own completions, syntax highlighting and autosuggestions. The theme changes the prompt and palette, not shell behaviour:</p>

```
starship --version
starship config
```

<p>Dark is the default and matches most terminals and editors; the light theme is for bright desktops or projectors. Both live in <code>linxira-shell/themes/</code> and use Linxira brand tokens.</p>

<h2>Relation to Zeta's terminal</h2>
<p>Zeta's terminal workspace uses Nushell by default and reads the same dark Starship theme; that is the application's terminal, not a change to the system login shell. The system still offers bash / fish / zsh / nushell independently.</p>

<h2>Troubleshooting</h2>
<table>
<tr><th>Symptom</th><th>Check</th></tr>
<tr><td>New shell not active</td><td><code>echo "$SHELL"</code> shows the login shell; log out and back in, not just open a tab</td></tr>
<tr><td>Prompt unchanged</td><td>Confirm <code>starship</code> is installed and the shell config sets <code>STARSHIP_CONFIG</code></td></tr>
<tr><td>Config lost</td><td>Restore <code>*.linxira-backup</code>, or run <code>apply.sh</code> again</td></tr>
<tr><td>Do not want the Linxira theme</td><td>Remove <code>~/.config/linxira/starship.toml</code> and restore your own; the system is unaffected</td></tr>
</table>

<div class="note">
<p>System defaults live in <code>/etc/skel</code> and <code>/etc/linxira/shell/</code> and are read-only references; do not edit them for personal changes. Keep personal configuration in your home directory.</p>
</div>

<h2>Related</h2>
<ul>
<li><a href="/en/docs/quick-start/">Quick Start</a>: the first commands after installation</li>
<li><a href="https://github.com/Linxira-OS/linxira-shell" target="_blank">linxira-shell</a>: profiles, themes and validation</li>
<li><a href="https://linxira-os.github.io/linxira-wiki/software/shell/" target="_blank">Wiki: shell design boundaries</a></li>
</ul>
