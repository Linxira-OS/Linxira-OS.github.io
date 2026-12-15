---
title: "Build strategy: Arch is the mainline, Ubuntu is an uncommitted possibility"
date: 2026-11-10
tag: announcement
lang: en
desc: "Arch x86_64 is the current mainline and the only committed product line. Ubuntu is only a possible direction, not committed: there is no timeline, and it may not happen in the next few years. There is currently no Ubuntu image and no schedule; at most there is internal apt-backend / exit-semantics proof-of-concept work. Only after Ubuntu publishes a stable release whose kernel has entered 7.x will we evaluate whether to build a long-term support edition on its LTS. NixOS is not a product line: Zeta already has Nix builds, and upstream Nix in a container is enough."
---

# Build strategy: Arch is the mainline, Ubuntu is an uncommitted possibility

> 2026-11-10 · Announcement

## The short version

- **Arch x86_64 is the current mainline and the only committed product line**: rolling updates, a monthly ISO snapshot, and removing `linxira-*` returns you to vanilla Arch.
- **Ubuntu is only a possible direction, not committed**: there is no timeline, and it may not happen in the next few years.
- **There is currently no Ubuntu image and no schedule**: at most there is internal apt-backend / exit-semantics proof-of-concept work, which is not a product promise.
- **Evaluation condition**: only after Ubuntu publishes a stable release whose kernel has entered 7.x will we evaluate whether to build a long-term support edition on its LTS.
- **NixOS is not a product line**: Zeta already has Nix builds; use upstream Nix in a container. We do not need to maintain a NixOS configuration.

## Ubuntu: a possible direction, not a roadmap

Ubuntu has a fixed cadence of LTS and interim releases, but that is external background only, not a Linxira schedule, and it implies no Ubuntu image or long-term support commitment. Whether and when to start an Ubuntu line is undecided, and it may not happen in the next few years.

There is only one evaluation condition: after Ubuntu publishes a stable release whose kernel has entered 7.x, we will evaluate whether to build a long-term support edition on its LTS.

## Promises per line

| Line | Base | Role | Cadence | Exit | Status |
|---|---|---|---|---|---|
| **Arch x86_64** | Arch Linux | Primary development machine; also inference | Rolling; planned monthly ISO snapshot | Remove `linxira-*`, return to vanilla Arch | Current mainline (only committed line) |
| **Ubuntu (possible direction)** | TBD: only an Ubuntu LTS after a stable release with a 7.x kernel | Uncommitted; at most internal apt-backend / exit-semantics proof of concept | No schedule | Must stay removable if ever started | Uncommitted |

There is currently no Ubuntu image and no schedule; internal proof-of-concept work does not constitute a product promise. Arch x86_64 is the only committed product line.

## NixOS: not a product line

Earlier we discussed a “NixOS configuration + VM reference”. The simpler conclusion:

- Zeta already provides Nix builds; install Zeta from upstream Nix inside a container or VM when needed.
- We do not need to maintain a NixOS configuration, flake or distribution promise.
- NixOS mirrors are unreliable in China and it is not a sensible product entry point for ordinary users.

So: **Nix is a tool for building/running Zeta, not a fourth Linxira product line.**

## China network and mirrors

- **Arch**: the best mirror coverage in China (TUNA, USTC, Aliyun and others); the monthly ISO is planned for GitCode / domestic object storage.
- **Ubuntu**: the official archive has Chinese mirrors (TUNA, USTC, Aliyun, Huawei Cloud and others); apt and ISOs can be served domestically. If an Ubuntu line is ever started, the installer will offer a domestic mirror option.
- **Chinese GPUs**: Moore Threads, Ascend and similar vendors ship drivers and toolchains mainly for Ubuntu. That is background for treating Ubuntu as a possible direction, not a schedule or commitment.
- **DGX Spark / N1X**: NVIDIA DGX OS is based on Ubuntu 26.04 LTS ARM64, but image downloads may be account- or network-gated. Support is an allowlist, not generic ARM.

## The boundaries we keep

1. **Thin and removable**: on Arch, removing every `linxira-*` package leaves a working vanilla Arch. If an Ubuntu line is ever started, it keeps the layer removable too.
2. **Common software only**: no sponsor bloat, no strange system-level components. Every catalog item carries source, license and trust level.
3. **Conservative supply chain**: AUR is off by default on Arch; if an Ubuntu line is started, unreviewed PPAs are off by default; vendor debs are reviewed and republished in our signed repository; `curl | sh` is not recommended.
4. **No home-grown kernel**: Arch uses the official latest kernel; if an Ubuntu line is started, it uses HWE or vendor kernels. No v3 / CachyOS-derived kernel until a complete automation pipeline exists.
5. **AI is optional**: no agent auto-runs by default. Crash Watch performs zero-token triage; analysis starts only when the user clicks, stays local, read-only, and is never uploaded.

## What happens next

- Keep the Arch mainline moving toward the monthly ISO snapshot and an exit test.
- Watch Ubuntu's direction and release cadence; there is currently no schedule and no image plan, and nothing constitutes a product promise.
