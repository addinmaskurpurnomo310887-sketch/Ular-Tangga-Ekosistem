import React from 'react';
import { SdnPaluhomboLogo } from './SdnPaluhomboLogo';
import { Team } from '../types/game';
import { soundManager } from '../utils/audio';

interface HomePageProps {
  team: Team;
  onStartGame: () => void;
  onOpenEncyclopedia: () => void;
  onOpenSetup: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  team,
  onStartGame,
  onOpenEncyclopedia,
  onOpenSetup,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const handleStart = () => {
    soundManager.playCorrect();
    onStartGame();
  };

  return (
    <div className="h-screen max-h-screen w-full bg-gradient-to-b from-sky-400 via-teal-200 via-amber-100 to-emerald-300 text-slate-800 flex flex-col justify-between selection:bg-amber-400 selection:text-slate-900 relative overflow-hidden">
      {/* Decorative Floating Cartoon Elements (Warna-warni disukai anak SD) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-4 left-6 w-28 h-10 bg-white/70 rounded-full blur-xs opacity-60" />
        <div className="absolute top-12 right-12 w-36 h-12 bg-white/70 rounded-full blur-xs opacity-50" />
        <span className="absolute top-16 left-8 text-3xl opacity-35 select-none animate-bounce">☀️</span>
        <span className="absolute top-20 right-16 text-3xl opacity-35 select-none">🦋</span>
        <span className="absolute bottom-12 left-10 text-3xl opacity-30 select-none">🌿</span>
        <span className="absolute bottom-12 right-20 text-3xl opacity-30 select-none">🐸</span>
      </div>

      {/* Top Header Bar with Official Tut Wuri Handayani Logo & Developer Credentials */}
      <header className="relative z-20 border-b-2 border-white/80 bg-white/90 backdrop-blur-md px-3 sm:px-5 py-1.5 shadow-md flex-shrink-0">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {/* Left: Official Tut Wuri Handayani SDN Paluhombo 02 Emblem */}
          <SdnPaluhomboLogo size="sm" showText={true} />

          {/* Center: Grade Badge (Hidden on very small screens, visible on PID & tablets) */}
          <div className="hidden md:inline-flex items-center gap-1.5 bg-gradient-to-r from-pink-500 via-amber-400 via-emerald-500 to-sky-500 text-white px-3.5 py-1 rounded-full text-xs font-black shadow-sm border border-white tracking-wider uppercase animate-pulse">
            <span>🌈 IPAS FASE C · KELAS 5 SD · HARMONI DALAM EKOSISTEM 🌿</span>
          </div>

          {/* Right: Developer Tag & Interactive PID Screen Controls */}
          <div className="flex items-center gap-2">
            {/* Developer Identity Badge */}
            <div className="bg-gradient-to-r from-amber-100 via-orange-50 to-emerald-100 border-2 border-amber-400 rounded-xl px-2.5 py-1 flex items-center gap-2 shadow-xs">
              <span className="text-base sm:text-lg">👨‍🏫</span>
              <div className="text-left leading-none">
                <span className="text-[9px] font-black text-amber-800 block uppercase tracking-wider">
                  Pengembang
                </span>
                <span className="text-xs font-['Fredoka'] font-black text-slate-900 block leading-tight">
                  Addin Maskur Purnomo, S.Pd
                </span>
                <span className="text-[9.5px] text-emerald-800 font-bold block">
                  Guru SDN Paluhombo 02
                </span>
              </div>
            </div>

            {/* PID 75" Fullscreen Button */}
            <button
              onClick={onToggleFullscreen}
              className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 active:scale-95 text-white border-2 border-sky-300 rounded-xl px-2.5 sm:px-3 py-1.5 text-xs font-black flex items-center gap-1.5 shadow-sm transition cursor-pointer"
              title="Aktifkan Layar Penuh untuk Papan Interaktif Digital (PID)"
            >
              <span>{isFullscreen ? '🖥️' : '📺'}</span>
              <span className="font-['Fredoka'] tracking-wide hidden sm:inline">
                {isFullscreen ? 'Perkecil' : 'Layar Penuh PID'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area: Fits 100% in viewport without scrolling */}
      <main className="relative z-10 max-w-7xl mx-auto px-3 sm:px-5 py-1.5 sm:py-2 flex-1 min-h-0 w-full flex flex-col justify-between overflow-hidden">
        {/* Hero Title & Subtitle in compact height */}
        <div className="text-center flex-shrink-0 mb-1">
          <div className="relative inline-block">
            {/* 3D text shadow */}
            <h1
              className="font-['Fredoka'] font-black text-2xl sm:text-3xl md:text-4xl lg:text-[2.35rem] text-amber-900 tracking-wide uppercase select-none absolute inset-0 translate-y-1 translate-x-0.5 leading-tight"
              style={{ WebkitTextStroke: '4px #78350f' }}
            >
              ULAR TANGGA PETUALANGAN EKOSISTEM
            </h1>
            {/* 3D text front */}
            <h1
              className="relative font-['Fredoka'] font-black text-2xl sm:text-3xl md:text-4xl lg:text-[2.35rem] text-yellow-300 tracking-wide uppercase select-none filter drop-shadow-md leading-tight"
              style={{
                WebkitTextStroke: '2px #b45309',
                textShadow: '0 3px 0 #ea580c, 0 5px 10px rgba(0,0,0,0.22)',
              }}
            >
              ULAR TANGGA PETUALANGAN EKOSISTEM
            </h1>
          </div>

          <div className="mt-0.5">
            <span className="inline-block bg-white/90 border-2 border-sky-400 shadow-xs rounded-full px-4 py-0.5 text-xs sm:text-sm font-['Fredoka'] font-black text-sky-800 tracking-wide">
              🌾 Rantai Makanan & Jaring-Jaring Makanan · 60 Kotak Edukasi Interaktif 🌊
            </span>
          </div>
        </div>

        {/* Center Grid: Left (Story + Rules + Ecosystems) & Right (Team + Berdenyut MULAI + Encyclopedia) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-3 flex-1 min-h-0 items-stretch">
          {/* Left Column: Narrative Card with Rules & Habitats (Takes 7 cols on desktop/PID) */}
          <div className="md:col-span-7 lg:col-span-8 bg-white/95 border-3 border-amber-400 rounded-2xl p-2.5 sm:p-3.5 shadow-xl backdrop-blur-md flex flex-col justify-between overflow-hidden">
            {/* Story Header */}
            <div>
              <div className="flex items-center gap-2 border-b-2 border-amber-200 pb-1.5 mb-1.5">
                <span className="text-xl p-1 bg-amber-100 rounded-lg shadow-2xs">🎒</span>
                <div className="leading-tight">
                  <h2 className="font-['Fredoka'] text-sm sm:text-base text-emerald-800 font-black">
                    Misi Tim Petualang Ekosistem Kelas 5 SD
                  </h2>
                  <span className="text-[10px] sm:text-[11px] font-bold text-amber-700">
                    Belajar rantai makanan bersama tim di Papan Interaktif Digital!
                  </span>
                </div>
              </div>

              {/* Story Narrative Text */}
              <p className="text-[11.5px] sm:text-xs lg:text-[13px] text-slate-700 leading-snug font-medium mb-1.5">
                Halo adik-adik petualang kelas 5! Di alam semesta, semua makhluk hidup saling terhubung: 
                Matahari <span className="text-amber-500">☀️</span> memberi energi ke{' '}
                <strong className="text-emerald-700 bg-emerald-100 px-1 py-0.2 rounded font-black">
                  Produsen (Tumbuhan)
                </strong>{' '}
                untuk fotosintesis, dimakan{' '}
                <strong className="text-amber-800 bg-amber-100 px-1 py-0.2 rounded font-black">
                  Konsumen Herbivora
                </strong>
                , diburu{' '}
                <strong className="text-rose-700 bg-rose-100 px-1 py-0.2 rounded font-black">
                  Karnivora
                </strong>
                , hingga diuraikan oleh{' '}
                <strong className="text-teal-800 bg-teal-100 px-1 py-0.2 rounded font-black">
                  Pengurai (Jamur & Bakteri)
                </strong>
                .
              </p>

              <p className="text-[11px] sm:text-[12px] text-slate-600 leading-snug font-medium hidden sm:block">
                Bertualanglah bersama sebagai <strong>Satu Tim Solid</strong> melintasi 4 habitat: 
                <strong> Sawah, Hutan, Kolam, dan Samudra</strong>. Jawab kuis IPAS, pecahkan tantangan bintang, dan capai{' '}
                <span className="text-amber-700 font-black underline decoration-amber-400">Kotak 60 FINISH</span>{' '}
                untuk dinobatkan sebagai <span className="text-emerald-700 font-black">JUARA EKOSISTEM! 🏆</span>
              </p>
            </div>

            {/* 3 Quick Game Rules in 1 Row */}
            <div className="grid grid-cols-3 gap-2 my-1.5">
              <div className="bg-gradient-to-br from-amber-100 to-yellow-50 border-2 border-amber-400 rounded-xl p-1.5 flex items-start gap-1.5 shadow-2xs">
                <span className="text-lg">🎲</span>
                <div className="leading-tight">
                  <strong className="text-[11px] sm:text-xs text-amber-900 block font-['Fredoka']">
                    1. Lempar Dadu
                  </strong>
                  <span className="text-[9.5px] sm:text-[10px] text-slate-700 font-semibold block leading-tight">
                    Kocok dadu & langkahkan pion berurutan.
                  </span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-100 to-teal-50 border-2 border-emerald-400 rounded-xl p-1.5 flex items-start gap-1.5 shadow-2xs">
                <span className="text-lg">🪜</span>
                <div className="leading-tight">
                  <strong className="text-[11px] sm:text-xs text-emerald-900 block font-['Fredoka']">
                    2. Benar = Naik Tangga
                  </strong>
                  <span className="text-[9.5px] sm:text-[10px] text-slate-700 font-semibold block leading-tight">
                    Kunci posisi & melesat naik tangga!
                  </span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-rose-100 to-pink-50 border-2 border-rose-400 rounded-xl p-1.5 flex items-start gap-1.5 shadow-2xs">
                <span className="text-lg">🐍</span>
                <div className="leading-tight">
                  <strong className="text-[11px] sm:text-xs text-rose-900 block font-['Fredoka']">
                    3. Salah = Mundur 2
                  </strong>
                  <span className="text-[9.5px] sm:text-[10px] text-slate-700 font-semibold block leading-tight">
                    Mundur 2 langkah & waspada ular!
                  </span>
                </div>
              </div>
            </div>

            {/* 4 Ecosystem Habitat Badges in 1 Row */}
            <div className="grid grid-cols-4 gap-1.5 pt-1.5 border-t-2 border-amber-200">
              <div className="bg-lime-100/90 border border-lime-400 rounded-xl p-1 text-center shadow-2xs">
                <span className="text-base block">🌾</span>
                <span className="font-['Fredoka'] font-black text-[10px] sm:text-[11px] text-lime-900 block leading-tight">
                  Sawah
                </span>
                <span className="text-[8.5px] sm:text-[9.5px] font-bold text-lime-800 leading-none block truncate">
                  Padi · Katak · Elang
                </span>
              </div>

              <div className="bg-emerald-100/90 border border-emerald-500 rounded-xl p-1 text-center shadow-2xs">
                <span className="text-base block">🌲</span>
                <span className="font-['Fredoka'] font-black text-[10px] sm:text-[11px] text-emerald-950 block leading-tight">
                  Hutan
                </span>
                <span className="text-[8.5px] sm:text-[9.5px] font-bold text-emerald-800 leading-none block truncate">
                  Pohon · Rusa · Jamur
                </span>
              </div>

              <div className="bg-cyan-100/90 border border-cyan-400 rounded-xl p-1 text-center shadow-2xs">
                <span className="text-base block">💧</span>
                <span className="font-['Fredoka'] font-black text-[10px] sm:text-[11px] text-cyan-950 block leading-tight">
                  Kolam
                </span>
                <span className="text-[8.5px] sm:text-[9.5px] font-bold text-cyan-800 leading-none block truncate">
                  Teratai · Ikan · Bangau
                </span>
              </div>

              <div className="bg-blue-100/90 border border-blue-400 rounded-xl p-1 text-center shadow-2xs">
                <span className="text-base block">🌊</span>
                <span className="font-['Fredoka'] font-black text-[10px] sm:text-[11px] text-blue-950 block leading-tight">
                  Laut
                </span>
                <span className="text-[8.5px] sm:text-[9.5px] font-bold text-blue-800 leading-none block truncate">
                  Alga · Udang · Hiu
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Active Team + Animasi Berdenyut MULAI + Encyclopedia (Takes 5 or 4 cols) */}
          <div className="md:col-span-5 lg:col-span-4 flex flex-col justify-between gap-2 h-full">
            {/* Active Team Box (Ringkas & Menggemaskan) */}
            <div className="bg-white/95 border-3 border-emerald-400 rounded-2xl p-2.5 shadow-md flex items-center justify-between gap-2.5 flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="text-2xl sm:text-3xl p-1.5 bg-gradient-to-tr from-amber-400 to-orange-400 rounded-xl shadow-xs border-2 border-white flex-shrink-0">
                  {team.avatar}
                </div>
                <div className="text-left leading-tight">
                  <span className="text-[9.5px] font-black text-emerald-700 uppercase tracking-wider block">
                    Tim Petualang:
                  </span>
                  <span className="text-xs sm:text-sm font-['Fredoka'] font-black text-slate-900 block truncate">
                    {team.name} <span className="text-amber-600 font-bold">({team.mascotName})</span>
                  </span>
                  <span className="text-[9.5px] text-slate-500 font-semibold block truncate">
                    {team.members}
                  </span>
                </div>
              </div>

