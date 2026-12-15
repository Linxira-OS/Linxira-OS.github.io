---
title: "常见问题"
section: reference
order: 1
---

<h1>常见问题</h1>

<h2 onclick="this.classList.toggle('open'); this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none';">Linxira OS 是什么？</h2>
<div class="answer" style="display:none;">
<p>Linxira OS 是直接基于 Arch Linux 构建的独立桌面发行版，目标是开箱即用的工作站体验：KDE Plasma 桌面、官方 Arch 仓库、签名自研软件仓库，以及经过审核的软件生态。它与 Arch Linux、Arch Linux ARM 无隶属关系。</p>
</div>

<h2 onclick="this.classList.toggle('open'); this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none';">当前版本可用吗？</h2>
<div class="answer" style="display:none;">
<p>当前镜像随盘带崩溃监视与 <code>diagnose-crash</code> 技能，桌面只提供 Plasma 与 COSMIC。Arch 为滚动发行，旧镜像不保留；请从<a href="/zh/download/" style="color:#20B8B0;">下载页</a>获取最新版本并校验 SHA-256。</p>
</div>

<h2 onclick="this.classList.toggle('open'); this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none';">如何安装软件？</h2>
<div class="answer" style="display:none;">
<p>系统预装 <a href="/zh/docs/apps/">Shelly</a> 图形包管理器；也可直接用 <code>pacman</code>。软件目录 107 条（77 条已审核）见 <a href="/zh/docs/ecosystem/">软件生态</a>。自研软件从签名仓库 <code>[linxira]</code> 安装。</p>
</div>

<h2 onclick="this.classList.toggle('open'); this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none';">为什么有些软件列表里看不到？</h2>
<div class="answer" style="display:none;">
<p>软件生态经过 catalog v3 审查：许可证、来源、可用性三级分级。AUR/Flathub 来源、专有软件需显式审查；敏感类（如代理工具）被政策锁定不提供。审查通过后会自动放行。</p>
</div>

<h2 onclick="this.classList.toggle('open'); this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none';">如何配置镜像源？</h2>
<div class="answer" style="display:none;">
<p>用 <code>linxira-config mirror &lt;生态&gt; auto</code> 自动测速选最快源（支持 Arch/npm/PyPI/AUR/Go/Flatpak），如 <code>linxira-config mirror pip auto</code>。</p>
</div>

<h2 onclick="this.classList.toggle('open'); this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none';">如何远程访问系统？</h2>
<div class="answer" style="display:none;">
<p><code>linxira-config ssh on</code> 开启 sshd，<code>linxira-config ssh authorized add "&lt;公钥&gt;"</code> 授权密钥。完整教程见 <a href="/zh/docs/remote-access/">远程访问（SSH）</a>。</p>
</div>

<h2 onclick="this.classList.toggle('open'); this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none';">如何参与贡献？</h2>
<div class="answer" style="display:none;">
<p>所有自研仓库开源托管在 <a href="https://github.com/Linxira-OS" target="_blank">GitHub</a>。源码可复现构建（PKGBUILD 固定 commit + sha256），见 <a href="/zh/docs/building/">构建 ISO</a> 与 <a href="/zh/docs/contributing/">参与贡献</a>。</p>
</div>

<h2 onclick="this.classList.toggle('open'); this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none';">AUR 包安全吗？</h2>
<div class="answer" style="display:none;">
<p>AUR 不是仓库，是用户提交的构建脚本，包在本机编译、没有签名担保，风险由你承担。系统默认不启用 AUR，也不预装 helper；要用就先把 PKGBUILD 和 .install 读完，确认 source 与校验和。来源分级与信任模型见 <a href="/zh/docs/maintenance-security/">维护、信任与软件安全</a>。</p>
</div>

<h2 onclick="this.classList.toggle('open'); this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none';">能读 Windows 的 NTFS / ReFS 分区吗？</h2>
<div class="answer" style="display:none;">
<p>NTFS 可以：内核自带 <code>ntfs3</code>（5.15+）支持读写，7.1 起主线又合入了新 NTFS 驱动（与 ntfs3 并存），适合做双系统共享盘。ReFS 不行：它是 Windows 专有文件系统，Linux 没有可用驱动，无法挂载。挂载共享盘前请确保 Windows 已完全关机并关闭快速启动。</p>
</div>
