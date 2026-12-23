# Zed Programming Language Website (`zedpl.org`)

Official public website, universal installers (`install.sh` / `install.ps1`), interactive
playground, and hardware-PMU benchmark portal for the **Zed** programming language
([https://zedpl.org/](https://zedpl.org/)).

## Current Toolchain, Verification & Distribution Highlights (`ZedPL/zedc` `main`)

- **Three Official Binaries (`zedpl`) Across 15 Cross-Platform Channels:** Ships
  **`zedc`** (compiler / formatter / test / audit / RP-DAG LSP / 20-tool MCP), **`zedi`**
  ("Jedi" — standalone interpreter, JIT script runner, and interactive REPL), and **`zedsh`**
  (interactive & scripting shell with single-stream `|` pipes & `with prop: val` routing) via
  Homebrew, Scoop, WinGet, Chocolatey, AUR, COPR, APT/RPM (`.deb`/`.rpm`), Nix flake, npm
  (`@zedpl/cli`), PyPI (`zedpl`), mise/asdf, Docker/GHCR (`ghcr.io/zedpl/zedpl`), universal
  SHA-256-verified installers (`https://zedpl.org/install.sh` & `https://zedpl.org/install.ps1`),
  VS Code Marketplace (`zedpl.zed-language-server` / Open VSX), and signed GitHub Releases
  (macOS Developer ID `org.zedpl.*` notarization, Windows Authenticode, SLSA provenance).
- **Verified Cross-OS × Cross-ISA Support & Specialized Backends:** Verified across Linux
  (`x86_64`, `aarch64`, `riscv64` native + QEMU), macOS (`x86_64`, `aarch64`), Windows
  (`x86_64`, `aarch64` with bidirectional Unix-structured paths `/c/...` & `//srv/sh/...`),
  and WASI Preview 1 (`wasm32-wasip1`), plus GPU (CUDA PTX / Vulkan SPIR-V) and pure-Zed
  HDL (SystemVerilog / FIRRTL) & MCU (ARM Cortex-M / RISC-V RV32IMAC / AVR8) backend packages.
- **Core-0 Hardware-PMU Benchmarks (Verified Pre-Opt-Blitz Baselines):** **`7/8` Core-0
  benchmarks beating `gcc -O3` C11** at **`0.69x` wall geomean**, with **`238-286 KB` stripped
  ELFs** (down to **`536 B`** static-syscall Linux ELF64) and Okabe-Ito pure-Zed SVGs rendered
  via `libzed.charting` (zero Seaborn). *(Post-optimization-blitz pure-Zed benchmarks will
  refresh these baselines once the optimization blitz completes.)*
- **Formal Soundness & Package Closure:** **`2,188` zero-trust Lean 4 theorems**
  (`2,188/2,188` `#guard_msgs in #print axioms` guards, `2,238` definitions, `0` `sorry`/`admit`
  under `lean --trust=0 -DwarningAsError=true`), **`22/22` legacy Rust bootstrap packages
  closed** (`>= 95.00%` unrounded R/F/L coverage) & **`23/23` pure-Zed `zed/backend` packages
  sealed** (`>= 95%` real coverage), 4-way `< 1 MB` stripped ELF parity (`live_objects() == 0`),
  and Rattle/Rain audit tooling (`zedc proof --audit`, `zedc kernel-gate`, `zedc cache`,
  `zedc opt-audit`, `zedc sim`).
- **UMP Static Perceus, Language Ergonomics & Cross-Function Fusion:** Explicit `@sentinel`
  (single & double-ended), disjoint domain-atom rewrites, statically total bounded
  `byte_at`/`char_at`, `OutcomeDisjointRestitution`, static compile-time RC elision, in-place
  `RC == 1` reuse, and cross-function UMP producer-consumer fusion (`0 B` intermediate heap),
  plus `118.59x` nested-record `Theta` SROA, `42.53x` serial `ParBool` fast path, and
  `12.33x` inline 14B SSO / 112-bit `SmallStr`/`SmallBytes` slicing.
- **20-Tool LSP-Backed MCP `2024-11-05` Server (`zedc mcp`) & RP-DAG Incremental LSP:**
  Exposes **20 tools** (7 core compiler/skill tools + **13 `lsp_*` semantic tools**, including
  `lsp_ast_match` / `zedc query --ast-match` with conflict-free `${var:kind}` slots & JSON span
  maps), backed by the native RP-DAG incremental LSP file watcher (dirty-cone transitive closure
  recomputation for changed vs. unchanged dynamic inputs), plus `resources/*` and `prompts/*`.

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