              <button
                onClick={onOpenSetup}
                className="text-[10px] bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 active:scale-95 text-white font-black rounded-lg px-2 py-1 transition cursor-pointer shadow-xs flex-shrink-0"
                title="Ganti Nama atau Maskot Tim"
              >
                ✏️ Ganti
              </button>
            </div>

            {/* BIG ACTION: Tombol MULAI dengan ANIMASI BERDENYUT (PULSE/HEARTBEAT) */}
            <div className="relative flex-1 flex flex-col justify-center my-0.5">
              {/* Outer Glowing Pulsating Ring Wave */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-400 via-rose-500 via-yellow-400 to-emerald-400 rounded-3xl blur-md animate-pulse-ring-glow pointer-events-none" />

              {/* Pulsating Start Button (Animasi Berdenyut animate-heartbeat) */}
              <button
                onClick={handleStart}
                className="animate-heartbeat relative w-full group touch-manipulation cursor-pointer transition-all duration-200 active:scale-95 bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 border-4 border-white text-slate-950 p-3 sm:p-4 rounded-2xl shadow-2xl flex items-center justify-center gap-3 select-none"
              >
                <span className="text-3xl sm:text-4xl animate-bounce flex-shrink-0">🚀</span>
                <div className="text-left">
                  <span className="block font-['Fredoka'] font-black text-2xl sm:text-3xl lg:text-4xl tracking-wider uppercase leading-none text-slate-950 drop-shadow-xs">
                    MULAI MAIN!
                  </span>
                  <span className="text-[10px] sm:text-xs font-black text-amber-950 uppercase tracking-wider block mt-1">
                    Sentuh Layar PID · Papan 60 Kotak
                  </span>
                </div>
              </button>
            </div>

            {/* Secondary Encyclopedia CTA */}
            <button
              onClick={onOpenEncyclopedia}
              className="bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 active:scale-95 border-2 border-white text-white px-3 py-2 rounded-xl font-['Fredoka'] font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition cursor-pointer flex-shrink-0"
            >
              <span className="text-lg">📚</span>
              <div className="text-left leading-tight">
                <span className="block">Buku Pintar IPAS (Ensiklopedia)</span>
                <span className="block text-[9.5px] font-sans font-bold text-emerald-100">
                  Ringkasan Materi & Kunci 60 Soal
                </span>
              </div>
            </button>
          </div>
        </div>
      </main>

      {/* Footer Bar: Developer & School Credentials (Single-Line Compact Bar) */}
      <footer className="relative z-20 border-t-2 border-white/80 bg-white/90 backdrop-blur-md py-1.5 px-3 sm:px-5 text-center text-xs text-slate-700 flex-shrink-0">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5">
          <div className="flex items-center gap-2">
            <span className="font-['Fredoka'] font-black text-slate-900 text-xs sm:text-sm">
              SDN PALUHOMBO 02
            </span>
            <span className="text-slate-400 font-bold">•</span>
            <span className="text-[11px] text-slate-700 font-semibold">
              Pengembang: <strong className="text-amber-800">Addin Maskur Purnomo, S.Pd</strong> (Guru SDN Paluhombo 02)
            </span>
          </div>

          <div className="text-right text-[10.5px] sm:text-[11px] text-slate-600 font-medium">
            <span>Didesain khusus untuk <strong>Layar Papan Interaktif Digital (PID) 75"</strong></span>
            <span className="text-emerald-700 font-bold ml-1.5">
              ✨ Harmoni dalam Ekosistem · Kurikulum Merdeka
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
