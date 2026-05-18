import { useState } from 'react';
import { CreditCard, Wallet, Banknote, Building2, Smartphone } from 'lucide-react';

const ICONS = { CreditCard, Wallet, Banknote, Building2, Smartphone };

const TYPE_LABELS = {
  debit: 'Debit', credit: 'Credit', cash: 'Cash', bank: 'Bank', ewallet: 'E-Wallet',
};

// Premium themes — all use inline styles so Tailwind purge is irrelevant
const THEMES = {
  // ── Premium themes ──────────────────────────────────────────────────────────
  'midnight': {
    gradient:    'linear-gradient(135deg, #1a1a2e 0%, #16213e 45%, #0f3460 100%)',
    shine:       'rgba(165, 180, 252, 0.12)',
    glow:        '0 20px 60px rgba(99, 102, 241, 0.45), 0 0 0 1px rgba(255,255,255,0.07)',
    glowHover:   '0 30px 80px rgba(99, 102, 241, 0.65), 0 0 0 1px rgba(255,255,255,0.12)',
    chip:        'linear-gradient(135deg, #a5b4fc 0%, #818cf8 100%)',
    accent:      'rgba(165, 180, 252, 0.75)',
    textColor:   '#ffffff',
    subColor:    'rgba(255,255,255,0.55)',
  },
  'royal-blue': {
    gradient:    'linear-gradient(135deg, #1e3a8a 0%, #2563eb 55%, #60a5fa 100%)',
    shine:       'rgba(147, 197, 253, 0.18)',
    glow:        '0 20px 60px rgba(37, 99, 235, 0.5), 0 0 0 1px rgba(255,255,255,0.1)',
    glowHover:   '0 30px 80px rgba(37, 99, 235, 0.7), 0 0 0 1px rgba(255,255,255,0.15)',
    chip:        'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
    accent:      'rgba(191, 219, 254, 0.8)',
    textColor:   '#ffffff',
    subColor:    'rgba(255,255,255,0.6)',
  },
  'purple-neon': {
    gradient:    'linear-gradient(135deg, #2d1b69 0%, #7c3aed 50%, #c026d3 100%)',
    shine:       'rgba(233, 213, 255, 0.15)',
    glow:        '0 20px 60px rgba(139, 92, 246, 0.55), 0 0 0 1px rgba(192, 38, 211, 0.25)',
    glowHover:   '0 30px 80px rgba(139, 92, 246, 0.75), 0 0 0 1px rgba(192, 38, 211, 0.4)',
    chip:        'linear-gradient(135deg, #f9a8d4 0%, #e879f9 100%)',
    accent:      'rgba(233, 213, 255, 0.85)',
    textColor:   '#ffffff',
    subColor:    'rgba(255,255,255,0.6)',
  },
  'emerald-glass': {
    gradient:    'linear-gradient(135deg, #064e3b 0%, #065f46 40%, #10b981 100%)',
    shine:       'rgba(167, 243, 208, 0.18)',
    glow:        '0 20px 60px rgba(16, 185, 129, 0.4), 0 0 0 1px rgba(255,255,255,0.09)',
    glowHover:   '0 30px 80px rgba(16, 185, 129, 0.6), 0 0 0 1px rgba(255,255,255,0.14)',
    chip:        'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
    accent:      'rgba(167, 243, 208, 0.8)',
    textColor:   '#ffffff',
    subColor:    'rgba(255,255,255,0.55)',
  },
  'gold': {
    gradient:    'linear-gradient(135deg, #78350f 0%, #b45309 35%, #d97706 65%, #fbbf24 100%)',
    shine:       'rgba(254, 240, 138, 0.22)',
    glow:        '0 20px 60px rgba(217, 119, 6, 0.5), 0 0 0 1px rgba(254, 240, 138, 0.2)',
    glowHover:   '0 30px 80px rgba(217, 119, 6, 0.7), 0 0 0 1px rgba(254, 240, 138, 0.35)',
    chip:        'linear-gradient(135deg, #fef3c7 0%, #fde68a 50%, #fbbf24 100%)',
    accent:      'rgba(254, 240, 138, 0.85)',
    textColor:   '#ffffff',
    subColor:    'rgba(255,255,255,0.65)',
  },
  'frosted': {
    gradient:    'linear-gradient(135deg, rgba(248,250,252,0.95) 0%, rgba(226,232,240,0.9) 100%)',
    shine:       'rgba(255, 255, 255, 0.55)',
    glow:        '0 20px 60px rgba(148, 163, 184, 0.35), 0 0 0 1px rgba(148,163,184,0.3)',
    glowHover:   '0 30px 80px rgba(148, 163, 184, 0.5), 0 0 0 1px rgba(148,163,184,0.5)',
    chip:        'linear-gradient(135deg, #cbd5e1 0%, #94a3b8 100%)',
    accent:      'rgba(71, 85, 105, 0.7)',
    textColor:   '#1e293b',
    subColor:    'rgba(71, 85, 105, 0.65)',
  },
  'rose-gold': {
    gradient:    'linear-gradient(135deg, #881337 0%, #e11d48 40%, #fb7185 75%, #fda4af 100%)',
    shine:       'rgba(255, 228, 230, 0.2)',
    glow:        '0 20px 60px rgba(225, 29, 72, 0.45), 0 0 0 1px rgba(255,228,230,0.2)',
    glowHover:   '0 30px 80px rgba(225, 29, 72, 0.65), 0 0 0 1px rgba(255,228,230,0.35)',
    chip:        'linear-gradient(135deg, #fde68a 0%, #f59e0b 100%)',
    accent:      'rgba(255, 228, 230, 0.85)',
    textColor:   '#ffffff',
    subColor:    'rgba(255,255,255,0.65)',
  },
  'ocean': {
    gradient:    'linear-gradient(135deg, #0c4a6e 0%, #0284c7 50%, #22d3ee 100%)',
    shine:       'rgba(186, 230, 253, 0.18)',
    glow:        '0 20px 60px rgba(6, 182, 212, 0.4), 0 0 0 1px rgba(255,255,255,0.09)',
    glowHover:   '0 30px 80px rgba(6, 182, 212, 0.6), 0 0 0 1px rgba(255,255,255,0.14)',
    chip:        'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
    accent:      'rgba(186, 230, 253, 0.8)',
    textColor:   '#ffffff',
    subColor:    'rgba(255,255,255,0.6)',
  },
  // ── Legacy color keys (backward compat for existing accounts) ────────────────
  'brand-300':   { gradient: 'linear-gradient(135deg, #93c5fd, #60a5fa)', shine: 'rgba(255,255,255,0.18)', glow: '0 20px 40px rgba(96,165,250,0.35)', glowHover: '0 28px 56px rgba(96,165,250,0.55)', chip: 'linear-gradient(135deg,#fbbf24,#d97706)', accent: 'rgba(255,255,255,0.8)', textColor: '#ffffff', subColor: 'rgba(255,255,255,0.6)' },
  'brand-400':   { gradient: 'linear-gradient(135deg, #60a5fa, #3b82f6)', shine: 'rgba(255,255,255,0.18)', glow: '0 20px 40px rgba(59,130,246,0.4)',  glowHover: '0 28px 56px rgba(59,130,246,0.6)',  chip: 'linear-gradient(135deg,#fbbf24,#d97706)', accent: 'rgba(255,255,255,0.8)', textColor: '#ffffff', subColor: 'rgba(255,255,255,0.6)' },
  'brand-500':   { gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)', shine: 'rgba(255,255,255,0.18)', glow: '0 20px 40px rgba(37,99,235,0.4)',   glowHover: '0 28px 56px rgba(37,99,235,0.6)',   chip: 'linear-gradient(135deg,#fbbf24,#d97706)', accent: 'rgba(255,255,255,0.8)', textColor: '#ffffff', subColor: 'rgba(255,255,255,0.6)' },
  'brand-600':   { gradient: 'linear-gradient(135deg, #2563eb, #1d4ed8)', shine: 'rgba(255,255,255,0.18)', glow: '0 20px 40px rgba(29,78,216,0.4)',   glowHover: '0 28px 56px rgba(29,78,216,0.6)',   chip: 'linear-gradient(135deg,#fbbf24,#d97706)', accent: 'rgba(255,255,255,0.8)', textColor: '#ffffff', subColor: 'rgba(255,255,255,0.6)' },
  'brand-700':   { gradient: 'linear-gradient(135deg, #1d4ed8, #1e40af)', shine: 'rgba(255,255,255,0.18)', glow: '0 20px 40px rgba(30,64,175,0.4)',   glowHover: '0 28px 56px rgba(30,64,175,0.6)',   chip: 'linear-gradient(135deg,#fbbf24,#d97706)', accent: 'rgba(255,255,255,0.8)', textColor: '#ffffff', subColor: 'rgba(255,255,255,0.6)' },
  'emerald-500': { gradient: 'linear-gradient(135deg, #10b981, #059669)', shine: 'rgba(255,255,255,0.18)', glow: '0 20px 40px rgba(16,185,129,0.4)',  glowHover: '0 28px 56px rgba(16,185,129,0.6)',  chip: 'linear-gradient(135deg,#fbbf24,#d97706)', accent: 'rgba(255,255,255,0.8)', textColor: '#ffffff', subColor: 'rgba(255,255,255,0.6)' },
  'rose-500':    { gradient: 'linear-gradient(135deg, #f43f5e, #e11d48)', shine: 'rgba(255,255,255,0.18)', glow: '0 20px 40px rgba(244,63,94,0.4)',   glowHover: '0 28px 56px rgba(244,63,94,0.6)',   chip: 'linear-gradient(135deg,#fbbf24,#d97706)', accent: 'rgba(255,255,255,0.8)', textColor: '#ffffff', subColor: 'rgba(255,255,255,0.6)' },
  'amber-500':   { gradient: 'linear-gradient(135deg, #f59e0b, #d97706)', shine: 'rgba(255,255,255,0.18)', glow: '0 20px 40px rgba(245,158,11,0.4)',  glowHover: '0 28px 56px rgba(245,158,11,0.6)',  chip: 'linear-gradient(135deg,#fbbf24,#d97706)', accent: 'rgba(255,255,255,0.8)', textColor: '#ffffff', subColor: 'rgba(255,255,255,0.6)' },
};

const PATTERN_OVERLAYS = {
  none: () => null,
  stripes: (isDark) => (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: isDark
          ? 'repeating-linear-gradient(45deg, rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.07) 2px, transparent 2px, transparent 14px)'
          : 'repeating-linear-gradient(45deg, rgba(30,41,59,0.08) 0px, rgba(30,41,59,0.08) 2px, transparent 2px, transparent 14px)',
      }}
    />
  ),
  geometric: (isDark) => (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: isDark
          ? [
              'repeating-linear-gradient(45deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 18px)',
              'repeating-linear-gradient(-45deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 18px)',
            ].join(', ')
          : [
              'repeating-linear-gradient(45deg, rgba(30,41,59,0.07) 0px, rgba(30,41,59,0.07) 1px, transparent 1px, transparent 18px)',
              'repeating-linear-gradient(-45deg, rgba(30,41,59,0.07) 0px, rgba(30,41,59,0.07) 1px, transparent 1px, transparent 18px)',
            ].join(', '),
      }}
    />
  ),
  dots: (isDark) => (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: isDark
          ? 'radial-gradient(circle, rgba(255,255,255,0.2) 1.2px, transparent 1.2px)'
          : 'radial-gradient(circle, rgba(30,41,59,0.18) 1.2px, transparent 1.2px)',
        backgroundSize: '13px 13px',
      }}
    />
  ),
  brush: (isDark) => (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 320 200"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: 0.18 }}
    >
      <path d="M-10,40 Q50,28 110,44 Q170,60 230,38 Q290,18 330,32" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="8" fill="none" strokeLinecap="round" opacity="0.6"/>
      <path d="M-10,80 Q60,66 120,84 Q185,102 245,76 Q305,52 330,68" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.5"/>
      <path d="M-10,120 Q55,106 115,124 Q175,142 235,118 Q295,94 330,110" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="9" fill="none" strokeLinecap="round" opacity="0.4"/>
      <path d="M-10,160 Q65,146 125,164 Q190,182 250,156 Q310,132 330,150" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.55"/>
    </svg>
  ),
  circuit: (isDark) => (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 320 200"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: 0.18 }}
    >
      <line x1="0" y1="50" x2="90" y2="50" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1"/>
      <line x1="90" y1="50" x2="90" y2="85" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1"/>
      <line x1="90" y1="85" x2="200" y2="85" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1"/>
      <line x1="200" y1="85" x2="200" y2="50" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1"/>
      <line x1="200" y1="50" x2="320" y2="50" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1"/>
      <circle cx="90" cy="50" r="3.5" fill={isDark ? 'white' : '#1e293b'}/>
      <circle cx="200" cy="50" r="3.5" fill={isDark ? 'white' : '#1e293b'}/>
      <circle cx="90" cy="85" r="3.5" fill={isDark ? 'white' : '#1e293b'}/>
      <circle cx="200" cy="85" r="3.5" fill={isDark ? 'white' : '#1e293b'}/>
      <line x1="30" y1="130" x2="135" y2="130" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1"/>
      <line x1="135" y1="130" x2="135" y2="160" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1"/>
      <line x1="135" y1="160" x2="265" y2="160" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1"/>
      <line x1="265" y1="160" x2="265" y2="130" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1"/>
      <line x1="265" y1="130" x2="320" y2="130" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1"/>
      <circle cx="135" cy="130" r="3.5" fill={isDark ? 'white' : '#1e293b'}/>
      <circle cx="265" cy="130" r="3.5" fill={isDark ? 'white' : '#1e293b'}/>
      <circle cx="135" cy="160" r="3.5" fill={isDark ? 'white' : '#1e293b'}/>
      <circle cx="265" cy="160" r="3.5" fill={isDark ? 'white' : '#1e293b'}/>
      <line x1="55" y1="50" x2="55" y2="130" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1" strokeDasharray="4,4" opacity="0.5"/>
      <line x1="240" y1="85" x2="240" y2="160" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="1" strokeDasharray="4,4" opacity="0.5"/>
      <rect x="72" y="44" width="36" height="12" rx="2" fill="none" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="0.8" opacity="0.6"/>
      <rect x="182" y="44" width="36" height="12" rx="2" fill="none" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="0.8" opacity="0.6"/>
      <rect x="117" y="124" width="36" height="12" rx="2" fill="none" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="0.8" opacity="0.6"/>
      <rect x="247" y="124" width="36" height="12" rx="2" fill="none" stroke={isDark ? 'white' : '#1e293b'} strokeWidth="0.8" opacity="0.6"/>
    </svg>
  ),
};

