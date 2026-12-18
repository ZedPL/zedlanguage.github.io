# Zed Programming Language Website (`zedpl.org`)

Official public website, interactive playground, and hardware-PMU benchmark portal for the
**Zed** programming language ([https://zedpl.org/](https://zedpl.org/)).

## Current Compiler & Verification Highlights (`ZedPL/zedc` `main`)

- **Core-0 Hardware-PMU Benchmarks:** **`7/8` Core-0 benchmarks beating `gcc -O3` C11** at
  **`0.69x` wall geomean**, with **`238-286 KB` stripped ELFs** and Okabe-Ito pure-Zed SVGs
  rendered via `libzed.charting` (zero Seaborn).
- **Formal Soundness:** **`1,520+` zero-trust Lean 4 theorems** checked under
  `lean --trust=0 -DwarningAsError=true` with `#guard_msgs in #print axioms` guards.
- **UMP Static Perceus & Cross-Function Fusion:** Static compile-time reference-count elision,
  in-place `RC == 1` reuse, and cross-function UMP producer-consumer fusion (`0 B` intermediate
  heap), plus `118.59x` nested-record `Theta` SROA, `42.53x` serial `ParBool` fast path, and
  `12.33x` inline 112-bit `SmallStr`/`SmallBytes` slicing.
- **Coverage Closure:** **`22/22` Rust crates closed** (`>= 95.00%` unrounded R/F/L coverage)
  with 4-way `< 1 MB` stripped ELF parity (`live_objects() == 0`).
- **LSP-Backed MCP `2024-11-05` Server (`zedc mcp`):** Exposes **19 tools** (7 core compiler
  and skill tools + **12 `lsp_*` semantic tools**), plus `resources/*` and `prompts/*`.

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
