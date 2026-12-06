---
title: "2026.12.05：修复 Plasma 安装失败（catalog 3.6.1）"
date: 2026-12-05
tag: announcement
lang: zh
desc: "本版修复安装器在 Plasma 安装时报 display manager unit is missing: plasmalogin.service：catalog 3.6.1 将 plasma-login-manager 纳入 desktop-plasma。附完整校验值、随盘版本、验证结果和边界。"
---

# 2026.12.05：修复 Plasma 安装失败

这是一个修复轮，不是新功能版。它只解决一个问题：安装器选择 KDE Plasma 后，安装阶段报：

```text
display manager unit is missing: plasmalogin.service
```

## 版本信息

- 文件：`linxira-2026.12.05-x86_64.iso`
- 大小：**5.54 GB**（5,541,748,736 字节）
- SHA-256：`38e74352a24fffcdccc1f473b397b507c643154d65863517bb16bd7a5c71aec1`
- 类型：**测试镜像**，不是正式版
- 下载：`https://gitcode.com/BOHUYESHAN-APB/Linxira-os`
- 校验：下载后执行 `sha256sum -c SHA256SUMS`

## 根因

问题不在 `plasma-login-manager` 包本身。Arch 的 `plasma-login-manager 6.8.3-1` 确实提供：

```text
usr/lib/systemd/system/plasmalogin.service
```

真正的原因是 **catalog 的 Plasma 桌面选包列表缺少它**：

1. 旧 ISO 内的 `catalog-v3.json` 来自 `linxira-catalog 3.6.0-5`，固定在旧提交 `f1a9e6b`。
2. 该版本的 `desktop-plasma.artifact.ids` 只有 `sddm`，没有 `plasma-login-manager`。
3. `linxirapacstrap` 只把 catalog artifact 里的包加入 `selectedPackages`；`offline-candidate-packages.x86_64` 只负责把包放进离线仓库，不会自动加入安装选择。
4. 因此目标系统装了 Plasma 会话，却没有 `plasmalogin.service`，`linxirasession` 在配置显示管理器时直接失败。

catalog 源码 `9c3bfd2` 已经包含修复，但当时没有发布新的正式 release；自动同步脚本按“最新正式 Release”回退到了旧的 `f1a9e6b`，所以 ISO 一直带着旧列表。

## 修复内容

- `linxira-catalog` 发布 **3.6.1**（Release `v3.6.1`，源码提交 `9c3bfd2`）。
- 包 `linxira-catalog-3.6.1-1-any.pkg.tar.zst` 已同步到 `linxira-packages`。
- `desktop-plasma.artifact.ids` 现在包含 `plasma-meta` 和 `plasma-login-manager`，不再包含 `sddm`。
- 新 ISO 的离线仓库包含 `plasma-login-manager-6.8.3-1-x86_64.pkg.tar.zst`，包内已确认存在 `usr/lib/systemd/system/plasmalogin.service`。
- 中文安装环境继续默认启用 Fcitx5 + Rime：`/etc/skel/.config/fcitx5/config` 写入 `ActiveByDefault=True`，只启用 Rime，简体使用 Luna Pinyin。
- Calamares 为 `3.3.14-19`，品牌页保持 `noexpand` 800x520 布局。

## 随盘主要版本

```text
linxira-catalog               3.6.1-1
linxira-components            0.8.3-4
linxira-component-manager     0.1.9-1
linxira-config-hub            2.6.7-1
linxira-update                0.1.15-1
linxira-welcome               1.2.7-1
linxira-package-center        0.2.5-1
linxira-completion-agent      0.1.3-1
linxira-gaming-manager        0.3.2-1
linxira-hardware-driver-manager 0.4.2-1
linxira-recovery-diagnostics  0.3.2-1
linxira-crash-watch           0.1.4-1
linxira-hwd-detector          1.23.0-3
linxira-kernel-manager        0.1.2-1
linxira-wiki                  0.1.2-1
linxira-keyring               20260804-3
linxira-zeta                  1.5.21-1
linxira-zeta-c-bin            1.5.21-1
linxira-zeta-ide              1.5.20-1
shelly                        2.4.1.4-2
linxira-artwork               1.2.1-1
calamares                     3.3.14-19
plasma-login-manager          6.8.3-1
```

## 验证结果

- ISO 测试：**238 passed, 9 skipped**。
- `sha256sum -c linxira-2026.12.05-x86_64.iso.sha256`：通过。
- 从新 ISO 的 `airootfs.sfs` 直接核对：
  - catalog 的 `desktop-plasma` 包含 `plasma-meta`、`plasma-login-manager`；
  - 离线仓库包含 `plasma-login-manager-6.8.3-1`；
  - 包文件包含 `usr/lib/systemd/system/plasmalogin.service`。
- GitCode LFS 已上传完整 5.54 GB 对象，远端指针 OID 与 `SHA256SUMS` 一致。

## 边界

- 这是测试镜像，不宣称稳定版。
- 本轮 **没有做真实 Hyper-V GUI 安装/UEFI 启动验证**；上述验证覆盖构建、静态检查、ISO 内容与安装包选择链路。GUI 安装仍需实机复测。
- 旧 ISO 不会自动获得此修复：问题发生在安装介质内的 catalog，已经装好的系统不受影响；需要重装时请使用本版 ISO。
- 已安装系统仍可通过 `sudo pacman -Syu` 获取 `linxira-catalog 3.6.1` 及其余滚动更新。

## WSL 同步发布

WSL 根文件系统单独发布，不在 ISO 内：

- 文件：`linxira-wsl-2026.12.04-x86_64.tar.gz`
- 大小：599,142,158 字节（约 599 MB）
- SHA-256：`fb8a25c491d9fcf6154407c149371c3c82be479a6d23120825ff9249c8d0e348`
- Release：`https://github.com/Linxira-OS/linxira-wsl/releases/tag/v2026.12.04`
- 导入：`wsl --import linxira C:\wsldata linxira-wsl-2026.12.04-x86_64.tar.gz --version 2`

WSL 镜像是 CLI 优先的产品 rootfs：systemd 已启用，包含 Linxira Config、组件管理、更新、Wiki、catalog、补全代理与崩溃监视；不包含桌面会话、Zeta 或 Bio SDK。它随滚动仓库更新，不要求与 ISO 同日构建。