function renderPattern(pattern, theme) {
  const isDark = theme.textColor === '#ffffff';
  return PATTERN_OVERLAYS[pattern]?.(isDark) ?? null;
}

const DEFAULT_THEME = THEMES['royal-blue'];

export default function CardItem({ account, balance }) {
  const [hovered, setHovered] = useState(false);
  const Icon  = ICONS[account.icon] || CreditCard;
  const theme = THEMES[account.color] || DEFAULT_THEME;

  const displayBalance = Number(balance || 0).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div
      className="relative select-none shrink-0 cursor-pointer"
      style={{
        width: '320px',
        minWidth: '320px',
        height: '200px',
        borderRadius: '20px',
        background: theme.gradient,
        boxShadow: hovered ? '0 24px 48px rgba(0,0,0,0.22)' : '0 10px 30px rgba(0,0,0,0.15)',
        transform: hovered ? 'translateY(-8px) scale(1.025)' : 'translateY(0) scale(1)',
        transition: 'transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease',
        overflow: 'hidden',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top-light reflection */}
      <div
        className="absolute inset-x-0 top-0 pointer-events-none"
        style={{
          height: '55%',
          background: `linear-gradient(to bottom, ${theme.shine}, transparent)`,
          borderRadius: '20px 20px 0 0',
        }}
      />

      {/* Subtle inner noise texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
          backgroundRepeat: 'repeat',
        }}
      />

      {renderPattern(account.pattern, theme)}

      {/* Card content */}
      <div className="relative z-10 flex flex-col h-full p-6">

        {/* Row 1: icon + type */}
        <div className="flex items-center justify-between">
          <Icon className="w-7 h-7" style={{ color: theme.accent }} />
          <span
            className="text-[10px] font-semibold tracking-[0.2em] uppercase"
            style={{ color: theme.subColor }}
          >
            {TYPE_LABELS[account.type] || account.type}
          </span>
        </div>

        {/* Row 2: EMV chip */}
        <div className="mt-4">
          <div
            className="relative overflow-hidden"
            style={{
              width: '40px',
              height: '28px',
              borderRadius: '5px',
              background: theme.chip,
              boxShadow: '0 1px 4px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.3)',
            }}
          >
            {/* Chip internal grid lines */}
            <div className="absolute inset-0" style={{
              backgroundImage: `
                linear-gradient(rgba(0,0,0,0.12) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0,0,0,0.12) 1px, transparent 1px)
              `,
              backgroundSize: '10px 9px',
            }} />
          </div>
        </div>

        {/* Row 3: card number */}
        <div
          className="mt-3 font-mono text-sm tracking-[0.22em]"
          style={{ color: theme.subColor }}
        >
          {'•••• •••• •••• '}{account.lastFour || '····'}
        </div>

        {/* Row 4: name + balance */}
        <div className="flex items-end justify-between mt-auto">
          <div className="min-w-0">
            <div className="text-[9px] uppercase tracking-widest mb-0.5" style={{ color: theme.subColor }}>
              Account Holder
            </div>
            <div
              className="text-sm font-semibold truncate"
              style={{ color: theme.textColor, maxWidth: '160px' }}
            >
              {account.name}
            </div>
            {account.bankName && (
              <div className="text-[10px] mt-0.5" style={{ color: theme.subColor }}>
                {account.bankName}
              </div>
            )}
          </div>

          <div className="text-right shrink-0 ml-3">
            <div className="text-[9px] uppercase tracking-widest mb-0.5" style={{ color: theme.subColor }}>
              Balance
            </div>
            <div
              className="text-lg font-bold tracking-tight"
              style={{ color: theme.textColor }}
            >
              &#8369;{displayBalance}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
