---
title: "新手向导"
section: start
order: 1
---

<h1>新手向导</h1>
<p>第一次用 Linux？从这里开始——终端基础、查资料、中文环境、桌面选择。</p>

<p class="notice"><strong>Linux 新手？</strong> 我们强烈推荐先从 <a href="https://linuxmint.com/" target="_blank" rel="noopener">Linux Mint</a> 入门。熟悉一定 Linux 之后，建议先使用 <a href="https://cachyos.org/" target="_blank" rel="noopener">CachyOS</a> 等 Arch Linux 发行版，再来使用 Linxira OS——我们更接近原生 Arch Linux 的体验，需要一定的 Linux 经验。</p>

<h2>Linxira 是什么</h2>
<p>Linxira 是一台基于 Arch Linux 的 Agent 原生桌面：默认带 KDE Plasma 桌面，装完即可用。你不需要理解发行版之类的概念，把它当成「一台能让 Agent 直接干活的 Linux 电脑」就好。</p>

<h2>终端基础</h2>
<p>打开终端：KDE 开始菜单 → Terminal（Konsole），或快捷键 <code>Ctrl+Alt+T</code>。</p>
<p>最常用的命令：</p>
<table class="keylist">
<thead>
<tr><th>命令</th><th>作用</th></tr>
</thead>
<tbody>
<tr><td><code>pwd</code></td><td>显示当前所在目录</td></tr>
<tr><td><code>ls</code></td><td>列出当前目录的文件</td></tr>
<tr><td><code>cd 目录名</code></td><td>进入指定目录</td></tr>
<tr><td><code>sudo 命令</code></td><td>以管理员身份运行（首次会要密码，输入时不显示字符）</td></tr>
<tr><td><code>sudo pacman -Syu</code></td><td>更新整个系统</td></tr>
<tr><td><code>sudo pacman -Ss 关键词</code></td><td>搜索软件</td></tr>
<tr><td><code>sudo pacman -S 包名</code></td><td>安装软件</td></tr>
<tr><td><code>sudo pacman -Rns 包名</code></td><td>卸载软件</td></tr>
<tr><td><code>man 命令</code></td><td>查看命令手册（按 q 退出）</td></tr>
</tbody>
</table>
<p>报错怎么办：终端输出是英文——把错误信息复制到搜索框里搜。绝大多数问题都有人遇到过，网上有现成答案。</p>

<h2>遇到问题去哪查：Arch Wiki</h2>
<p>Arch 官方维基由全球 Linux 用户共同维护，Linxira 基于 Arch，里面的答案直接适用。打开 <a href="https://wiki.archlinux.org/" target="_blank">https://wiki.archlinux.org/</a>，用页面里的搜索框搜索即可。</p>
<p>想看中文版：页面左上角语言菜单选「中文（简体）」，对应条目 URL 会带 <code>(简体中文)</code> 后缀。例如 Pacman 条目中文版：<a href="https://wiki.archlinux.org/title/Pacman_(%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87)" target="_blank">https://wiki.archlinux.org/title/Pacman_(简体中文)</a>。</p>
<p>常用条目速查：</p>
<table class="keylist">
<thead>
<tr><th>主题</th><th>建议搜的条目名</th></tr>
</thead>
<tbody>
<tr><td>装软件</td><td>Pacman</td></tr>
<tr><td>桌面</td><td>KDE</td></tr>
<tr><td>输入法</td><td>Fcitx5（按需安装）</td></tr>
<tr><td>中文环境</td><td>Localization / 简体中文</td></tr>
<tr><td>显卡</td><td>NVIDIA / AMDGPU</td></tr>
<tr><td>声音</td><td>PipeWire</td></tr>
<tr><td>网络</td><td>Network configuration</td></tr>
<tr><td>引导与恢复</td><td>GRUB / Btrfs</td></tr>
<tr><td>系统备份</td><td>Timeshift</td></tr>
</tbody>
</table>
<p>官网其他入口：主页导航「下载 / 文档 / 生态 / 路线图 / 博客」；Linxira 源码与仓库在 <a href="https://github.com/Linxira-OS" target="_blank">https://github.com/Linxira-OS</a>。</p>

<h2>中文环境</h2>
<p>安装时选了中文 → 语言与区域（<code>zh_CN.UTF-8</code>）已配置好；中文输入法不预装，需要时再自行安装。</p>
<p>装完是英文、想换中文：KDE 系统设置 → 区域与语言（Language）→ 添加「简体中文」→ 拖到列表顶部 → 登出再登录。个别应用仍显示英文时，可补装语言包：</p>

```
sudo pacman -S firefox-i18n-zh-cn libreoffice-still-zh-cn
```

<p>需要中文输入法时（系统默认不预装）：</p>
<p class="term-item"><strong>1) 安装 Fcitx5 + Rime</strong> — 执行 <code>sudo pacman -S fcitx5 fcitx5-configtool fcitx5-gtk fcitx5-qt fcitx5-rime rime-luna-pinyin</code>。</p>
<p class="term-item"><strong>2) KDE Wayland 配置</strong> — 系统设置 → 虚拟键盘 → 选择「Fcitx 5」，然后重新登录。不要在 <code>/etc/environment</code> 中写死 <code>GTK_IM_MODULE</code> / <code>QT_IM_MODULE</code>，否则 Fcitx 会弹出 Wayland 诊断提示。</p>
<p class="term-item"><strong>3) 切换与诊断</strong> — 切换快捷键 <code>Ctrl+Space</code>；仍不行时执行 <code>fcitx5-diagnose | head -n 100</code>。不要同时装 ibus 等其他输入法框架，以免冲突。</p>

<p>locale 未生效（<code>locale</code> 命令输出异常）时：<code>sudo nano /etc/locale.gen</code> 取消 <code>zh_CN.UTF-8 UTF-8</code> 行的注释，然后执行 <code>sudo locale-gen</code>。</p>

<h2>桌面环境选择</h2>
<p>默认桌面是 KDE Plasma；安装时在「桌面环境」一步可选 KDE Plasma、COSMIC 或无桌面（两档）；装完后随时可自行安装其他桌面（Plasma、COSMIC、GNOME 等）。「无头模式」只是临时关掉桌面把内存让给计算任务，不是换桌面。详见 <a href="/zh/docs/desktop/">桌面与服务器模式</a>。</p>
