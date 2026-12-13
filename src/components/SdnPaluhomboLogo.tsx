import React from 'react';

interface SdnPaluhomboLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
  theme?: 'light' | 'dark' | 'colorful';
}

export const SdnPaluhomboLogo: React.FC<SdnPaluhomboLogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
  theme = 'colorful',
}) => {
  const sizeMap = {
    sm: 'w-9 h-9',
    md: 'w-14 h-14 sm:w-16 sm:h-16',
    lg: 'w-20 h-20 sm:w-24 sm:h-24',
    xl: 'w-28 h-28 sm:w-36 sm:h-36',
  };

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3.5 select-none ${className}`}>
      {/* Official Tut Wuri Handayani Logo (Exact Replica of uploaded emblem) */}
      <div className={`relative flex-shrink-0 ${sizeMap[size]} filter drop-shadow-md hover:scale-105 transition-transform duration-200`}>
        <svg
          viewBox="0 0 1000 1000"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Defs for gradients & clip-paths */}
          <defs>
            <path
              id="tutWuriTextArc"
              d="M 120 350 A 450 450 0 0 1 880 350"
              fill="none"
            />
            {/* Subtle gloss */}
            <linearGradient id="blueBadgeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="60%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
            {/* Flame gradient */}
            <linearGradient id="flameGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="35%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#eab308" />
            </linearGradient>
          </defs>

          {/* Pentagon / Octagonal Official Tut Wuri Shield Background (Deep Sky Blue #008cd4) */}
          <path
            d="M 500 20 
               L 880 200 
               L 970 560 
               L 780 920 
               L 500 970 
               L 220 920 
               L 30 560 
               L 120 200 Z"
            fill="url(#blueBadgeGrad)"
            stroke="#0284c7"
            strokeWidth="8"
            strokeLinejoin="round"
          />

          {/* Arched Text: TUT WURI HANDAYANI along the top curve */}
          <text
            fill="#1e293b"
            fontSize="62"
            fontWeight="900"
            fontFamily="'Fredoka', 'Arial Black', sans-serif"
            letterSpacing="6"
          >
            <textPath
              href="#tutWuriTextArc"
              startOffset="50%"
              textAnchor="middle"
            >
              TUT WURI HANDAYANI
            </textPath>
          </text>

          {/* White Main Figure Group (Blad & Crest & Wings) */}
          <g fill="#ffffff" stroke="#111827" strokeWidth="22" strokeLinejoin="round" strokeLinecap="round">
            
            {/* Upper Tall Crest Feathers (3 central plumes) */}
            <path
              d="M 455 200 
                 C 470 170, 500 160, 500 160 
                 C 500 160, 530 170, 545 200 
                 L 535 370 
                 L 465 370 Z"
            />
            {/* Left Plume */}
            <path
              d="M 445 220 
                 C 400 230, 385 270, 395 300 
                 L 465 370 
                 L 445 220 Z"
            />
            {/* Right Plume */}
            <path
              d="M 555 220 
                 C 600 230, 615 270, 605 300 
                 L 535 370 
                 L 555 220 Z"
            />

            {/* Main Outer Stylized Wings (Left Wing) */}
            <path
              d="M 500 780 
                 C 430 760, 360 760, 290 770 
                 C 210 750, 160 670, 150 580 
                 C 140 490, 170 410, 180 380 
                 C 175 425, 200 480, 240 515 
                 C 200 510, 165 545, 175 585 
                 C 205 570, 245 580, 275 605 
                 C 220 625, 205 675, 240 710 
                 C 290 690, 335 710, 365 745 
                 C 380 680, 420 540, 470 470 
                 C 485 410, 470 370, 470 370 
                 C 470 370, 500 400, 500 450 
                 Z"
            />

            {/* Main Outer Stylized Wings (Right Wing) */}
            <path
              d="M 500 780 
                 C 570 760, 640 760, 710 770 
                 C 790 750, 840 670, 850 580 
                 C 860 490, 830 410, 820 380 
                 C 825 425, 800 480, 760 515 
                 C 800 510, 835 545, 825 585 
                 C 795 570, 755 580, 725 605 
                 C 780 625, 795 675, 760 710 
                 C 710 690, 665 710, 635 745 
                 C 620 680, 580 540, 530 470 
                 C 515 410, 530 370, 530 370 
                 C 530 370, 500 400, 500 450 
                 Z"
            />

            {/* Inner Center Torso / Belanga */}
            <path
              d="M 450 510 
                 C 420 560, 410 630, 460 700 
                 L 500 730 
                 L 540 700 
                 C 590 630, 580 560, 550 510 
                 Z"
            />

            {/* Center Golden Flame (Api Abadi Ilmu Pengetahuan) */}
            <path
              d="M 500 490 
                 C 470 550, 440 600, 455 650 
                 C 470 690, 530 690, 545 650 
                 C 560 600, 530 550, 500 490 Z"
              fill="url(#flameGrad)"
              stroke="#111827"
              strokeWidth="20"
            />
            {/* Inner Flame highlights */}
            <path
              d="M 500 525 
                 C 485 565, 465 600, 480 635 
                 C 490 660, 520 660, 525 635 
                 C 535 600, 515 565, 500 525 Z"
              fill="#fef08a"
              stroke="none"
            />

            {/* Lower Base Ring */}
            <ellipse cx="500" cy="735" rx="28" ry="38" fill="#ffffff" stroke="#111827" strokeWidth="18" />

            {/* Open Book (Buku Terbuka Pengetahuan) */}
            {/* Left Page */}
            <path
              d="M 500 805 
                 C 430 780, 350 795, 295 825 
                 L 280 875 
                 C 340 850, 430 840, 500 860 
                 Z"
              fill="#ffffff"
              stroke="#111827"
              strokeWidth="22"
            />
            {/* Right Page */}
            <path
              d="M 500 805 
                 C 570 780, 650 795, 705 825 
                 L 720 875 
                 C 660 850, 570 840, 500 860 
                 Z"
              fill="#ffffff"
              stroke="#111827"
              strokeWidth="22"
            />
            {/* Book Spine Center Line */}
            <line x1="500" y1="805" x2="500" y2="865" stroke="#111827" strokeWidth="20" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      {/* Accompanying Institution Typography with colorful accents */}
      {showText && (
        <div className="flex flex-col text-left leading-tight">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] sm:text-xs font-black tracking-wider uppercase px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-700 dark:text-sky-300 border border-sky-400/40">
              SEKOLAH DASAR NEGERI
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold text-amber-600 dark:text-amber-300">
              KEMDIKBUDRISTEK
            </span>
          </div>

          <span className="text-base sm:text-xl md:text-2xl font-['Fredoka'] font-black tracking-wide bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-800 dark:from-sky-300 dark:via-yellow-300 dark:to-emerald-300 bg-clip-text text-transparent">
            SDN PALUHOMBO 02
          </span>

          <span className="text-[10px] sm:text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1">
            <span>✨</span> Tut Wuri Handayani · Cerdas & Berkarakter
          </span>
        </div>
      )}
    </div>
  );
};
