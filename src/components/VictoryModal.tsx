import React, { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Team } from '../types/game';
import { soundManager } from '../utils/audio';
import { SdnPaluhomboLogo } from './SdnPaluhomboLogo';

interface VictoryModalProps {
  team: Team;
  onRestart: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  team,
  onRestart,
}) => {
  const certificateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    soundManager.playVictory();

    const duration = 3.5 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  const handlePrintCertificate = () => {
    window.print();
  };

  const todayStr = new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'long',
  }).format(new Date());

  const totalQuestionsAnswered = team.correctAnswersCount + team.wrongAnswersCount;
  const accuracy =
    totalQuestionsAnswered > 0
      ? Math.round((team.correctAnswersCount / totalQuestionsAnswered) * 100)
      : 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-300 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border-4 border-amber-500 overflow-hidden my-auto">
        {/* Crown & Banner */}
        <div className="bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 p-6 text-center text-slate-900 relative">
          <div className="text-5xl sm:text-6xl mb-2 animate-bounce">🏆</div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-['Fredoka'] tracking-wide">
            SELAMAT! TIM ANDA JUARA EKOSISTEM!
          </h2>
          <p className="text-xs sm:text-sm font-medium text-amber-950 mt-1">
            Kompak berkolaborasi menaklukkan 60 kotak petualangan rantai & jaring makanan!
          </p>
        </div>

        {/* Team Highlight */}
        <div className="p-5 sm:p-6 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-amber-50 border-2 border-amber-200">
            <div className="flex items-center gap-4">
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg border-2 border-white ${team.bgColor}`}
              >
                {team.avatar}
              </div>
              <div>
                <span className="text-xs font-bold text-amber-800 tracking-wider">
                  TIM PEMENANG
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-800">
                  {team.name}
                </h3>
                <span className="text-xs text-slate-600 block">
                  {team.members || 'Siswa Kelas 5 SD'}
                </span>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center text-xs w-full sm:w-auto">
              <div className="bg-white p-2 rounded-xl border border-amber-200 shadow-2xs">
                <span className="block text-slate-500">Lemparan Dadu</span>
                <strong className="text-slate-800 text-sm">{team.rollCount} Kali</strong>
              </div>
              <div className="bg-white p-2 rounded-xl border border-amber-200 shadow-2xs">
                <span className="block text-slate-500">Akurasi Tim</span>
                <strong className="text-emerald-700 text-sm">{accuracy}%</strong>
              </div>
              <div className="bg-white p-2 rounded-xl border border-amber-200 shadow-2xs">
                <span className="block text-slate-500">Jawaban Benar</span>
                <strong className="text-emerald-700 text-sm">{team.correctAnswersCount}</strong>
              </div>
              <div className="bg-white p-2 rounded-xl border border-amber-200 shadow-2xs">
                <span className="block text-slate-500">Tantangan ⭐</span>
                <strong className="text-amber-700 text-sm">{team.challengesCompleted}</strong>
              </div>
              <div className="bg-white p-2 rounded-xl border border-amber-200 shadow-2xs">
                <span className="block text-slate-500">Naik Tangga 🪜</span>
                <strong className="text-teal-700 text-sm">{team.laddersClimbed}</strong>
              </div>
              <div className="bg-white p-2 rounded-xl border border-amber-200 shadow-2xs">
                <span className="block text-slate-500">Lolos Ular 🐍</span>
                <strong className="text-rose-700 text-sm">{team.snakesBitten}</strong>
              </div>
            </div>
          </div>

          {/* Digital Certificate for the Team */}
          <div
            ref={certificateRef}
            className="p-5 rounded-2xl border-4 border-double border-amber-400 bg-gradient-to-br from-yellow-50/60 via-white to-emerald-50/60 shadow-inner relative text-center space-y-3"
          >
            {/* Certificate Header with SDN Paluhombo 02 */}
            <div className="flex items-center justify-between gap-2 border-b border-amber-200 pb-2">
              <div className="flex items-center gap-2">
                <SdnPaluhomboLogo size="sm" showText={false} className="w-8 h-8" />
                <div className="text-left leading-tight">
                  <span className="text-[10px] sm:text-xs font-['Fredoka'] font-black text-emerald-950 block">
                    SDN PALUHOMBO 02
                  </span>
                  <span className="text-[8.5px] text-emerald-800 font-semibold block">
                    Kecamatan / Dinas Pendidikan
                  </span>
                </div>
              </div>
              <div className="text-right text-[9.5px] sm:text-xs text-amber-800 font-bold">
                <span>🌿 IPAS KELAS 5 SD</span>
                <span className="block text-[8px] text-slate-500">KURIKULUM MERDEKA</span>
              </div>
            </div>

            <h4 className="text-lg sm:text-xl font-black font-['Fredoka'] text-emerald-900 tracking-wider">
              PIAGAM PENGHARGAAN JUARA EKOSISTEM
            </h4>
            <p className="text-xs text-slate-600">Dianugerahkan kepada Tim:</p>

            <div className="py-1">
              <span className="text-xl sm:text-2xl font-extrabold text-amber-700 underline decoration-amber-400 decoration-wavy block">
                {team.name}
              </span>
              <span className="text-xs font-semibold text-slate-700 mt-1 block">
                Anggota: {team.members}
              </span>
            </div>

            <p className="text-xs text-slate-700 max-w-lg mx-auto leading-relaxed">
              Atas kekompakan dan keberhasilan menuntaskan misi 60 kotak petualangan: <strong>Rantai Makanan, Jaring-Jaring Makanan, Peran Produsen, Konsumen, Pengurai, dan Keseimbangan Alam</strong> pada Ular Tangga Petualangan Ekosistem.
            </p>

            <div className="pt-2 flex items-center justify-between text-[11px] text-slate-600 border-t border-amber-200">
              <div className="text-left">
                <span className="block text-[10px]">Tanggal: {todayStr}</span>
                <span className="font-semibold text-emerald-800 text-[10px]">🎖️ Terverifikasi Juara Ekosistem</span>
              </div>
              <div className="text-right">
                <span className="text-[9px] text-slate-500 block">Guru Pengembang:</span>
                <span className="font-bold text-slate-800 text-xs font-['Fredoka'] block">
                  Addin Maskur Purnomo, S.Pd
                </span>
                <span className="text-[9px] text-slate-500 block">Guru SDN Paluhombo 02</span>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <button
              onClick={handlePrintCertificate}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <span>🖨️</span> Cetak / Simpan Piagam Tim
            </button>

            <button
              onClick={onRestart}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-95"
            >
              <span>🔄</span> Main Lagi Bersama Tim
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
