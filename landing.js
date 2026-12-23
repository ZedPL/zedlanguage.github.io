// Interactive showcase tab switcher, live symbol hover tooltips, and unfolded
// "Show values" mode for the Zed landing page (zero external dependencies).
// Every snippet below is compiled and run by `tests/verify_site.mjs` against the live in-browser
// compiler, and must produce exactly `expected`; `output` is the friendly rendering of that value.
import { highlightZed, highlightZedWithSymbols } from './highlight.js';
import { attachHoverInspector, renderUnfoldedLinesView } from './runtime/inspector_ui.js';
import { escapeHtml } from './visualizers/map_table.js';

export const SHOWCASE_EXAMPLES = [
  {
    id: 'loops-records',
    tab: '1. Pure Functions & Loops',
    kicker: 'Lesson 1 · Form 2 (.x) vs. Form 3 (tail) loops & pure inst*.method()',
    title: 'Clear state transitions with acc\', dot-exposed .c, and c*.bump()',
    blurb:
      'Values never secretly mutate. End a loop with a Form 3 trailing acc\' for a single scalar, or dot-expose Form 2 fields like initial .c and .count\' to return a record — and invoke ordinary pure methods via c*.bump(...) with zero heap allocations.',
    topicAnchor: '#frames-dbsp',
    topicLabel: 'Try loop forms & inst*.method() live',
    expected: 'int:185',
    output: '185',
    code: `// Form 3 tail (\`acc'\`), Form 2 dot-exposed (\`initial .c\`), and pure \`c*.bump(...)\`.
struct Counter { n: int, step: int }
Counter.bump(d: int) -> Counter = this with { n = this.n + d };

sumTriples(n: int[1..]) -> int = loop i {
  initial acc = 0;
  while i < n;
  acc' = acc + (i + 1) * 3;
  acc'
};

tally(n: int[1..]) = loop i {
  initial .c = Counter(n: 0, step: 10);
  initial count = 0;
  while i < n;
  c*.bump((i + 1) * c.step);
  .count' = count + 1;
};

stats = tally(5);
sumTriples(4) + stats.c.n + stats.count'`,
  },
  {
    id: 'failure-as-data',
    tab: '2. Failure-as-Data',
    kicker: 'Lesson 2 · Algebraic single-else multi-arm error handling',
    title: 'Every possible failure is an explicit value — never a hidden exception',
    blurb:
      'Operations that can fail return ordinary union types like int | #outOfBounds | #divByZero. Handle every failure arm in one clean single-else clause — rewriting to disjoint domain atoms with zero annotation or marking intentional in-domain defaults with single or double-ended @sentinel — and bounded byte_at/char_at narrow to statically total lookups.',
    topicAnchor: '#failure-as-data',
    topicLabel: 'Try failure-as-data live',
    expected: 'int:19',
    output: '19',
    code: `// Failure-as-data: single \`else\` handles every failure atom explicitly (no exceptions).
computeRate(divisors: [int], idx: int) -> int | #outOfBounds | #divByZero {
  d = divisors[idx];
  120 div d
}

divisors = [6, 0, 12];
ok = computeRate(divisors:, idx: 0)
  else #outOfBounds -> @sentinel -1,
       #divByZero -> @sentinel 0;
zero = computeRate(divisors:, idx: 1)
  else #outOfBounds -> @sentinel -1,
       #divByZero -> @sentinel 0;
oob = computeRate(divisors:, idx: 5)
  else #outOfBounds -> @sentinel -1,
       #divByZero -> @sentinel 0;
ok + zero + oob`,
  },
  {
    id: 'units-security',
    tab: '3. Units, Ports & @cryptosafe',
    kicker: 'Lesson 3 · Physical units, capability ports & constant-time secrets',
    title: 'Compile-time units, explicit I/O ports & branch-free secrets',
    blurb:
      'Attach SI & affine units (m, s, °C, K) to numbers, isolate I/O, nanosecond monotonic timers, and immutable Random (Xoshiro256++ split() + NIST SP 800-90B ChaCha20 CSPRNG) behind explicit capability ports, and mark secrets with taint(#secret) and @cryptosafe so secret checks compile branch-free with zero runtime overhead.',
    topicAnchor: '#showcase-units-security',
    topicLabel: 'Try units & @cryptosafe live',
    expected: 'record:{speed=f64:0x4024000000000000,share=int:49}',
    output: '{ speed: 10.0, share: 49 }',
    code: `// Compile-time physical units (erased at runtime), explicit I/O ports & @cryptosafe secrets.
@cryptosafe
selectShare(secretBit: bool with taint(#secret), a: int[0..=255], b: int[0..=255]) -> int =
  if secretBit then a else b;

distance = 100.0 with units("m");
time = 10.0 with units("s");
m.stdout <- "deterministic replay ok\\n";
.speed = distance / time;
.share = selectShare(true, 42, 7) + selectShare(false, 42, 7);`,
  },
  {
    id: 'collection-fusion',
    tab: '4. Zero-RAM Collection Fusion',
    kicker: 'Lesson 4 · UMP zero-alloc fusion & algebraic morphisms (try Show values)',
    title: 'Pipeline functions fuse into register loops with zero intermediate heap RAM',
    blurb:
      'Write clean producer and consumer functions with .where(...), .map(...), balanced-tree reduction >< (+), and prefix .scan(0, (+)). UMP zero-alloc fusion streams elements across function boundaries in CPU registers — click Show values to inspect every line.',
    topicAnchor: '#perceus-persistent',
    topicLabel: 'Explore zero-RAM fusion live',
    expected: 'int:154',
    output: '154',
    code: `// Cross-function producer-consumer fusion: values stream in registers with zero heap RAM.
activeScores(xs: [int], cutoff: int) -> [int] =
  xs.where(x -> x >= cutoff).map(x -> x * 2).orderedValues;

sumAll(ys: [int]) -> int =
  ys >< (+) else #empty -> @sentinel 0;

readings = [5, 12, 8, 20, 15];
total = sumAll(activeScores(readings, 10));
running = readings.scan(0, (+));
total + running[4]`,
  },
  {
    id: 'numerics-codecs',
    tab: '5. Numerics & Binary Codecs',
    kicker: 'Lesson 5 · Exact fractions, sub-byte ints, 15 floats & binary codecs',
    title: 'Exact fractions, sub-byte domains & checked-range TCP/IP wire codecs',
    blurb:
      'Span exact rat fractions, sub-byte integer ranges (u1, t1_58, i4, u4), exact Payne–Hanek <= 0.5 ULP elementary math + boundary-only NaN canonicalization, and all 15 GPU/CPU float formats (f4e2m1 through f128). Declarative struct ... grammar codecs and exact bit ranges (int[0..=65535]) keep wire framing lossless and overflow-proof.',
    topicAnchor: '#c-ffi-dlpack',
    topicLabel: 'Try binary codecs & numerics live',
    expected: 'int:8538',
    output: '8538',
    code: `// Exact fractions, sub-byte integer ranges, and checked-range lossless TCP/IP codecs.
type Nibble = int[0..=15];
type Trit = int[-1..=1];

SYN_FLAG = 2;
ACK_FLAG = 16;
PORT_MASK = 65535;

packTcp(src: int[0..=65535], dst: int[0..=65535], syn: bool, ack: bool) -> int {
  flags = (if syn then SYN_FLAG else 0) + (if ack then ACK_FLAG else 0);
  shl(src, 24) + shl(dst, 8) + flags
}

exact = (1r / 10r + 2r / 10r) == (3r / 10r);
scaleWeight(x: Nibble, w: Trit) -> int = x * w;
wire = packTcp(443, 8080, true, true);
src = bitAnd(shr(wire, 24), PORT_MASK);
dst = bitAnd(shr(wire, 8), PORT_MASK);
src + dst + (if exact then scaleWeight(15, 1) else 0)`,
  },
  {
    id: 'parallel-wavefronts',
    tab: '6. Wavefront DP Parallelism',
    kicker: 'Lesson 6 · Recurrence & loop wavefront auto-parallelization',
    title: 'Write recursion, loops, or a table equation; Zed parallelizes each diagonal',
    blurb:
      'Write dynamic programming as naive recursion, nested loops, or a declarative table equation. Because every dependency is statically proved acyclic, Zed auto-parallelizes independent anti-diagonals across CPU cores with bit-identical answers.',
    topicAnchor: '#indexed-families',
    topicLabel: 'Explore wavefront tables live',
    expected: 'int:70',
    output: '70',
    code: `// Declarative 2D wavefront recurrence: cells on the same diagonal run in parallel automatically.
countPaths(rows: int[1..=8], cols: int[1..=8]) -> int {
  paths[r in 1..=rows][c in 1..=cols] = paths[r - 1][c] + paths[r][c - 1]
    with paths[0][c in 0..=cols] = 1,
    paths[r in 1..=rows][0] = 1;
  paths[rows][cols] else #notFound -> @sentinel 0
}

countPaths(rows: 4, cols: 4)`,
  },
  {
    id: 'calculus-ad',
    tab: '7. Symbolic Calculus & AD',
    kicker: 'Lesson 7 · Built-in symbolic calculus & automatic differentiation with units',
    title: 'derivative() and grad() know that meters per second is a speed',
    blurb:
      'Differentiate, simplify, and integrate ordinary Zed functions with built-in derivative, integral, simplify, grad, jvp, vjp, and hvp. Physical units flow straight through calculus (m -> m s^-1 -> m s^-2) at compile time and vanish from the binary.',
    topicAnchor: '#showcase-ad-proofs-ffi',
    topicLabel: 'Try calculus with units live',
    expected: 'f64:0x403d6e147ae147ae',
    output: '29.43 (m/s)',
    code: `// Distance in meters as a function of time in seconds.
fall(t: f64 with units("s")) -> f64 with units("m") =
  0.5 * (9.81 with units("m s^-2")) * t * t;

// Exact symbolic derivative; Zed infers its unit as m s^-1.
velocity = derivative(fall);
velocity(3.0 with units("s"))`,
  },
  {
    id: 'partial-evaluation',
    tab: '8. Unified PE & 9/9 CI',
    kicker: 'Lesson 8 · Unified partial evaluation (mix / S0 guard tree-shaking), 568 B ELF & 9/9 CI',
    title: 'One pure function: folded, guard tree-shaken to 0 B, or built to a 568 B ELF',
    blurb:
      'There is no separate compile-time dialect. Unified partial evaluation (mix) folds constants, erases 100% of unselected target_os()/target_isa()/TargetSpec branches, strings, and adapters to 0 B, specializes interpreters via Futamura projection, and passes 9/9 Cross-OS × Cross-ISA CI (pure-Zed zedc_full native ELF64 build down to 568 B).',
    topicAnchor: '#interleaved-pe',
    topicLabel: 'See partial evaluation live',
    expected: 'int:256',
    output: '256',
    code: `brighten(x: int[0..=255]) -> int = (x * x) div 255;

// Run by the compiler: KNOWN is just the constant 100.
KNOWN = brighten(160);

// A 256-entry table, built while compiling and stored in the binary.
TABLE = for i in 0..<256 { brighten(i) };

reading = 200;  // in a real program: from a sensor or a file
(TABLE[reading] else #outOfBounds -> @sentinel 0) + KNOWN`,
  },
];

