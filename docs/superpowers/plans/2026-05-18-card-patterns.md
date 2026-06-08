# Card Pattern Overlays Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add 6 selectable pattern overlays (None, Stripes, Geometric, Dots, Brush, Circuit) to card visuals, with a per-card pattern picker in the Add/Edit form.

**Architecture:** Pattern rendering lives entirely in `CardItem.jsx` as an `PATTERN_OVERLAYS` lookup map. The form picker lives in `CardForm.jsx` with its own swatch-scale overlay renderers. `account.pattern` is stored alongside `account.color` — no data layer changes needed.

**Tech Stack:** React, inline styles, CSS `repeating-linear-gradient` / `radial-gradient`, inline SVG.

---

## File Map

| File | Change |
|---|---|
| `src/components/cards/CardItem.jsx` | Add `PATTERN_OVERLAYS` map + `renderPattern()` helper; insert overlay in JSX |
| `src/components/cards/CardForm.jsx` | Add `PATTERNS_CONFIG`, `SWATCH_OVERLAYS`, `pattern` state, picker UI, include `pattern` in `onSubmit` |

---

## Task 1: Pattern rendering in CardItem

**Files:**
- Modify: `src/components/cards/CardItem.jsx`

- [ ] **Step 1: Add `PATTERN_OVERLAYS` constant above the component**

Insert this block directly above the `DEFAULT_THEME` line (currently line 104):

```jsx
const PATTERN_OVERLAYS = {
  none: null,
  stripes: (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage:
          'repeating-linear-gradient(45deg, rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.07) 2px, transparent 2px, transparent 14px)',
      }}
    />
  ),
  geometric: (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: [
          'repeating-linear-gradient(45deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 18px)',
          'repeating-linear-gradient(-45deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 18px)',
        ].join(', '),
      }}
    />
  ),
  dots: (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.2) 1.2px, transparent 1.2px)',
        backgroundSize: '13px 13px',
      }}
    />
  ),
  brush: (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 320 200"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: 0.18 }}
    >
      <path d="M-10,40 Q50,28 110,44 Q170,60 230,38 Q290,18 330,32" stroke="white" strokeWidth="8" fill="none" strokeLinecap="round" opacity="0.6"/>
      <path d="M-10,80 Q60,66 120,84 Q185,102 245,76 Q305,52 330,68" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.5"/>
      <path d="M-10,120 Q55,106 115,124 Q175,142 235,118 Q295,94 330,110" stroke="white" strokeWidth="9" fill="none" strokeLinecap="round" opacity="0.4"/>
      <path d="M-10,160 Q65,146 125,164 Q190,182 250,156 Q310,132 330,150" stroke="white" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.55"/>
    </svg>
  ),
  circuit: (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 320 200"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: 0.18 }}
    >
      <line x1="0" y1="50" x2="90" y2="50" stroke="white" strokeWidth="1"/>
      <line x1="90" y1="50" x2="90" y2="85" stroke="white" strokeWidth="1"/>
      <line x1="90" y1="85" x2="200" y2="85" stroke="white" strokeWidth="1"/>
      <line x1="200" y1="85" x2="200" y2="50" stroke="white" strokeWidth="1"/>
      <line x1="200" y1="50" x2="320" y2="50" stroke="white" strokeWidth="1"/>
      <circle cx="90" cy="50" r="3.5" fill="white"/>
      <circle cx="200" cy="50" r="3.5" fill="white"/>
      <circle cx="90" cy="85" r="3.5" fill="white"/>
      <circle cx="200" cy="85" r="3.5" fill="white"/>
      <line x1="30" y1="130" x2="135" y2="130" stroke="white" strokeWidth="1"/>
      <line x1="135" y1="130" x2="135" y2="160" stroke="white" strokeWidth="1"/>
      <line x1="135" y1="160" x2="265" y2="160" stroke="white" strokeWidth="1"/>
      <line x1="265" y1="160" x2="265" y2="130" stroke="white" strokeWidth="1"/>
      <line x1="265" y1="130" x2="320" y2="130" stroke="white" strokeWidth="1"/>
      <circle cx="135" cy="130" r="3.5" fill="white"/>
      <circle cx="265" cy="130" r="3.5" fill="white"/>
      <circle cx="135" cy="160" r="3.5" fill="white"/>
      <circle cx="265" cy="160" r="3.5" fill="white"/>
      <line x1="55" y1="50" x2="55" y2="130" stroke="white" strokeWidth="1" strokeDasharray="4,4" opacity="0.5"/>
      <line x1="240" y1="85" x2="240" y2="160" stroke="white" strokeWidth="1" strokeDasharray="4,4" opacity="0.5"/>
      <rect x="72" y="44" width="36" height="12" rx="2" fill="none" stroke="white" strokeWidth="0.8" opacity="0.6"/>
      <rect x="182" y="44" width="36" height="12" rx="2" fill="none" stroke="white" strokeWidth="0.8" opacity="0.6"/>
      <rect x="117" y="124" width="36" height="12" rx="2" fill="none" stroke="white" strokeWidth="0.8" opacity="0.6"/>
      <rect x="247" y="124" width="36" height="12" rx="2" fill="none" stroke="white" strokeWidth="0.8" opacity="0.6"/>
    </svg>
  ),
};
```

