'use client';

interface SiteWireframeProps {
  solutionName: string;
}

type WireframeType = 'landing' | 'shop' | 'corporate' | 'media' | 'dashboard';

function getType(name: string): WireframeType {
  if (name.includes('магазин') || name.includes('каталог')) return 'shop';
  if (name.includes('блог') || name.includes('Медиа') || name.includes('платформ')) return 'media';
  if (name.includes('портал') || name.includes('сервис') || name.includes('инструмент')) return 'dashboard';
  if (name.includes('B2B') || name.includes('Имиджев') || name.includes('Корпоратив')) return 'corporate';
  return 'landing';
}

const BG = '#0d0d1a';
const SURFACE = '#13131e';
const BORDER = '#2a2a3e';
const ACCENT = '#7c6fff';
const TEXT = '#3a3a5a';
const TEXT_LIGHT = '#2a2a42';

function LandingWireframe() {
  return (
    <svg viewBox="0 0 240 175" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      {/* Browser chrome */}
      <rect width="240" height="175" rx="8" fill={BG} />
      <rect width="240" height="22" rx="8" fill={SURFACE} />
      <rect y="14" width="240" height="8" fill={SURFACE} />
      <circle cx="14" cy="11" r="4" fill="#ff6b6b" opacity="0.7" />
      <circle cx="26" cy="11" r="4" fill="#ffd93d" opacity="0.7" />
      <circle cx="38" cy="11" r="4" fill="#6bff9e" opacity="0.7" />
      <rect x="52" y="6" width="120" height="10" rx="5" fill={BORDER} />
      {/* Hero */}
      <rect x="12" y="28" width="216" height="55" rx="4" fill={SURFACE} />
      <rect x="12" y="28" width="216" height="55" rx="4" fill={ACCENT} opacity="0.06" />
      <rect x="70" y="38" width="100" height="8" rx="3" fill={ACCENT} opacity="0.5" />
      <rect x="85" y="50" width="70" height="5" rx="2" fill={TEXT} />
      <rect x="92" y="62" width="56" height="12" rx="4" fill={ACCENT} opacity="0.7" />
      {/* Features */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${12 + i * 74}, 92)`}>
          <rect width="68" height="50" rx="4" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
          <rect x="24" y="8" width="20" height="20" rx="10" fill={ACCENT} opacity="0.2" />
          <rect x="8" y="34" width="52" height="5" rx="2" fill={TEXT_LIGHT} />
          <rect x="16" y="42" width="36" height="3" rx="1.5" fill={TEXT_LIGHT} opacity="0.5" />
        </g>
      ))}
      {/* Footer */}
      <rect x="12" y="150" width="216" height="16" rx="3" fill={SURFACE} />
      <rect x="80" y="155" width="80" height="5" rx="2" fill={TEXT_LIGHT} />
    </svg>
  );
}

function ShopWireframe() {
  return (
    <svg viewBox="0 0 240 175" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <rect width="240" height="175" rx="8" fill={BG} />
      <rect width="240" height="22" rx="8" fill={SURFACE} />
      <rect y="14" width="240" height="8" fill={SURFACE} />
      <circle cx="14" cy="11" r="4" fill="#ff6b6b" opacity="0.7" />
      <circle cx="26" cy="11" r="4" fill="#ffd93d" opacity="0.7" />
      <circle cx="38" cy="11" r="4" fill="#6bff9e" opacity="0.7" />
      <rect x="52" y="6" width="120" height="10" rx="5" fill={BORDER} />
      {/* Header bar */}
      <rect x="12" y="26" width="216" height="16" rx="3" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
      <rect x="18" y="30" width="40" height="6" rx="2" fill={ACCENT} opacity="0.4" />
      <rect x="150" y="30" width="30" height="6" rx="2" fill={TEXT_LIGHT} />
      <rect x="186" y="30" width="16" height="6" rx="2" fill={ACCENT} opacity="0.5" />
      {/* Sidebar */}
      <rect x="12" y="47" width="48" height="120" rx="3" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
      {[0,1,2,3,4].map(i => (
        <rect key={i} x="18" y={54 + i * 18} width="36" height="6" rx="2" fill={TEXT_LIGHT} />
      ))}
      <rect x="18" y="54" width="36" height="6" rx="2" fill={ACCENT} opacity="0.4" />
      {/* Product grid 2x3 */}
      {[[0,0],[1,0],[0,1],[1,1],[0,2],[1,2]].map(([col, row]) => (
        <g key={`${col}-${row}`} transform={`translate(${66 + col * 84}, ${47 + row * 58})`}>
          <rect width="78" height="52" rx="4" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
          <rect x="4" y="4" width="70" height="28" rx="2" fill={TEXT_LIGHT} opacity="0.4" />
          <rect x="4" y="36" width="50" height="5" rx="2" fill={TEXT_LIGHT} />
          <rect x="4" y="44" width="28" height="5" rx="2" fill={ACCENT} opacity="0.5" />
          <rect x="54" y="44" width="20" height="5" rx="2" fill={TEXT_LIGHT} opacity="0.4" />
        </g>
      ))}
    </svg>
  );
}

function CorporateWireframe() {
  return (
    <svg viewBox="0 0 240 175" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <rect width="240" height="175" rx="8" fill={BG} />
      <rect width="240" height="22" rx="8" fill={SURFACE} />
      <rect y="14" width="240" height="8" fill={SURFACE} />
      <circle cx="14" cy="11" r="4" fill="#ff6b6b" opacity="0.7" />
      <circle cx="26" cy="11" r="4" fill="#ffd93d" opacity="0.7" />
      <circle cx="38" cy="11" r="4" fill="#6bff9e" opacity="0.7" />
      {/* Nav */}
      <rect x="12" y="26" width="216" height="14" rx="3" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
      {[0,1,2,3].map(i => <rect key={i} x={18 + i * 40} y="30" width="28" height="5" rx="2" fill={TEXT_LIGHT} />)}
      <rect x="186" y="30" width="36" height="5" rx="2" fill={ACCENT} opacity="0.5" />
      {/* Hero */}
      <rect x="12" y="45" width="130" height="42" rx="3" fill={SURFACE} />
      <rect x="18" y="52" width="80" height="7" rx="3" fill={TEXT} />
      <rect x="18" y="63" width="110" height="4" rx="2" fill={TEXT_LIGHT} />
      <rect x="18" y="70" width="90" height="4" rx="2" fill={TEXT_LIGHT} opacity="0.6" />
      <rect x="18" y="78" width="40" height="7" rx="3" fill={ACCENT} opacity="0.6" />
      <rect x="148" y="45" width="80" height="42" rx="3" fill={TEXT_LIGHT} opacity="0.3" />
      {/* Services */}
      {[0,1,2].map(i => (
        <g key={i} transform={`translate(${12 + i * 74}, 94)`}>
          <rect width="68" height="40" rx="3" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
          <rect x="8" y="8" width="16" height="16" rx="3" fill={ACCENT} opacity="0.25" />
          <rect x="30" y="10" width="32" height="5" rx="2" fill={TEXT_LIGHT} />
          <rect x="30" y="18" width="24" height="3" rx="1.5" fill={TEXT_LIGHT} opacity="0.5" />
          <rect x="8" y="30" width="44" height="4" rx="2" fill={TEXT_LIGHT} opacity="0.4" />
        </g>
      ))}
      {/* Contact */}
      <rect x="12" y="140" width="216" height="26" rx="3" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
      <rect x="18" y="146" width="80" height="6" rx="2" fill={TEXT} opacity="0.6" />
      <rect x="130" y="144" width="92" height="10" rx="3" fill={BORDER} />
      <rect x="130" y="157" width="60" height="6" rx="2" fill={TEXT_LIGHT} />
    </svg>
  );
}

function MediaWireframe() {
  return (
    <svg viewBox="0 0 240 175" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <rect width="240" height="175" rx="8" fill={BG} />
      <rect width="240" height="22" rx="8" fill={SURFACE} />
      <rect y="14" width="240" height="8" fill={SURFACE} />
      <circle cx="14" cy="11" r="4" fill="#ff6b6b" opacity="0.7" />
      <circle cx="26" cy="11" r="4" fill="#ffd93d" opacity="0.7" />
      <circle cx="38" cy="11" r="4" fill="#6bff9e" opacity="0.7" />
      <rect x="52" y="6" width="120" height="10" rx="5" fill={BORDER} />
      {/* Nav */}
      <rect x="12" y="26" width="216" height="14" rx="3" fill={SURFACE} />
      <rect x="18" y="30" width="50" height="5" rx="2" fill={ACCENT} opacity="0.5" />
      {[0,1,2].map(i => <rect key={i} x={80 + i * 44} y="30" width="32" height="5" rx="2" fill={TEXT_LIGHT} />)}
      {/* Featured */}
      <rect x="12" y="45" width="216" height="50" rx="3" fill={TEXT_LIGHT} opacity="0.2" />
      <rect x="18" y="55" width="100" height="7" rx="3" fill={TEXT} opacity="0.6" />
      <rect x="18" y="66" width="130" height="4" rx="2" fill={TEXT_LIGHT} />
      <rect x="18" y="73" width="80" height="4" rx="2" fill={TEXT_LIGHT} opacity="0.6" />
      <rect x="18" y="82" width="36" height="5" rx="2" fill={ACCENT} opacity="0.5" />
      {/* Article list */}
      {[0,1,2].map(i => (
        <g key={i} transform={`translate(12, ${102 + i * 24})`}>
          <rect width="140" height="20" rx="3" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
          <rect x="6" y="5" width="80" height="5" rx="2" fill={TEXT_LIGHT} />
          <rect x="6" y="13" width="120" height="3" rx="1.5" fill={TEXT_LIGHT} opacity="0.4" />
          <rect x="158" y="0" width="66" height="20" rx="3" fill={TEXT_LIGHT} opacity="0.15" />
        </g>
      ))}
    </svg>
  );
}

function DashboardWireframe() {
  return (
    <svg viewBox="0 0 240 175" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <rect width="240" height="175" rx="8" fill={BG} />
      <rect width="240" height="22" rx="8" fill={SURFACE} />
      <rect y="14" width="240" height="8" fill={SURFACE} />
      <circle cx="14" cy="11" r="4" fill="#ff6b6b" opacity="0.7" />
      <circle cx="26" cy="11" r="4" fill="#ffd93d" opacity="0.7" />
      <circle cx="38" cy="11" r="4" fill="#6bff9e" opacity="0.7" />
      {/* Sidebar */}
      <rect x="0" y="22" width="52" height="153" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
      <rect x="8" y="30" width="36" height="8" rx="3" fill={ACCENT} opacity="0.35" />
      {[0,1,2,3,4,5].map(i => (
        <g key={i} transform={`translate(8, ${44 + i * 18})`}>
          <rect width="12" height="12" rx="3" fill={i === 0 ? ACCENT : TEXT_LIGHT} opacity={i === 0 ? 0.5 : 0.3} />
          <rect x="16" y="3" width="28" height="5" rx="2" fill={i === 0 ? ACCENT : TEXT_LIGHT} opacity={i === 0 ? 0.7 : 0.4} />
        </g>
      ))}
      {/* Stats row */}
      {[0,1,2].map(i => (
        <g key={i} transform={`translate(${58 + i * 62}, 26)`}>
          <rect width="56" height="30" rx="3" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
          <rect x="6" y="6" width="28" height="8" rx="2" fill={ACCENT} opacity={0.3 + i * 0.1} />
          <rect x="6" y="18" width="40" height="4" rx="2" fill={TEXT_LIGHT} />
        </g>
      ))}
      {/* Chart */}
      <rect x="58" y="62" width="120" height="56" rx="3" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
      <rect x="64" y="68" width="50" height="5" rx="2" fill={TEXT_LIGHT} />
      {[0,1,2,3,4,5,6].map(i => (
        <rect key={i} x={66 + i * 14} y={88 + Math.sin(i * 0.9) * 12} width="10" height={20 - Math.sin(i * 0.9) * 8} rx="2" fill={ACCENT} opacity="0.4" />
      ))}
      {/* Table */}
      <rect x="184" y="62" width="48" height="56" rx="3" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
      {[0,1,2,3].map(i => (
        <rect key={i} x="188" y={68 + i * 12} width="40" height="6" rx="2" fill={TEXT_LIGHT} opacity={i === 0 ? 0.5 : 0.25} />
      ))}
      {/* Bottom table */}
      <rect x="58" y="124" width="174" height="42" rx="3" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
      <rect x="64" y="130" width="162" height="6" rx="2" fill={TEXT_LIGHT} opacity="0.35" />
      {[0,1,2].map(i => (
        <rect key={i} x="64" y={140 + i * 8} width={80 + i * 20} height="4" rx="2" fill={TEXT_LIGHT} opacity="0.2" />
      ))}
    </svg>
  );
}

export default function SiteWireframe({ solutionName }: SiteWireframeProps) {
  const type = getType(solutionName);
  return (
    <div className="wireframe-preview">
      <div className="wireframe-label">Примерная структура</div>
      <div className="wireframe-frame">
        {type === 'landing' && <LandingWireframe />}
        {type === 'shop' && <ShopWireframe />}
        {type === 'corporate' && <CorporateWireframe />}
        {type === 'media' && <MediaWireframe />}
        {type === 'dashboard' && <DashboardWireframe />}
      </div>
    </div>
  );
}