export function initLandingShowcase(getPlayground) {
  const tabsRoot = document.getElementById('showcase-tabs');
  const panel = document.getElementById('showcase-panel');
  if (!tabsRoot || !panel) return;

  const kickerEl = panel.querySelector('[data-showcase-kicker]');
  const titleEl = panel.querySelector('[data-showcase-title]');
  const blurbEl = panel.querySelector('[data-showcase-blurb]');
  const codeWrap = panel.querySelector('.showcase-code-wrap');
  const preEl = panel.querySelector('[data-showcase-pre]') || panel.querySelector('.zed-code');
  const codeEl = panel.querySelector('[data-showcase-code]');
  const unfoldedEl = panel.querySelector('[data-showcase-unfolded]');
  const showValuesBtn = panel.querySelector('[data-showcase-show-values]');
  const outEl = panel.querySelector('[data-showcase-output]');
  const ctaEl = panel.querySelector('[data-showcase-cta]');

  let activeIdx = 0;
  let showValues = false;
  let currentSymbols = [];
  let currentLines = [];
  let inspectSeq = 0;
  const inspectionCache = new Map();

  const hover = codeWrap && preEl
    ? attachHoverInspector(codeWrap, {
        preEl,
        getSymbols: () => currentSymbols,
        isShowValues: () => showValues,
      })
    : null;

  const unfolded = unfoldedEl
    ? renderUnfoldedLinesView(unfoldedEl, {
        source: SHOWCASE_EXAMPLES[0].code,
        symbols: [],
        lines: [],
        readOnly: true,
      })
    : null;

  function syncCodeDisplay(ex) {
    hover?.setShowValues(showValues);
    if (showValuesBtn) {
      showValuesBtn.setAttribute('aria-pressed', String(showValues));
      showValuesBtn.classList.toggle('is-active', showValues);
    }
    if (preEl) preEl.hidden = showValues;
    if (unfoldedEl) unfoldedEl.hidden = !showValues;
    if (showValues && unfolded) {
      unfolded.setSource(ex.code);
      unfolded.setInspection(currentSymbols, currentLines);
    } else if (codeEl) {
      codeEl.innerHTML = currentSymbols.length > 0
        ? highlightZedWithSymbols(ex.code, currentSymbols)
        : highlightZed(ex.code);
    }
  }

  async function inspectActive(ex) {
    const ticket = ++inspectSeq;
    const cached = inspectionCache.get(ex.id);
    if (cached) {
      currentSymbols = cached.symbols;
      currentLines = cached.lines;
      syncCodeDisplay(ex);
      return;
    }
    const runner = typeof getPlayground === 'function'
      ? getPlayground()
      : (typeof window !== 'undefined' ? window.ZedPlayground : null);
    if (!runner || typeof runner.evaluate !== 'function') return;
    try {
      const res = await runner.evaluate(ex.code);
      if (ticket !== inspectSeq || !res?.ok) return;
      const entry = {
        symbols: Array.isArray(res.symbols) ? res.symbols : [],
        lines: Array.isArray(res.lines) ? res.lines : [],
      };
      inspectionCache.set(ex.id, entry);
      currentSymbols = entry.symbols;
      currentLines = entry.lines;
      syncCodeDisplay(ex);
    } catch {
      // Keep syntax-highlighted fallback if WASM is still loading.
    }
  }

  function renderPanel(idx) {
    activeIdx = idx;
    const ex = SHOWCASE_EXAMPLES[idx] || SHOWCASE_EXAMPLES[0];
    for (const btn of tabsRoot.querySelectorAll('[data-showcase-idx]')) {
      const selected = Number(btn.getAttribute('data-showcase-idx')) === idx;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-selected', String(selected));
    }
    if (kickerEl) kickerEl.textContent = ex.kicker;
    if (titleEl) titleEl.textContent = ex.title;
    if (blurbEl) blurbEl.textContent = ex.blurb;
    if (outEl) outEl.textContent = ex.output;
    if (ctaEl) {
      ctaEl.setAttribute('href', ex.topicAnchor);
      ctaEl.textContent = `${ex.topicLabel} \u2192`;
    }
    hover?.hide();
    const cached = inspectionCache.get(ex.id);
    currentSymbols = cached ? cached.symbols : [];
    currentLines = cached ? cached.lines : [];
    syncCodeDisplay(ex);
    if (!cached) inspectActive(ex);
  }

  tabsRoot.innerHTML = SHOWCASE_EXAMPLES.map(
    (ex, i) =>
      `<button class="showcase-tab${i === 0 ? ' is-active' : ''}" type="button" role="tab" aria-selected="${i === 0}" data-showcase-idx="${i}">${escapeHtml(ex.tab)}</button>`,
  ).join('');

  tabsRoot.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-showcase-idx]');
    if (!btn) return;
    renderPanel(Number(btn.getAttribute('data-showcase-idx')));
  });

  showValuesBtn?.addEventListener('click', () => {
    showValues = !showValues;
    const ex = SHOWCASE_EXAMPLES[activeIdx] || SHOWCASE_EXAMPLES[0];
    syncCodeDisplay(ex);
    if (!inspectionCache.has(ex.id)) inspectActive(ex);
  });

  if (typeof window !== 'undefined') {
    window.addEventListener('zed-runner-ready', () => {
      const ex = SHOWCASE_EXAMPLES[activeIdx] || SHOWCASE_EXAMPLES[0];
      if (!inspectionCache.has(ex.id)) inspectActive(ex);
    });
  }

  renderPanel(activeIdx);
}
