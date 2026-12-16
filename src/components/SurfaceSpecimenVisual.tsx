import React from 'react';
import { SpecimenVisualType } from '../data/surfaces';

interface SurfaceSpecimenVisualProps {
  type: SpecimenVisualType;
  title: string;
}

export const SurfaceSpecimenVisual: React.FC<SurfaceSpecimenVisualProps> = ({
  type,
  title,
}) => {
  if (type === 'travertine') {
    return (
      <div
        className="relative w-full h-full bg-[#E9DEC9] overflow-hidden flex flex-col justify-between p-5 sm:p-6 select-none"
        role="img"
        aria-label={title}
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 600 450"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="travBase" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFE6D5" />
              <stop offset="50%" stopColor="#E1D2B8" />
              <stop offset="100%" stopColor="#D6C3A4" />
            </linearGradient>
          </defs>
          <rect width="600" height="450" fill="url(#travBase)" />
          {/* Natural sedimentary horizontal travertine strata */}
          <path d="M 0 55 Q 150 48, 320 62 T 600 52" fill="none" stroke="#B79E7B" strokeWidth="4" strokeOpacity="0.45" />
          <path d="M 0 92 Q 190 105, 360 88 T 600 96" fill="none" stroke="#C8B291" strokeWidth="6" strokeOpacity="0.55" />
          <path d="M 0 140 Q 140 128, 300 145 T 600 135" fill="none" stroke="#9F8460" strokeWidth="2.5" strokeOpacity="0.38" />
          <path d="M 0 198 Q 210 212, 410 190 T 600 202" fill="none" stroke="#B79E7B" strokeWidth="5" strokeOpacity="0.45" />
          <path d="M 0 255 Q 170 242, 340 262 T 600 250" fill="none" stroke="#F6EFE2" strokeWidth="3.5" strokeOpacity="0.6" />
          <path d="M 0 315 Q 220 330, 420 308 T 600 320" fill="none" stroke="#A88D69" strokeWidth="3" strokeOpacity="0.42" />
          <path d="M 0 375 Q 160 362, 350 382 T 600 370" fill="none" stroke="#C4AD8B" strokeWidth="5" strokeOpacity="0.5" />
          {/* Carved stone block grooves */}
          <line x1="0" y1="150" x2="600" y2="150" stroke="#8C7355" strokeWidth="1.2" strokeOpacity="0.4" />
          <line x1="0" y1="300" x2="600" y2="300" stroke="#8C7355" strokeWidth="1.2" strokeOpacity="0.4" />
          <line x1="280" y1="0" x2="280" y2="150" stroke="#8C7355" strokeWidth="1" strokeOpacity="0.35" />
          <line x1="420" y1="150" x2="420" y2="300" stroke="#8C7355" strokeWidth="1" strokeOpacity="0.35" />
          <line x1="210" y1="300" x2="210" y2="450" stroke="#8C7355" strokeWidth="1" strokeOpacity="0.35" />
        </svg>

        <div className="relative z-10 flex items-center justify-between text-[11px] font-medium tracking-wider text-[#463B2C] tabular-nums">
          <span>EXTERIOR STONE SYSTEM</span>
          <span>CARVED TRAVERTINE</span>
        </div>

        <div className="relative z-10 bg-[#F7F5F0]/92 border border-[#D8CEBE] p-3.5 max-w-[250px]">
          <p className="text-[11px] font-semibold text-[#181816] mb-2">
            Travertine Layer Specification
          </p>
          <div className="space-y-1.5 text-[11px] text-[#5C5A55] tabular-nums">
            <div className="flex items-center justify-between border-b border-[#E2DDD5] pb-1">
              <span>Top Shield</span>
              <span>UV Waterproof Sealer</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#E2DDD5] pb-1">
              <span>Vein Coat</span>
              <span>3.0mm Carved Stone</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Substrate</span>
              <span>Alkali-Resistant Primer</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'rockwall') {
    return (
      <div
        className="relative w-full h-full bg-[#C9B698] overflow-hidden flex flex-col justify-between p-5 sm:p-6 select-none"
        role="img"
        aria-label={title}
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 600 450"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <pattern id="rockwallGrit" width="44" height="44" patternUnits="userSpaceOnUse">
              <rect width="44" height="44" fill="#C7B293" />
              <polygon points="4,8 9,5 12,10 6,13" fill="#9E8360" opacity="0.7" />
              <polygon points="20,4 27,6 25,12 18,10" fill="#E3D4BC" opacity="0.75" />
              <polygon points="34,11 41,9 40,17 32,16" fill="#7C6447" opacity="0.55" />
              <polygon points="8,24 15,21 17,29 9,30" fill="#DFCBB0" opacity="0.7" />
              <polygon points="24,20 31,23 28,31 22,28" fill="#8E7454" opacity="0.6" />
              <polygon points="35,31 42,29 41,38 34,37" fill="#EAE0CE" opacity="0.65" />
              <polygon points="3,36 10,35 12,42 4,41" fill="#6E5A41" opacity="0.5" />
              <circle cx="19" cy="37" r="2.1" fill="#A98E6A" opacity="0.65" />
              <circle cx="30" cy="14" r="1.7" fill="#5D4B36" opacity="0.45" />
            </pattern>
          </defs>
          <rect width="600" height="450" fill="url(#rockwallGrit)" />
          <rect width="600" height="450" fill="#181816" opacity="0.06" />
        </svg>

        <div className="relative z-10 flex items-center justify-between text-[11px] font-medium tracking-wider text-[#262018] tabular-nums bg-[#F7F5F0]/80 px-2.5 py-1">
          <span>CRUSHED STONE AGGREGATE</span>
          <span>ROCKWALL FINISH</span>
        </div>

        <div className="relative z-10 bg-[#181816]/90 border border-[#3E3B35] p-3.5 max-w-[255px] text-[#F7F5F0]">
          <p className="text-[11px] font-semibold mb-2 text-[#EFECE6]">
            Weatherproof Stone Matrix
          </p>
          <div className="space-y-1.5 text-[11px] text-[#D2CCC0] tabular-nums">
            <div className="flex items-center justify-between border-b border-[#33312C] pb-1">
              <span>Aggregate</span>
              <span>Natural Silica &amp; Granite</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#33312C] pb-1">
              <span>Protection</span>
              <span>100% Heat &amp; Rain Shield</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Guarantee</span>
              <span>Written Company Warranty</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'graphy') {
    return (
      <div
        className="relative w-full h-full bg-[#DFD8CA] overflow-hidden flex flex-col justify-between p-5 sm:p-6 select-none"
        role="img"
        aria-label={title}
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 600 450"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <pattern id="graphyFine" width="24" height="24" patternUnits="userSpaceOnUse">
              <rect width="24" height="24" fill="#DCD4C5" />
              <circle cx="4" cy="5" r="1.1" fill="#C4B9A6" opacity="0.75" />
              <circle cx="12" cy="3" r="0.9" fill="#EEE8DC" opacity="0.85" />
              <circle cx="20" cy="7" r="1.2" fill="#B5A994" opacity="0.65" />
              <circle cx="8" cy="14" r="1.1" fill="#EDE7DA" opacity="0.8" />
              <circle cx="16" cy="15" r="1.0" fill="#B8AC97" opacity="0.7" />
              <circle cx="3" cy="21" r="0.9" fill="#BEB39F" opacity="0.7" />
              <circle cx="13" cy="21" r="1.1" fill="#F2EDE2" opacity="0.75" />
              <circle cx="21" cy="20" r="1.0" fill="#B2A690" opacity="0.65" />
            </pattern>
          </defs>
          <rect width="600" height="450" fill="url(#graphyFine)" />
          {/* Subtle architectural light shadow */}
          <polygon points="0,0 380,0 160,450 0,450" fill="#FFFFFF" opacity="0.12" />
        </svg>

        <div className="relative z-10 flex items-center justify-between text-[11px] font-medium tracking-wider text-[#45413A] tabular-nums">
          <span>ACRYLIC GRIT SYSTEM</span>
          <span>GRAPHY TEXTURE</span>
        </div>

        <div className="relative z-10 bg-[#F7F5F0]/92 border border-[#D8D2C8] p-3.5 max-w-[250px]">
          <p className="text-[11px] font-semibold text-[#181816] mb-2">
            Crack-Bridging Trowel Coat
          </p>
          <div className="space-y-1.5 text-[11px] text-[#5C5A55] tabular-nums">
            <div className="flex items-center justify-between border-b border-[#E2DDD5] pb-1">
              <span>Finish</span>
              <span>Fine Stippled Sand Grit</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#E2DDD5] pb-1">
              <span>Climate</span>
              <span>Anti-Fungal &amp; Washable</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Thickness</span>
              <span>1.8mm High-Build Acrylic</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'ceiling') {
    return (
      <div
        className="relative w-full h-full bg-[#EFEAE1] overflow-hidden flex flex-col justify-between p-5 sm:p-6 select-none"
        role="img"
        aria-label={title}
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 600 450"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="600" height="450" fill="#EAE4D8" />
          {/* Architectural recessed coffer ceiling perspective */}
          <rect x="40" y="36" width="520" height="310" fill="#F5F2EB" stroke="#C8C0B2" strokeWidth="1.5" />
          <rect x="85" y="72" width="430" height="238" fill="#E3DDD1" stroke="#9A5B36" strokeWidth="1.5" strokeOpacity="0.65" />
          {/* Warm cove glow lines */}
          <rect x="92" y="79" width="416" height="224" fill="#F7F5F0" stroke="#DFB47A" strokeWidth="3" strokeOpacity="0.65" />
          {/* Recessed architectural downlights */}
          <circle cx="145" cy="115" r="5" fill="#181816" opacity="0.7" />
          <circle cx="300" cy="115" r="5" fill="#181816" opacity="0.7" />
          <circle cx="455" cy="115" r="5" fill="#181816" opacity="0.7" />
          <circle cx="145" cy="268" r="5" fill="#181816" opacity="0.7" />
          <circle cx="300" cy="268" r="5" fill="#181816" opacity="0.7" />
          <circle cx="455" cy="268" r="5" fill="#181816" opacity="0.7" />
          {/* Drafting dimension lines */}
          <line x1="85" y1="54" x2="515" y2="54" stroke="#8C867B" strokeWidth="1" strokeDasharray="4 4" />
        </svg>

        <div className="relative z-10 flex items-center justify-between text-[11px] font-medium tracking-wider text-[#5C5A55] tabular-nums">
          <span>GYPSUM &amp; POP ASSEMBLY</span>
          <span>RECESSED LED COVE</span>
        </div>

        <div className="relative z-10 bg-[#F7F5F0]/95 border border-[#D8D2C8] p-3.5 max-w-[265px]">
          <p className="text-[11px] font-semibold text-[#181816] mb-2">
            Suspended Ceiling Section
          </p>
          <div className="space-y-1.5 text-[11px] text-[#5C5A55] tabular-nums">
            <div className="flex items-center justify-between border-b border-[#E2DDD5] pb-1">
              <span>Framing</span>
              <span>Heavy-Gauge GI Channels</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#E2DDD5] pb-1">
              <span>Board</span>
              <span>12.5mm Gypsum / POP</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Lighting</span>
              <span>Concealed Warm Cove Track</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Panaflex & Commercial Signage
  return (
    <div
      className="relative w-full h-full bg-[#1C1E22] overflow-hidden flex flex-col justify-between p-5 sm:p-6 select-none"
      role="img"
      aria-label={title}
    >
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 600 450"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="600" height="450" fill="#1A1C20" />
        {/* Architectural fascia backlit lightbox frame */}
        <rect x="44" y="68" width="512" height="210" fill="#23262C" stroke="#B6914B" strokeWidth="2" />
        <rect x="60" y="84" width="480" height="178" fill="#141619" stroke="#3B3E45" strokeWidth="1" />
        {/* Warm LED backlight grid lines */}
        <line x1="80" y1="120" x2="520" y2="120" stroke="#D1A95E" strokeWidth="1.5" strokeOpacity="0.4" />
        <line x1="80" y1="173" x2="520" y2="173" stroke="#D1A95E" strokeWidth="2.5" strokeOpacity="0.7" />
        <line x1="80" y1="226" x2="520" y2="226" stroke="#D1A95E" strokeWidth="1.5" strokeOpacity="0.4" />
        {/* Corner brackets */}
        <path d="M 44 92 L 44 68 L 68 68" fill="none" stroke="#DFBD79" strokeWidth="3" />
        <path d="M 532 68 L 556 68 L 556 92" fill="none" stroke="#DFBD79" strokeWidth="3" />
        <path d="M 44 254 L 44 278 L 68 278" fill="none" stroke="#DFBD79" strokeWidth="3" />
        <path d="M 532 278 L 556 278 L 556 254" fill="none" stroke="#DFBD79" strokeWidth="3" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-medium tracking-wider text-[#C7C2B8] tabular-nums">
        <span>COMMERCIAL BRANDING</span>
        <span>BACKLIT PANAFLEX</span>
      </div>

      <div className="relative z-10 bg-[#181816]/94 border border-[#3E3D39] p-3.5 max-w-[270px] text-[#F7F5F0]">
        <p className="text-[11px] font-semibold mb-2 text-[#EFECE6]">
          Signage Frame &amp; Print Build
        </p>
        <div className="space-y-1.5 text-[11px] text-[#C7C2B8] tabular-nums">
          <div className="flex items-center justify-between border-b border-[#2E2D2A] pb-1">
            <span>Media</span>
            <span>510 gsm Star Flex UV Print</span>
          </div>
          <div className="flex items-center justify-between border-b border-[#2E2D2A] pb-1">
            <span>Illumination</span>
            <span>IP65 Waterproof LED Array</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Structure</span>
            <span>18-Gauge GI Steel Box Frame</span>
          </div>
        </div>
      </div>
    </div>
  );
};
