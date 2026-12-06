---
title: "2026.12.05: fixing the Plasma install failure (catalog 3.6.1)"
date: 2026-12-05
tag: announcement
lang: en
desc: "This build fixes the installer error display manager unit is missing: plasmalogin.service. catalog 3.6.1 adds plasma-login-manager to desktop-plasma; includes the full checksum, package versions, verification and boundaries."
---

# 2026.12.05: fixing the Plasma install failure

This is a fix round, not a feature release. It addresses one failure: after choosing KDE Plasma, the installer aborted with:

```text
display manager unit is missing: plasmalogin.service
```

## Version information

- File: `linxira-2026.12.05-x86_64.iso`
- Size: **5.54 GB** (5,541,748,736 bytes)
- SHA-256: `38e74352a24fffcdccc1f473b397b507c643154d65863517bb16bd7a5c71aec1`
- Type: **test image**, not a stable release
- Download: `https://gitcode.com/BOHUYESHAN-APB/Linxira-os`
- Verify with `sha256sum -c SHA256SUMS` after downloading.

## Root cause

The `plasma-login-manager` package itself was not broken. Arch's `plasma-login-manager 6.8.3-1` does ship:

```text
usr/lib/systemd/system/plasmalogin.service
```

The real cause was the **catalog's Plasma desktop package list**:

1. The old ISO embedded `catalog-v3.json` from `linxira-catalog 3.6.0-5`, pinned to the old commit `f1a9e6b`.
2. In that version, `desktop-plasma.artifact.ids` contained `sddm` but not `plasma-login-manager`.
3. `linxirapacstrap` only adds catalog artifact IDs to `selectedPackages`; `offline-candidate-packages.x86_64` only puts packages into the offline repository, it does not add them to the install selection.
4. The target therefore had a Plasma session but no `plasmalogin.service`; `linxirasession` failed while configuring the display manager.

The catalog source at `9c3bfd2` already contained the fix, but no new formal release had been published. The automatic sync script follows the latest formal Release, so it kept reverting the pin to `f1a9e6b`, and the ISO kept shipping the old list.

## What changed

- `linxira-catalog` is released as **3.6.1** (Release `v3.6.1`, source commit `9c3bfd2`).
- `linxira-catalog-3.6.1-1-any.pkg.tar.zst` is published in `linxira-packages`.
- `desktop-plasma.artifact.ids` now contains `plasma-meta` and `plasma-login-manager`; `sddm` is no longer in that list.
- The new ISO's offline repository contains `plasma-login-manager-6.8.3-1-x86_64.pkg.tar.zst`, and the package contains `usr/lib/systemd/system/plasmalogin.service`.
- Chinese installs keep Fcitx5 + Rime enabled by default: `/etc/skel/.config/fcitx5/config` sets `ActiveByDefault=True`, enables Rime only, and uses Luna Pinyin for Simplified Chinese.
- Calamares is `3.3.14-19`; the branding page keeps the `noexpand` 800x520 layout.

## Main package versions on the image

```text
linxira-catalog                3.6.1-1
linxira-components             0.8.3-4
linxira-component-manager      0.1.9-1
linxira-config-hub             2.6.7-1
linxira-update                 0.1.15-1
linxira-welcome                1.2.7-1
linxira-package-center         0.2.5-1
linxira-completion-agent       0.1.3-1
linxira-gaming-manager         0.3.2-1
linxira-hardware-driver-manager 0.4.2-1
linxira-recovery-diagnostics   0.3.2-1
linxira-crash-watch            0.1.4-1
linxira-hwd-detector           1.23.0-3
linxira-kernel-manager         0.1.2-1
linxira-wiki                   0.1.2-1
linxira-keyring                20260804-3
linxira-zeta                   1.5.21-1
linxira-zeta-c-bin             1.5.21-1
linxira-zeta-ide               1.5.20-1
shelly                         2.4.1.4-2
linxira-artwork                1.2.1-1
calamares                      3.3.14-19
plasma-login-manager           6.8.3-1
```

## Verification

- ISO tests: **238 passed, 9 skipped**.
- `sha256sum -c linxira-2026.12.05-x86_64.iso.sha256`: passed.
- Direct checks against the new ISO's `airootfs.sfs`:
  - `desktop-plasma` contains `plasma-meta` and `plasma-login-manager`;
  - the offline repository contains `plasma-login-manager-6.8.3-1`;
  - the package contains `usr/lib/systemd/system/plasmalogin.service`.
- The full 5.54 GB object is uploaded to GitCode LFS; the remote pointer OID matches `SHA256SUMS`.

## Boundaries

- This is a test image, not a stable release.
- No real Hyper-V GUI installation or UEFI boot test was performed in this round. Verification covers the build, static checks, ISO contents and the installer's package-selection chain. GUI installation still needs a real-machine retest.
- Older ISOs do not receive this fix: the problem is in the catalog shipped on the install media. Installed systems are unaffected; use this ISO when reinstalling.
- Installed systems can still get `linxira-catalog 3.6.1` and the rest of the rolling updates with `sudo pacman -Syu`.

## WSL release

The WSL root filesystem is published separately, not inside the ISO:

- File: `linxira-wsl-2026.12.04-x86_64.tar.gz`
- Size: 599,142,158 bytes (~599 MB)
- SHA-256: `fb8a25c491d9fcf6154407c149371c3c82be479a6d23120825ff9249c8d0e348`
- Release: `https://github.com/Linxira-OS/linxira-wsl/releases/tag/v2026.12.04`
- Import: `wsl --import linxira C:\wsldata linxira-wsl-2026.12.04-x86_64.tar.gz --version 2`

The WSL image is a CLI-first product rootfs: systemd is enabled and it includes Linxira Config, component management, updates, Wiki, catalog, the completion agent and crash watch. It does not include a desktop session, Zeta or Bio SDK. It is updated from the rolling repositories and does not have to be built on the same day as the ISO.