- [ ] **Step 2: Add `renderPattern` helper just below `PATTERN_OVERLAYS`**

```jsx
function renderPattern(pattern) {
  return PATTERN_OVERLAYS[pattern] ?? null;
}
```

- [ ] **Step 3: Insert `renderPattern` call in the JSX**

Inside `CardItem`, find the noise texture div (the one with `opacity-[0.03]`). Insert `renderPattern(account.pattern)` immediately after the closing `/>` of that div and before the `{/* Card content */}` comment:

```jsx
      {/* Subtle inner noise texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
          backgroundRepeat: 'repeat',
        }}
      />

      {renderPattern(account.pattern)}

      {/* Card content */}
```

- [ ] **Step 4: Manual verify — no pattern**

Run: `npm run dev`

Open the Cards page. Existing cards (which have no `pattern` field) should look exactly as before — `renderPattern(undefined)` returns `null`.

- [ ] **Step 5: Commit**

```bash
git add src/components/cards/CardItem.jsx
git commit -m "feat: add pattern overlay rendering to CardItem"
```

---

## Task 2: Pattern picker in CardForm

**Files:**
- Modify: `src/components/cards/CardForm.jsx`

- [ ] **Step 1: Add `PATTERNS_CONFIG` and `SWATCH_OVERLAYS` constants**

Insert this block after the existing `ICON_OPTIONS` constant (currently ends around line 32):

```jsx
const PATTERNS_CONFIG = [
  { key: 'none',      label: 'None' },
  { key: 'stripes',   label: 'Stripe' },
  { key: 'geometric', label: 'Geo' },
  { key: 'dots',      label: 'Dots' },
  { key: 'brush',     label: 'Brush' },
  { key: 'circuit',   label: 'Circuit' },
];

const SWATCH_OVERLAYS = {
  none: null,
  stripes: (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage:
          'repeating-linear-gradient(45deg, rgba(255,255,255,0.15) 0px, rgba(255,255,255,0.15) 2px, transparent 2px, transparent 10px)',
      }}
    />
  ),
  geometric: (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: [
          'repeating-linear-gradient(45deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 12px)',
          'repeating-linear-gradient(-45deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 12px)',
        ].join(', '),
      }}
    />
  ),
  dots: (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
        backgroundSize: '8px 8px',
      }}
    />
  ),
  brush: (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 56 40"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: 0.35 }}
    >
      <path d="M-2,10 Q14,5 28,11 Q42,17 58,9"  stroke="white" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M-2,22 Q14,17 28,23 Q42,29 58,21" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M-2,34 Q14,29 28,35 Q42,41 58,33" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round"/>
    </svg>
  ),
  circuit: (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 56 40"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: 0.35 }}
    >
      <line x1="0"  y1="14" x2="20" y2="14" stroke="white" strokeWidth="1"/>
      <line x1="20" y1="14" x2="20" y2="26" stroke="white" strokeWidth="1"/>
      <line x1="20" y1="26" x2="40" y2="26" stroke="white" strokeWidth="1"/>
      <line x1="40" y1="26" x2="40" y2="14" stroke="white" strokeWidth="1"/>
      <line x1="40" y1="14" x2="56" y2="14" stroke="white" strokeWidth="1"/>
      <circle cx="20" cy="14" r="2" fill="white"/>
      <circle cx="40" cy="14" r="2" fill="white"/>
      <circle cx="20" cy="26" r="2" fill="white"/>
      <circle cx="40" cy="26" r="2" fill="white"/>
    </svg>
  ),
};
```

