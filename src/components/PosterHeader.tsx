import React from 'react';
import { SdnPaluhomboLogo } from './SdnPaluhomboLogo';

interface PosterHeaderProps {
  isPidFitMode?: boolean;
}

export const PosterHeader: React.FC<PosterHeaderProps> = ({ isPidFitMode = false }) => {
  return (
    <div
      className={`relative w-full overflow-hidden select-none px-1 sm:px-3 ${
        isPidFitMode ? 'py-0.5' : 'pb-2 pt-1'
      }`}
    >
      {/* Top Jungle Leaves Canopy background with bright cheerful sky and greenery */}
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-sky-400/60 via-emerald-400/30 to-transparent pointer-events-none z-0" />

      {/* Main Header Container matching poster */}
      <div className="relative z-10 flex items-center justify-between gap-2 max-w-6xl mx-auto">
        {/* Left Explorer Boy + Speech Bubble */}
        <div className="flex items-center gap-2 flex-shrink-0 w-1/4 max-w-[240px]">
          {/* Boy Explorer SVG Avatar */}
          <div
            className={`relative flex-shrink-0 filter drop-shadow-md ${
              isPidFitMode ? 'w-11 h-11 sm:w-16 sm:h-16' : 'w-14 h-14 sm:w-20 sm:h-20'
            }`}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Safari Hat */}
              <ellipse cx="50" cy="36" rx="42" ry="14" fill="#a16207" stroke="#713f12" strokeWidth="2.5" />
              <path d="M 22 36 C 22 16, 78 16, 78 36 Z" fill="#ca8a04" stroke="#713f12" strokeWidth="2.5" />
              {/* Green hat band */}
              <path d="M 23 34 C 32 30, 68 30, 77 34" stroke="#15803d" strokeWidth="4" fill="none" />
              {/* Face */}
              <circle cx="50" cy="54" r="22" fill="#fed7aa" stroke="#713f12" strokeWidth="2" />
              {/* Hair strands */}
              <path d="M 32 44 Q 38 48 42 44 M 58 44 Q 62 48 68 44" stroke="#713f12" strokeWidth="2.5" fill="none" />
              {/* Eyes */}
              <circle cx="42" cy="52" r="3" fill="#1e293b" />
              <circle cx="58" cy="52" r="3" fill="#1e293b" />
              <circle cx="43" cy="51" r="1" fill="#ffffff" />
              <circle cx="59" cy="51" r="1" fill="#ffffff" />
              {/* Cheerful Smile */}
              <path d="M 43 62 Q 50 68 57 62" stroke="#b91c1c" strokeWidth="2.5" fill="#fca5a5" strokeLinecap="round" />
              {/* Cheeks */}
              <circle cx="37" cy="58" r="3.5" fill="#f87171" opacity="0.6" />
              <circle cx="63" cy="58" r="3.5" fill="#f87171" opacity="0.6" />
              {/* Safari Shirt collar */}
              <path d="M 35 74 L 50 82 L 65 74 L 68 98 L 32 98 Z" fill="#eab308" stroke="#713f12" strokeWidth="2" />
              <path d="M 50 75 L 50 98" stroke="#713f12" strokeWidth="2" />
              {/* Thumbs up hand */}
              <circle cx="78" cy="74" r="8" fill="#fed7aa" stroke="#713f12" strokeWidth="1.8" />
              <path d="M 78 68 L 78 78" stroke="#713f12" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          {/* Speech Bubble */}
          <div
            className={`relative bg-[#fef9c3] border-2 border-[#ca8a04] rounded-2xl shadow-md hidden sm:block text-slate-800 ${
              isPidFitMode ? 'p-1.5' : 'p-2 sm:p-2.5'
            }`}
          >
            <div className="absolute -top-2 left-2 bg-[#15803d] text-white text-[8.5px] font-black px-1.5 py-0.2 rounded-sm tracking-tight uppercase shadow-xs">
              Misi Petualang!
            </div>
            <p className="text-[9px] sm:text-[10px] leading-tight font-extrabold text-slate-800">
              Yuk, jelajahi ekosistem & jawab kuis! Yang tercepat sampai garis akhir menjadi{' '}
              <span className="text-[#b45309] font-black underline decoration-amber-400">JUARA EKOSISTEM! 🏆</span>
            </p>
            <div className="absolute -left-2 top-5 w-0 h-0 border-t-6 border-t-transparent border-r-8 border-r-[#fef9c3] border-b-6 border-b-transparent" />
          </div>
        </div>

        {/* Center Main 3D Title + School Label */}
        <div className="flex-1 flex flex-col items-center justify-center text-center px-1">
          {/* Top School Label Badge with Tut Wuri Handayani */}
          <div className="inline-flex items-center gap-1.5 bg-white/90 border-2 border-sky-400 rounded-full px-3 py-0.5 mb-0.5 shadow-sm">
            <SdnPaluhomboLogo size="sm" showText={false} className="w-5 h-5" />
            <span className="text-[9.5px] sm:text-[11px] font-black font-['Fredoka'] tracking-wider text-sky-900 uppercase">
              SDN PALUHOMBO 02 · KELAS 5 SD
            </span>
          </div>
          {/* "ULAR TANGGA" 3D title */}
          <div className="relative">
            <h1
              className={`font-['Fredoka'] font-black tracking-wider uppercase text-[#c2410c] select-none absolute inset-0 translate-y-1 translate-x-0.5 ${
                isPidFitMode
                  ? 'text-2xl sm:text-4xl md:text-5xl'
                  : 'text-3xl sm:text-5xl md:text-6xl'
              }`}
              style={{
                textShadow: '0 3px 0 #9a3412, 0 5px 0 #7c2d12, 0 8px 10px rgba(0,0,0,0.4)',
                WebkitTextStroke: '5px #7c2d12',
              }}
            >
              ULAR TANGGA
            </h1>
            <h1
              className={`relative font-['Fredoka'] font-black tracking-wider uppercase text-[#fef08a] select-none ${
                isPidFitMode
                  ? 'text-2xl sm:text-4xl md:text-5xl'
                  : 'text-3xl sm:text-5xl md:text-6xl'
              }`}
              style={{
                WebkitTextStroke: '2px #78350f',
                filter: 'drop-shadow(0 2px 2px rgba(254, 240, 138, 0.4))',
              }}
            >
              ULAR TANGGA
            </h1>
          </div>

          {/* "PETUALANGAN EKOSISTEM" 3D title */}
          <div className="relative -mt-1">
            <h2
              className={`font-['Fredoka'] font-black tracking-wider uppercase text-[#0369a1] select-none absolute inset-0 translate-y-1 translate-x-0.5 ${
                isPidFitMode
                  ? 'text-xl sm:text-3xl md:text-4xl'
                  : 'text-2xl sm:text-4xl md:text-5xl'
              }`}
              style={{
                textShadow: '0 3px 0 #075985, 0 5px 0 #0c4a6e, 0 8px 10px rgba(0,0,0,0.4)',
                WebkitTextStroke: '4px #0c4a6e',
              }}
            >
              PETUALANGAN EKOSISTEM
            </h2>
            <h2
              className={`relative font-['Fredoka'] font-black tracking-wider uppercase text-[#38bdf8] select-none ${
                isPidFitMode
                  ? 'text-xl sm:text-3xl md:text-4xl'
                  : 'text-2xl sm:text-4xl md:text-5xl'
              }`}
              style={{
                WebkitTextStroke: '2px #0c4a6e',
              }}
            >
              PETUALANGAN EKOSISTEM
            </h2>
          </div>

          {/* Orange Ribbon Subtitle Banner */}
          <div className="mt-0.5 relative inline-block">
            <div
              className={`bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 border border-amber-800 text-slate-950 font-black rounded-full shadow-md tracking-wide uppercase ${
                isPidFitMode
                  ? 'text-[10px] sm:text-xs md:text-sm px-3 sm:px-5 py-0.5'
                  : 'text-[11px] sm:text-sm md:text-base px-4 sm:px-7 py-1'
              }`}
            >
              🌿 Rantai Makanan & Jaring-Jaring Makanan · Kelas 5 SD 🌿
            </div>
          </div>
        </div>

        {/* Right Explorer Girl + FINISH Banner */}
        <div className="flex items-center justify-end gap-2 flex-shrink-0 w-1/4 max-w-[240px]">
          {/* FINISH Trophy Ribbon */}
          <div
            className={`relative bg-gradient-to-b from-[#fef08a] to-[#f59e0b] border-2 border-[#b45309] rounded-2xl shadow-lg text-center hidden sm:flex flex-col items-center ${
              isPidFitMode ? 'p-1' : 'p-1 sm:p-2'
            }`}
          >
            <div className="text-lg sm:text-xl leading-none animate-bounce">🏆</div>
            <span className="font-['Fredoka'] font-black text-xs sm:text-sm text-[#78350f] tracking-wider uppercase">
              FINISH
            </span>
            <span className="text-[8px] font-bold text-amber-950/80">Kotak 60</span>
          </div>

          {/* Girl Explorer SVG Avatar */}
          <div
            className={`relative flex-shrink-0 filter drop-shadow-md ${
              isPidFitMode ? 'w-11 h-11 sm:w-16 sm:h-16' : 'w-14 h-14 sm:w-20 sm:h-20'
            }`}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Hair Braids behind */}
              <ellipse cx="28" cy="62" rx="7" ry="14" fill="#78350f" />
              <ellipse cx="72" cy="62" rx="7" ry="14" fill="#78350f" />
              {/* Safari Hat */}
              <ellipse cx="50" cy="34" rx="42" ry="14" fill="#a16207" stroke="#713f12" strokeWidth="2.5" />
              <path d="M 22 34 C 22 14, 78 14, 78 34 Z" fill="#ca8a04" stroke="#713f12" strokeWidth="2.5" />
              {/* Green hat band */}
              <path d="M 23 32 C 32 28, 68 28, 77 32" stroke="#15803d" strokeWidth="4" fill="none" />
              {/* Face */}
              <circle cx="50" cy="52" r="22" fill="#fed7aa" stroke="#713f12" strokeWidth="2" />
              {/* Bangs */}
              <path d="M 32 42 Q 42 48 50 42 Q 58 48 68 42" fill="#78350f" />
              {/* Eyes */}
              <circle cx="42" cy="51" r="3" fill="#1e293b" />
              <circle cx="58" cy="51" r="3" fill="#1e293b" />
              <circle cx="43" cy="50" r="1" fill="#ffffff" />
              <circle cx="59" cy="50" r="1" fill="#ffffff" />
              {/* Cheerful Smile */}
              <path d="M 43 61 Q 50 67 57 61" stroke="#b91c1c" strokeWidth="2.5" fill="#fca5a5" strokeLinecap="round" />
              {/* Cheeks */}
              <circle cx="36" cy="56" r="3.5" fill="#f87171" opacity="0.6" />
              <circle cx="64" cy="56" r="3.5" fill="#f87171" opacity="0.6" />
              {/* Binoculars */}
              <rect x="42" y="72" width="7" height="12" rx="2" fill="#1e293b" stroke="#000" strokeWidth="1" />
              <rect x="51" y="72" width="7" height="12" rx="2" fill="#1e293b" stroke="#000" strokeWidth="1" />
              <line x1="45" y1="76" x2="55" y2="76" stroke="#475569" strokeWidth="2" />
              <path d="M 38 68 Q 50 78 62 68" stroke="#1e293b" strokeWidth="1.5" fill="none" />
              {/* Waving hand */}
              <circle cx="82" cy="46" r="6.5" fill="#fed7aa" stroke="#713f12" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
