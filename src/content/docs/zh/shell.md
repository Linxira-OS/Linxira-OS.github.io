---
title: "终端与 Shell"
section: start
order: 4
---

<h1>终端与 Shell</h1>
<p>Linxira 不替换你的登录 shell，也不把某一种 shell 强加给所有人。系统基线是 <code>bash</code>；<code>fish</code> 随默认离线镜像安装；<code>nushell</code> 与 <code>zsh</code> 按需安装。四套配置和 Starship 主题由 <a href="https://github.com/Linxira-OS/linxira-shell" target="_blank">linxira-shell</a> 统一审查。</p>

<h2>默认组合</h2>
<table>
<tr><th>层</th><th>默认</th><th>说明</th></tr>
<tr><td>登录 shell</td><td><code>bash</code></td><td>系统/救援/脚本回退，始终安装</td></tr>
<tr><td>交互 shell</td><td><code>fish</code></td><td>默认离线镜像已装；不强制设为登录 shell</td></tr>
<tr><td>可选</td><td><code>zsh</code>、<code>nushell</code></td><td>从 Welcome「终端」页或 pacman 安装</td></tr>
<tr><td>提示符</td><td><code>starship</code></td><td>深色 <code>linxira-dark</code> 默认；浅色 <code>linxira-light</code> 可选</td></tr>
</table>

<h2>安装与切换</h2>
<p>从欢迎中心的「终端」页安装 shell 最省事：点选 fish / nushell / zsh，安装事务仍由快速配置系统运行时完成。也可以直接用 pacman：</p>

```
sudo pacman -S fish
sudo pacman -S zsh
sudo pacman -S nushell
```

<p>安装不会自动改登录 shell。确认新 shell 可用后，只对当前用户切换：</p>

```
chsh -s /usr/bin/fish
chsh -s /usr/bin/zsh
chsh -s /usr/bin/nu
```

<p>重新登录后生效。查看当前登录 shell：</p>

```
echo "$SHELL"
getent passwd "$USER" | cut -d: -f7
```

<h2>应用 Linxira 审查过的配置</h2>
<p>ISO 已把配置放到 <code>/etc/skel</code>；新用户首次登录就会得到 bash / fish / zsh / nushell 的默认配置与 <code>/etc/linxira/shell/starship.toml</code>。已有用户想手动套用同一套配置，可从源仓库执行：</p>

```
git clone https://github.com/Linxira-OS/linxira-shell.git
cd linxira-shell
./apply.sh fish linxira-dark
```

<p><code>apply.sh</code> 只写当前用户的 home 目录：</p>

<ul>
<li>配置写入 <code>~/.config/linxira/shell.sh</code>、<code>~/.config/linxira/starship.toml</code> 与对应 shell 的配置文件；</li>
<li>已有文件先备份为 <code>*.linxira-backup</code>；</li>
<li>不提权，也不执行 <code>chsh</code>。</li>
</ul>

<p>可用主题：</p>

```
./apply.sh fish linxira-dark
./apply.sh nushell linxira-light
```

<h2>Starship 与终端配色</h2>
<p>Starship 是四套 shell 共用的提示符层；每个 shell 仍保留自己的补全、语法高亮和自动建议。主题只改提示符与配色，不改 shell 行为：</p>

```
starship --version
starship config
```

<p>深色是默认主题，适合大多数终端与编辑器；浅色主题用于亮色桌面或投影环境。两套主题都在 <code>linxira-shell/themes/</code>，颜色值来自 Linxira 品牌 token。</p>

<h2>和 Zeta 终端的关系</h2>
<p>Zeta 的终端工作区默认使用 Nushell，并读取同一份 Starship 深色主题；这是应用自己的终端，不改变系统登录 shell。系统侧仍是 bash / fish / zsh / nushell 各自可选。</p>

<h2>故障排查</h2>
<table>
<tr><th>现象</th><th>检查</th></tr>
<tr><td>新 shell 没生效</td><td><code>echo "$SHELL"</code> 看的是登录 shell；重新登录，不要只开新标签页</td></tr>
<tr><td>提示符没变</td><td>确认 <code>starship</code> 已安装，且当前 shell 配置里设置了 <code>STARSHIP_CONFIG</code></td></tr>
<tr><td>配置丢失</td><td>从 <code>*.linxira-backup</code> 恢复；或重新执行 <code>apply.sh</code></td></tr>
<tr><td>不想用 Linxira 主题</td><td>删掉 <code>~/.config/linxira/starship.toml</code>，恢复自己的配置；不会影响系统</td></tr>
</table>

<div class="note">
<p>系统级默认配置在 <code>/etc/skel</code> 与 <code>/etc/linxira/shell/</code>，属于只读参考；不要直接改这两个位置来定制个人环境。个人配置放 home 目录。</p>
</div>

<h2>相关</h2>
<ul>
<li><a href="/zh/docs/quick-start/">快速开始</a>：装完系统后的第一组命令</li>
<li><a href="https://github.com/Linxira-OS/linxira-shell" target="_blank">linxira-shell</a>：profile、主题与校验脚本</li>
<li><a href="https://linxira-os.github.io/linxira-wiki/software/shell/" target="_blank">Wiki：Shell 设计边界</a></li>
</ul>