- [ ] **Step 2: Add `pattern` state**

Inside `CardForm`, add `pattern` to the existing state block (around line 39, after the `notes` state):

```jsx
const [pattern, setPattern] = useState(initial?.pattern ?? 'none');
```

- [ ] **Step 3: Add pattern picker JSX**

Add this block between the Card Theme picker `</div>` and the Icon picker `<div>` (between lines 149 and 151 in the original file):

```jsx
      <div>
        <span className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">Card Pattern</span>
        <div className="flex flex-wrap gap-2">
          {PATTERNS_CONFIG.map(({ key, label }) => {
            const gradient =
              THEMES_CONFIG.find(t => t.key === color)?.gradient ||
              'linear-gradient(135deg, #1e3a8a, #60a5fa)';
            return (
              <button
                key={key}
                type="button"
                onClick={() => setPattern(key)}
                className={`relative w-14 h-10 rounded-xl overflow-hidden transition-all duration-200 ${
                  pattern === key
                    ? 'ring-2 ring-brand-600 ring-offset-2 scale-105 shadow-lg'
                    : 'opacity-75 hover:opacity-100 hover:scale-[1.03]'
                }`}
                style={{ background: gradient }}
                title={label}
              >
                {SWATCH_OVERLAYS[key]}
                <div
                  className="absolute bottom-0 inset-x-0 text-[8px] font-semibold text-center pb-0.5 pt-1.5 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.55), transparent)',
                    color: 'white',
                  }}
                >
                  {label}
                </div>
              </button>
            );
          })}
        </div>
      </div>
```

- [ ] **Step 4: Include `pattern` in `onSubmit` payload**

Inside the `submit` function, add `pattern` to the `onSubmit(...)` call (around line 58):

```jsx
    onSubmit({
      name:           name.trim(),
      type,
      bankName:       bankName.trim() || undefined,
      color,
      icon,
      pattern,
      spendingLimit:  spendingLimit !== '' ? Number(spendingLimit) : undefined,
      initialBalance: bal,
      notes:          notes.trim() || undefined,
    });
```

- [ ] **Step 5: Manual verify — full flow**

1. Run `npm run dev` (if not already running)
2. Open Cards page → click **Add Account**
3. Confirm a **Card Pattern** row appears between Card Theme and Icon
4. Select **Stripes** → swatch highlights with a ring → swatch shows diagonal lines over the theme gradient
5. Fill in a name, click **Add Account**
6. Confirm the new card in the scroll strip shows diagonal stripes over its gradient
7. Click the edit (pencil) icon → confirm the pattern picker shows **Stripes** pre-selected
8. Switch to **Circuit** → save → card updates to circuit pattern
9. Confirm existing cards (no `pattern` field) still render with no pattern

- [ ] **Step 6: Commit**

```bash
git add src/components/cards/CardForm.jsx
git commit -m "feat: add pattern picker to CardForm with 6 overlay options"
```
