---
title: "系统软件一览"
section: apps
order: 2
---

# 系统软件一览

Linxira 自带一组自研组件。**它们不是应用商店里的软件**，而是系统的一部分；这里按「出问题时找谁」组织。

## 一句话职责

| 组件 | 职责 | 入口 |
|---|---|---|
| `linxira-config` | 配置总入口：镜像、SSH、网络、安全、环境变量、诊断、system 工作区 | `linxira-config` / `linxira-config tui` |
| `linxira-components` | **唯一**的事务化安装/卸载：计划、确认、提权执行、回执 | `linxira-components` |
| `linxira-package-center` | 软件目录与已安装状态的图形界面 | 应用菜单 |
| `linxira-component-manager` | 组件与能力的图形界面 | 应用菜单 |
| `linxira-update` | 系统更新与更新托盘 | 托盘 / `linxira-update` |
| `linxira-welcome` | 首次启动引导与状态检查 | 首次登录自动弹出 |
| `linxira-crash-watch` | 崩溃捕获、日志摘录、积攒/统一会话处理、周期归档与调试工作区 | `linxira-crash` / 通知动作 |
| `linxira-recovery-diagnostics` | 起不来时的恢复就绪检查与修复计划 | 恢复入口 |
| `linxira-kernel-manager` | 内核策略与启动状态 | 设置内 |
| `linxira-hardware-driver-manager` | 驱动策略、DKMS 报告 | 设置内 |
| `linxira-hwd-detector` | **只读**硬件检测，产出硬件事实 | 被其它组件调用 |
| `linxira-gaming-manager` | 游戏库、兼容层启动、用户备份 | 应用菜单 |
| `linxira-completion-agent` | 首次联网后的补全计划 | 自动/手动触发 |
| `linxira-catalog` | 软件目录数据（JSON），不是界面 | 被读取 |

## 该用哪个

| 你想做 | 用这个 | 不要用 |
|---|---|---|
| 装/卸软件 | `linxira-components` | 直接 `pacman -S` 跳过事务记录 |
| 换镜像源 | `linxira-config mirror` | 手改 `mirrorlist` |
| 开 SSH | `linxira-config ssh on` | 手动 `systemctl enable sshd` |
| 看系统状态 | `linxira-config status` | — |
| 系统崩了 | `linxira-recovery-diagnostics` | 反复重启 |
| 程序闪退 / 修系统 | `linxira-crash`（debug 工作区） | 只截图 |
| 让 Zeta 帮改系统 | `linxira-config agent open system`（system 工作区） | 直接把密码交给 agent |

## 权限模型

- 只读命令（`status`、`list`、`show`）**不需要 root**
- 写操作走 `linxira-components`，由 polkit 逐次询问
- 不要直接 `sudo`/`su`/`doas`/`run0` 执行这些组件的写路径

## 常驻情况

登录时自动启动的有 `linxira-welcome`（仅首次）、更新托盘，
以及随用户 preset 启用的 `linxira-crash-watch.service`。崩溃监视只做捕获、
记录与通知（0 token）；只有用户在通知或 CLI 中显式触发时才启动 Zeta。

## Zeta 工作区

桌面版预装 Zeta（`zetacode`）。系统固定提供两个工作区，都是当前用户拥有的普通目录，
不是特权落点，也不是 Zeta 的沙箱：

| 工作区 | 路径 | 用途 | 入口 |
|---|---|---|---|
| `system` | `~/Linxira/system` | 帮助用户审查、改造系统 | `linxira-config agent open system` |
| `debug` | `~/Linxira/debug` | 修复系统与崩溃排查 | `linxira-crash open` / `linxira-crash investigate <id>` |

Welcome 主页也提供这两个工作区的固定入口：每个工作区都有「打开文件夹」与「打开新的
Zeta 会话」两个按钮；每次点击 Zeta 按钮都会新开终端并启动独立的 Zeta 进程/会话，
不复用已有窗口。

```bash
linxira-config agent status --json   # 查看两个固定工作区
linxira-crash open                   # 在 debug 工作区启动 Zeta
linxira-config agent open system     # 在 system 工作区启动 Zeta
```

Zeta 以当前用户身份运行，能正常访问网络与 `~/.zeta`；需要 root 的改动仍由用户在终端
认证。`linxira-crash-watch` 通过 systemd 用户管理器启动独立的 transient unit 来运行
通知唤起的 Zeta，因此不继承采集服务的限制。

崩溃通知提供「立即解决」「积攒」「统一处理」等动作：可以直接启动一个会话处理当前崩溃，
也可以先把多次崩溃积攒进 backlog，再用 `linxira-crash batch` 在一个会话里统一处理。
每个事件都会按时间窗口截取 journal 与 pacman 日志并带上 tags（记录在 `logs[]` 中，
不使用布尔字段），供 agent 判断同一时段的改动是否造成多个连续问题；修复后用
`linxira-crash resolve <id>` 结案，守护进程会定期把已关闭且超过保留期的批次归档到
`~/Linxira/debug/archive/`。

## 相关

- 命令行细节：[linxira-config 用例](/zh/docs/config-hub-examples/)
- 每个组件的设计边界：[Wiki 项目总览](https://linxira-os.github.io/linxira-wiki/项目总览/)
