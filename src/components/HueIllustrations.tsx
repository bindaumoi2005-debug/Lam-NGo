import React from 'react';

interface IllustrationProps {
  type: 'tam-giang' | 'com-hen' | 'che-hue' | 'nem-lui' | 'fallback';
  title?: string;
  className?: string;
}

export const HueIllustration: React.FC<IllustrationProps> = ({ type, title, className = 'w-full h-full' }) => {
  if (type === 'tam-giang') {
    return (
      <svg
        viewBox="0 0 640 480"
        className={className}
        role="img"
        aria-label={title || 'Minh họa Phá Tam Giang lúc bình minh'}
      >
        <defs>
          <linearGradient id="tgSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FCE7C8" />
            <stop offset="55%" stopColor="#F5B882" />
            <stop offset="100%" stopColor="#E4886A" />
          </linearGradient>
          <linearGradient id="tgWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B7C74" />
            <stop offset="100%" stopColor="#0E4747" />
          </linearGradient>
        </defs>
        <rect width="640" height="270" fill="url(#tgSky)" />
        <circle cx="320" cy="185" r="56" fill="#FFF3D6" opacity="0.92" />
        <path
          d="M0 245 Q130 218 250 238 T510 232 T640 242 L640 272 L0 272 Z"
          fill="#2B5B57"
          opacity="0.45"
        />
        <rect y="268" width="640" height="212" fill="url(#tgWater)" />
        {/* Sun reflection */}
        <ellipse cx="320" cy="296" rx="52" ry="8" fill="#FAD7A0" opacity="0.5" />
        <ellipse cx="320" cy="322" rx="38" ry="5" fill="#FAD7A0" opacity="0.35" />
        <ellipse cx="320" cy="348" rx="22" ry="4" fill="#FAD7A0" opacity="0.25" />

        {/* Cọc nò sáo */}
        <g stroke="#2B1E18" strokeWidth="3" strokeLinecap="round" opacity="0.72">
          <line x1="78" y1="242" x2="72" y2="310" />
          <line x1="106" y1="248" x2="102" y2="306" />
          <line x1="136" y1="252" x2="132" y2="302" />
          <line x1="166" y1="256" x2="164" y2="298" />
          <path d="M74 266 Q120 275 166 270" fill="none" strokeWidth="2" />
        </g>

        {/* Nhà chồ */}
        <g transform="translate(360, 178)">
          <line x1="25" y1="92" x2="25" y2="150" stroke="#3D261C" strokeWidth="4" />
          <line x1="85" y1="92" x2="85" y2="155" stroke="#3D261C" strokeWidth="4" />
          <line x1="145" y1="92" x2="145" y2="150" stroke="#3D261C" strokeWidth="4" />
          <rect x="14" y="84" width="144" height="10" rx="2" fill="#6F442E" />
          <rect x="34" y="42" width="102" height="44" fill="#9E6340" />
          <polygon points="16,46 85,10 156,46" fill="#4A271B" />
          <rect x="64" y="54" width="24" height="30" fill="#FBE5B6" />
          <circle cx="76" cy="64" r="5" fill="#9B1C2E" />
        </g>

        {/* Thuyền gỗ & người chèo */}
        <g transform="translate(155, 340)">
          <path d="M0 16 Q65 44 156 14 L132 28 Q68 46 20 28 Z" fill="#3E2318" />
          <path d="M46 18 L55 -6 L68 18 Z" fill="#FAF7F0" />
          <circle cx="57" cy="-12" r="6" fill="#D9A36B" />
          <polygon points="44,-14 70,-14 57,-24" fill="#E8C98E" />
          <line x1="65" y1="8" x2="108" y2="42" stroke="#5A3322" strokeWidth="3" />
        </g>

        {/* Ripples */}
        <g stroke="#9EDAD3" strokeWidth="2" strokeLinecap="round" opacity="0.4">
          <line x1="140" y1="382" x2="290" y2="382" />
          <line x1="410" y1="358" x2="540" y2="358" />
          <line x1="250" y1="422" x2="380" y2="422" />
        </g>
      </svg>
    );
  }

  if (type === 'com-hen') {
    return (
      <svg
        viewBox="0 0 640 480"
        className={className}
        role="img"
        aria-label={title || 'Minh họa tô Cơm hến Cồn Hến'}
      >
        <rect width="640" height="480" fill="#F4EDE0" />
        <circle cx="320" cy="240" r="196" fill="#E8DCC8" />
        {/* Ceramic bowl */}
        <circle cx="320" cy="245" r="154" fill="#FAF7F0" stroke="#1E4B63" strokeWidth="8" />
        <circle cx="320" cy="245" r="136" fill="#FFFFFF" stroke="#C58B2A" strokeWidth="2" strokeDasharray="6 6" />
        {/* Rice bed */}
        <circle cx="320" cy="245" r="120" fill="#F9F5EB" />
        {/* Green herbs & starfruit */}
        <path d="M225 220 Q255 160 315 182 Q290 225 245 238 Z" fill="#2F7D4E" />
        <path d="M350 165 Q410 175 418 228 Q372 224 345 190 Z" fill="#469A5E" />
        <polygon points="245,275 262,256 280,275 270,295 250,292" fill="#D4C244" />
        <polygon points="365,280 382,262 398,280 390,300 370,296" fill="#D4C244" />
        {/* Clams (Hến) */}
        <g fill="#7D583F">
          <ellipse cx="308" cy="238" rx="14" ry="9" />
          <ellipse cx="334" cy="228" rx="13" ry="8" />
          <ellipse cx="322" cy="260" rx="14" ry="9" />
          <ellipse cx="294" cy="256" rx="12" ry="8" />
          <ellipse cx="348" cy="250" rx="13" ry="9" />
        </g>
        {/* Crispy pork skin & peanuts */}
        <g fill="#C87E2A">
          <rect x="292" y="205" width="22" height="14" rx="4" transform="rotate(-12 292 205)" />
          <rect x="335" y="276" width="24" height="14" rx="4" transform="rotate(14 335 276)" />
        </g>
        <g fill="#B91C1C">
          <circle cx="316" cy="244" r="5" />
          <circle cx="336" cy="242" r="4" />
          <circle cx="305" cy="272" r="4" />
        </g>
        {/* Side broth cup */}
        <circle cx="515" cy="365" r="52" fill="#FAF7F0" stroke="#1E4B63" strokeWidth="5" />
        <circle cx="515" cy="365" r="40" fill="#E9D6A9" />
        <path d="M498 360 Q515 352 532 362" stroke="#D97706" strokeWidth="3" fill="none" />
      </svg>
    );
  }

  if (type === 'che-hue') {
    return (
      <svg
        viewBox="0 0 640 480"
        className={className}
        role="img"
        aria-label={title || 'Minh họa Chè Huế thập cẩm'}
      >
        <rect width="640" height="480" fill="#F8F1E7" />
        <ellipse cx="320" cy="250" rx="230" ry="165" fill="#E3D4BC" />
        {/* 3 colorful Huế chè bowls */}
        <g transform="translate(215, 190)">
          <circle r="76" fill="#FFFDF8" stroke="#9B1C2E" strokeWidth="5" />
          <circle r="60" fill="#FDE68A" />
          <circle cx="-18" cy="-10" r="14" fill="#F5F5DC" />
          <circle cx="16" cy="-14" r="14" fill="#F5F5DC" />
          <circle cx="0" cy="18" r="14" fill="#F5F5DC" />
        </g>
        <g transform="translate(425, 195)">
          <circle r="76" fill="#FFFDF8" stroke="#0F6B66" strokeWidth="5" />
          <circle r="60" fill="#8C3F4D" />
          <circle cx="-14" cy="-8" r="12" fill="#FDE68A" opacity="0.9" />
          <circle cx="18" cy="10" r="13" fill="#FAF7F0" opacity="0.85" />
          <circle cx="-8" cy="20" r="11" fill="#FDE68A" opacity="0.9" />
        </g>
        <g transform="translate(320, 315)">
          <circle r="86" fill="#FFFDF8" stroke="#C58B2A" strokeWidth="5" />
          <circle r="68" fill="#E7C284" />
          {/* Coconut cream swirls */}
          <path d="M275 315 Q320 278 360 315 Q315 352 275 315" transform="translate(-320,-315)" fill="#FFFFFF" opacity="0.82" />
          <circle cx="-16" cy="8" r="13" fill="#4D7C0F" />
          <circle cx="20" cy="-6" r="13" fill="#9B1C2E" />
          <circle cx="4" cy="22" r="12" fill="#D97706" />
        </g>
      </svg>
    );
  }

  if (type === 'nem-lui') {
    return (
      <svg
        viewBox="0 0 640 480"
        className={className}
        role="img"
        aria-label={title || 'Minh họa Nem lụi Huế nướng sả'}
      >
        <rect width="640" height="480" fill="#F5EDE1" />
        {/* Wooden platter */}
        <rect x="88" y="96" width="464" height="288" rx="18" fill="#855233" />
        <rect x="104" y="112" width="432" height="256" rx="12" fill="#9F6743" />
        {/* Banana leaf */}
        <ellipse cx="265" cy="240" rx="138" ry="104" fill="#3B8249" />
        {/* 3 Nem lụi skewers on lemongrass stalks */}
        <g transform="translate(150, 175) rotate(-14)">
          <rect x="0" y="18" width="210" height="8" rx="4" fill="#D9C77B" />
          <rect x="28" y="4" width="118" height="36" rx="16" fill="#B85328" />
          <line x1="48" y1="8" x2="62" y2="36" stroke="#7A2D11" strokeWidth="4" />
          <line x1="88" y1="8" x2="102" y2="36" stroke="#7A2D11" strokeWidth="4" />
        </g>
        <g transform="translate(155, 228) rotate(-10)">
          <rect x="0" y="18" width="210" height="8" rx="4" fill="#D9C77B" />
          <rect x="28" y="4" width="118" height="36" rx="16" fill="#C45B2D" />
          <line x1="56" y1="8" x2="70" y2="36" stroke="#7A2D11" strokeWidth="4" />
          <line x1="96" y1="8" x2="110" y2="36" stroke="#7A2D11" strokeWidth="4" />
        </g>
        <g transform="translate(162, 282) rotate(-6)">
          <rect x="0" y="18" width="210" height="8" rx="4" fill="#D9C77B" />
          <rect x="28" y="4" width="118" height="36" rx="16" fill="#AD4A20" />
          <line x1="52" y1="8" x2="66" y2="36" stroke="#7A2D11" strokeWidth="4" />
          <line x1="94" y1="8" x2="108" y2="36" stroke="#7A2D11" strokeWidth="4" />
        </g>
        {/* Nước lèo dipping bowl */}
        <circle cx="445" cy="240" r="68" fill="#FAF7F0" stroke="#1F1A17" strokeWidth="3" />
        <circle cx="445" cy="240" r="54" fill="#C26A2B" />
        <circle cx="432" cy="228" r="5" fill="#FFF3D6" />
        <circle cx="458" cy="246" r="4" fill="#FFF3D6" />
        <circle cx="444" cy="256" r="5" fill="#B91C1C" />
      </svg>
    );
  }

  return (
    <div className={`${className} flex flex-col items-center justify-center bg-[#EFE9DC] p-6 text-center`}>
      <svg viewBox="0 0 80 80" className="h-14 w-14 text-[#9B1C2E]/70 mb-3" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 56 L40 24 L68 56 Z" />
        <path d="M24 56 L40 38 L56 56" />
        <circle cx="40" cy="16" r="4" />
      </svg>
      <p className="font-serif text-base font-semibold text-[#1F1A17]">{title || 'Cố Đô Huế'}</p>
    </div>
  );
};
