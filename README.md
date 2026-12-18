# Zed Programming Language Website (`zedpl.org`)

Official public website, interactive playground, and hardware-PMU benchmark portal for the **Zed** programming language ([https://zedpl.org/](https://zedpl.org/)).

## Current Compiler & Verification Highlights (`ZedPL/zedc` `main`)

- **Coverage Closure:** **`22/22` Rust crates closed** (`>= 95.00%` unrounded R/F/L coverage) with 4-way `< 1 MB` stripped ELF parity (`live_objects() == 0`).
- **Formal Soundness:** **`1,255` zero-trust Lean 4 theorems** (`1,255` `#guard_msgs in #print axioms` guards, `1,303` definitions, `lean --trust=0 -DwarningAsError=true`, `v4.36.0`).
- **LSP-Backed MCP `2024-11-05` Server (`zedc mcp`):** Exposes **19 tools** (7 core compiler/skill tools + **12 `lsp_*` semantic tools**), plus `resources/*` and `prompts/*` serving [`design/ZED_AUTHORING_PROMPT.md`](https://github.com/ZedPL/zedc/blob/main/design/ZED_AUTHORING_PROMPT.md) and embedded compiler skills.
- **Verified Native Speedups:** `118.59x` multi-level nested-record `Theta` SROA + loop-depth hot inlining, `42.53x` serial `ParBool` fast path + 64B cache-padded `HeartbeatDeque` + zero-copy tiled wavefront, `12.33x` inline 112-bit register `SmallStr`/`SmallBytes` slicing, 2-instruction Lemire `fastmod` + `bv_peephole` + branchless CMOV widening, and UMP producer-consumer fusion (`0 B` intermediate heap).

## Companion `ZedPL` Repositories

- **Website:** [https://zedpl.org/](https://zedpl.org/)
- **Compiler & Specification:** [https://github.com/ZedPL/zedc](https://github.com/ZedPL/zedc)
- **Documentation Wiki:** [https://github.com/ZedPL/zedc/wiki](https://github.com/ZedPL/zedc/wiki)
- **Standard Library:** [https://github.com/ZedPL/libzed](https://github.com/ZedPL/libzed)
- **Cross-Language Benchmarks:** [https://github.com/ZedPL/zed-benchmarks](https://github.com/ZedPL/zed-benchmarks)
- **Language-Design Defect Catalog:** [https://github.com/ZedPL/make-no-mistakes](https://github.com/ZedPL/make-no-mistakes)
