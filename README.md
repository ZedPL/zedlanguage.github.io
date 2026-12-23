# Zed Programming Language Website (`zedpl.org`)

Official public website, universal installers (`install.sh` / `install.ps1`), interactive
playground, and hardware-PMU benchmark portal for the **Zed** programming language
([https://zedpl.org/](https://zedpl.org/)).

## Current Toolchain, Verification & Distribution Highlights (`ZedPL/zedc` `main`)

- **Multi-Call Official Binaries (`zedpl`) Across 16 Cross-Platform Channels:** Ships multi-call
  **`zedc`** (compiler / formatter / test / audit / profile / RP-DAG LSP / 20-tool MCP),
  **`zedi`** ("Jedi" — standalone interpreter, JIT script runner, and interactive REPL), and
  **`zedsh`** (interactive & scripting shell with single-stream `|` pipes & `with prop: val`
  routing) via Homebrew, Scoop, WinGet, Chocolatey, **Omarchy & Arch Linux (`zedpl-bin` direct
  `pacman` repo at `https://zedpl.org/arch/$arch` + `omacom/omarchy-pkgs` recipe for
  `omarchy pkg add zedpl-bin`)**, Arch AUR *(deferred/paused while AUR sign-ups remain closed)*,
  COPR, APT/RPM (`.deb`/`.rpm`), Nix flake, npm (`@zedpl/cli`), PyPI (`zedpl`), mise/asdf,
  Docker/GHCR (`ghcr.io/zedpl/zedpl`), universal SHA-256-verified installers
  (`https://zedpl.org/install.sh` & `https://zedpl.org/install.ps1`), VS Code Marketplace
  (`zedpl.zed-language-server` / Open VSX), and signed GitHub Releases (macOS Developer ID
  `org.zedpl.*` notarization, Windows Authenticode, SLSA provenance).
- **9/9 Cross-OS × Cross-ISA CI, `S0` Guard Tree-Shaking & Specialized Backends:** Passes **9/9
  Cross-OS × Cross-ISA CI** across Linux (`x86_64`, `aarch64`), macOS (`x86_64`, `aarch64`),
  Windows (`x86_64`, `aarch64` with bidirectional Unix-structured paths `/c/...` &
  `//srv/sh/...`), QEMU (`aarch64`, `riscv64`), and WASI Preview 1 (`wasm32-wasi`) — with
  compile-time `S0` folding of `target_os()` / `target_isa()` / `TargetSpec` guards erasing
  100% of unselected OS/ISA branches, strings, and platform adapters to `0 B` per binary — plus
  GPU (CUDA PTX / Vulkan SPIR-V) and pure-Zed HDL (SystemVerilog / FIRRTL) & MCU (ARM Cortex-M /
  RISC-V RV32IMAC / AVR8) backend packages.
- **Pure-Zed Self-Compilation & Core-0 Hardware-PMU Benchmarks:** Pure-Zed `stage2 -> stage3`
  self-compilation runs in **`7.95s`** (**`3.02×` faster** & **`5.00×` smaller** at
  **`4.53 MB`** stripped vs. Cranelift-Speed `stage1` `24.00s` / `22.69 MB`, bit-identical
  SHA-256), while pure-Zed `zedc_full` native ELF64 `build` emits standalone `x86_64-linux`
  executables down to **`568 B`**. Verified pre-opt-blitz Core-0 hardware-PMU baselines deliver
  **`7/8` Core-0 benchmarks beating `gcc -O3` C11** at **`0.69x` wall geomean** (`238-286 KB`
  stripped ELFs) with Okabe-Ito pure-Zed SVGs rendered via `libzed.charting` (zero Seaborn).
  *(Post-optimization-blitz pure-Zed benchmarks will refresh these baselines once the
  optimization blitz completes.)*
- **Formal Soundness, Package Closure & Rattle/Rain Pure-Zed Upgrades:** **`2,241` zero-trust
  Lean 4 theorems** (`2,241/2,241` `#guard_msgs in #print axioms` guards, `0` `sorry`, `0`
  custom axioms under `lean --trust=0 -DwarningAsError=true`, including Rideau–Leroy
  `regalloc_verify`, boundary-only NaN canonicalization, PLDI-2025 Labeled Union-Find
  `x = y + c`, and post-link `@stack` SCC certification), `@refines(by:)` + `S0`-erased
  `lemma(p)`, exact Payne–Hanek `<= 0.5 ULP` elementary math, Pettis–Hansen PGO layout,
  **`22/22` legacy Rust bootstrap packages closed** (`>= 95.00%` unrounded R/F/L coverage) &
  **`23/23` pure-Zed `zed/backend` packages sealed** (`>= 95%` real coverage), 4-way `< 1 MB`
  stripped ELF parity (`live_objects() == 0`), and Rattle/Rain audit tools (`zedc proof --audit`,
  `zedc kernel-gate`, `zedc cache`, `zedc opt-audit`, `zedc sim` VOPR simulator, `zedc profile`
  Quartz critical-path tracer).
- **Nanosecond Monotonic Timers, Immutable `Random`, UMP Static Perceus & Fast Data Structures:**
  Low-overhead nanosecond monotonic timers (Linux vDSO `CLOCK_MONOTONIC`, macOS
  `CLOCK_UPTIME_RAW`, Windows 128-bit QPC, WASI `clock_time_get`) alongside wall clocks;
  immutable value-threaded **`Random`** (`Random.from_seed` deterministic Xoshiro256++ PRNG with
  `split()`, plus `Random.system` ChaCha20 CSPRNG with continuous NIST SP 800-90B Repetition
  Count & Adaptive Proportion entropy health monitoring and fail-closed
  `#insufficientEntropy`/`#entropyHealthFailed`/`#nonCryptoRng` errors); explicit `@sentinel`,
  disjoint domain-atom rewrites, statically total bounded `byte_at`/`char_at`,
  `OutcomeDisjointRestitution`, SIMD tag-window `FlatMap` (`87.5%` load, zero tombstones) &
  radix-16 persistent `PMapBTree`, static RC elision, in-place `RC == 1` reuse, and
  cross-function UMP producer-consumer fusion (`0 B` intermediate heap), plus `118.59x`
  nested-record `Theta` SROA, `42.53x` serial `ParBool` fast path, and `12.33x` inline 14B SSO /
  112-bit `SmallStr`/`SmallBytes` slicing.
- **20-Tool LSP-Backed MCP `2024-11-05` Server (`zedc mcp`) & RP-DAG Dirty-Cone LSP Splicing:**
  Exposes **20 tools** (7 core compiler/skill tools + **13 `lsp_*` semantic tools**, including
  `lsp_ast_match` / `zedc query --ast-match` with conflict-free `${var:kind}` slots & JSON span
  maps), backed by native **RP-DAG dynamic-input dirty-cone LSP AST splicing** (minimal
  dirty-cone transitive closure recomputation for changed vs. unchanged dynamic inputs), plus
  `resources/*` and `prompts/*`.

## Companion `ZedPL` Repositories & Links

- **Website:** [https://zedpl.org/](https://zedpl.org/)
- **X / Twitter:** [@ZedLang](https://x.com/ZedLang)
- **Compiler & Specification:** [https://github.com/ZedPL/zedc](https://github.com/ZedPL/zedc)
- **Documentation Wiki:** [https://github.com/ZedPL/zedc/wiki](https://github.com/ZedPL/zedc/wiki)
- **Standard Library:** [https://github.com/ZedPL/libzed](https://github.com/ZedPL/libzed)
- **Cross-Language Benchmarks:**
  [https://github.com/ZedPL/zed-benchmarks](https://github.com/ZedPL/zed-benchmarks)
- **Language-Design Defect Catalog:**
  [https://github.com/ZedPL/make-no-mistakes](https://github.com/ZedPL/make-no-mistakes)
- **VS Code Extension:**
  [`zedpl.zed-language-server`](https://marketplace.visualstudio.com/items?itemName=zedpl.zed-language-server)
