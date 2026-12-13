import React from 'react';

interface PosterFooterProps {
  isPidFitMode?: boolean;
}

export const PosterFooter: React.FC<PosterFooterProps> = ({ isPidFitMode = false }) => {
  return (
    <div
      className={`relative w-full max-w-6xl mx-auto select-none px-1 sm:px-2 ${
        isPidFitMode ? 'mt-1' : 'mt-2'
      }`}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 items-stretch">
        {/* Panel 1: Aturan Permainan */}
        <div
          className={`relative bg-[#fffbeb] border-2 sm:border-3 border-[#d97706] rounded-2xl shadow-md flex flex-col justify-between ${
            isPidFitMode ? 'p-2 sm:p-2.5' : 'p-3'
          }`}
        >
          {/* Red push-pin */}
          <div className="absolute -top-2 left-4 w-3.5 h-3.5 rounded-full bg-red-600 border border-red-800 shadow-xs flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-white opacity-80" />
          </div>

          <div>
            <h3 className="font-['Fredoka'] font-black text-xs sm:text-sm md:text-base text-[#92400e] flex items-center gap-1.5 mb-1">
              <span>🎲</span> Aturan Permainan:
            </h3>
            <ol className="text-[10px] sm:text-[11.5px] text-slate-800 font-bold space-y-0.5 sm:space-y-1 leading-tight">
              <li className="flex items-start gap-1">
                <span className="text-[#b45309]">1.</span>
                <span>Lempar dadu, maju sesuai angka.</span>
              </li>
              <li className="flex items-start gap-1">
                <span className="text-[#b45309]">2.</span>
                <span>Berhenti di kotak, jawab pertanyaan.</span>
              </li>
              <li className="flex items-start gap-1">
                <span className="text-[#b45309]">3.</span>
                <span>
                  Jawaban benar <strong className="text-emerald-700">➔ tetap di posisi</strong>.
                </span>
              </li>
              <li className="flex items-start gap-1">
                <span className="text-[#b45309]">4.</span>
                <span>
                  Jawaban salah <strong className="text-rose-700">➔ mundur 2 langkah</strong>.
                </span>
              </li>
            </ol>
          </div>

          <div className="mt-1 pt-1 border-t border-amber-200/80 flex items-center justify-between text-[9px] sm:text-[10px] text-amber-900 font-semibold">
            <span>🏁 Finish di Kotak 60</span>
            <span>🏆 Juara Ekosistem!</span>
          </div>
        </div>

        {/* Panel 2: Keterangan */}
        <div
          className={`relative bg-[#ffffff] border-2 sm:border-3 border-[#16a34a] rounded-2xl shadow-md flex flex-col justify-between ${
            isPidFitMode ? 'p-2 sm:p-2.5' : 'p-3'
          }`}
        >
          <div>
            <h3 className="font-['Fredoka'] font-black text-xs sm:text-sm md:text-base text-[#15803d] flex items-center gap-1.5 mb-1">
              <span>🪜🐍</span> Keterangan:
            </h3>

            <div className="grid grid-cols-3 gap-1 mb-1 text-center text-xs font-bold">
              <div className="p-0.5 sm:p-1 bg-emerald-50 rounded-lg border border-emerald-200 text-emerald-800">
                <span className="text-xs sm:text-sm block">🪜</span>
                <span className="text-[9px] sm:text-[10px]">Naik Tangga</span>
              </div>
              <div className="p-0.5 sm:p-1 bg-rose-50 rounded-lg border border-rose-200 text-rose-800">
                <span className="text-xs sm:text-sm block">🐍</span>
                <span className="text-[9px] sm:text-[10px]">Turun Ular</span>
              </div>
              <div className="p-0.5 sm:p-1 bg-amber-50 rounded-lg border border-amber-200 text-amber-800">
                <span className="text-xs sm:text-sm block">⭐</span>
                <span className="text-[9px] sm:text-[10px]">Tantangan</span>
              </div>
            </div>

            <p className="text-[9.5px] sm:text-[10.5px] font-semibold text-slate-700 leading-tight">
              Ada <strong>5 Tangga</strong> & <strong>5 Ular</strong> dengan panjang berbeda di papan permainan!
            </p>
          </div>

          <div className="mt-1 text-[8.5px] sm:text-[9.5px] text-emerald-800 font-medium italic">
            🪜 Tangga: 2, 14, 20, 35, 44 · 🐍 Ular: 17, 31, 40, 51, 57
          </div>
        </div>

        {/* Panel 3: Pesan Lingkungan */}
        <div
          className={`relative bg-gradient-to-br from-[#d97706] via-[#b45309] to-[#92400e] border-2 sm:border-3 border-[#78350f] rounded-2xl shadow-md text-white flex flex-col items-center justify-center text-center overflow-hidden ${
            isPidFitMode ? 'p-2 sm:p-2.5' : 'p-3'
          }`}
        >
          <div className="relative z-10 flex flex-col items-center">
            <span className="text-xl sm:text-2xl mb-0.5 filter drop-shadow">🌱🌿🦅</span>
            <h3
              className="font-['Fredoka'] font-black text-xs sm:text-sm md:text-base tracking-wide uppercase text-amber-200 leading-tight"
              style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}
            >
              Jaga Keseimbangan Ekosistem
            </h3>
            <p className="font-extrabold text-[10px] sm:text-xs text-white mt-0.5">
              Untuk Kehidupan yang Lebih Baik
            </p>
            <div className="mt-1 px-2.5 py-0.2 rounded-full bg-white/20 text-[8.5px] sm:text-[9.5px] font-bold text-amber-100">
              IPAS Kelas 5 SD · Layar Interaktif
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
