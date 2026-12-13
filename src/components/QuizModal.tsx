import React, { useState } from 'react';
import { CellQuestion, Team } from '../types/game';
import { soundManager } from '../utils/audio';
import { LADDERS } from '../data/boardConfig';

interface QuizModalProps {
  question: CellQuestion;
  team: Team;
  onAnswerResolved: (isCorrect: boolean) => void;
  isInspectOnly?: boolean;
  onCloseInspect?: () => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  question,
  team,
  onAnswerResolved,
  isInspectOnly = false,
  onCloseInspect,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  const handleSelectOption = (index: number) => {
    if (hasSubmitted || isInspectOnly) return;
    setSelectedIndex(index);
    setHasSubmitted(true);

    if (index === question.correctIndex) {
      soundManager.playCorrect();
    } else {
      soundManager.playWrong();
    }
  };

  const isCorrect = selectedIndex === question.correctIndex;

  // Consequence details
  const currentCell = question.cellNumber;
  const ladder = LADDERS.find((l) => l.from === currentCell);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border-4 border-emerald-600 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header Bar */}
        <div
          className={`px-4 py-3 flex items-center justify-between text-white ${
            question.isChallenge
              ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600'
              : 'bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-700'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">{question.animalIcon || '🌿'}</span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold bg-white/20 px-2 py-0.5 rounded-sm">
                  Kotak {question.cellNumber} / 60
                </span>
                {question.isChallenge && (
                  <span className="text-xs font-bold bg-yellow-400 text-yellow-950 px-2 py-0.5 rounded-full flex items-center gap-1 animate-pulse">
                    ⭐ Kotak Tantangan Tim!
                  </span>
                )}
              </div>
              <h3 className="text-sm font-semibold tracking-wide text-white/90">
                Ekosistem {question.ecosystem.toUpperCase()}
              </h3>
            </div>
          </div>

          {isInspectOnly ? (
            <button
              onClick={onCloseInspect}
              className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1 rounded-lg text-xs font-bold cursor-pointer"
            >
              Tutup ✕
            </button>
          ) : (
            <div className="flex items-center gap-1.5 bg-black/20 px-3 py-1 rounded-full border border-white/20">
              <span className="text-base">{team.avatar}</span>
              <span className="text-xs font-bold truncate max-w-[120px]">{team.name}</span>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
          {/* Discussion instruction banner */}
          {!hasSubmitted && !isInspectOnly && (
            <div className="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center gap-2 text-xs text-emerald-900">
              <span className="text-base">🗣️</span>
              <span>
                <strong>Diskusi Tim:</strong> Musyawarahkan bersama anggota tim, lalu tentukan pilihan jawaban!
              </span>
            </div>
          )}

          {/* Question Text */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 sm:p-4">
            <p className="text-sm sm:text-base font-bold text-slate-800 leading-snug">
              {question.question}
            </p>
          </div>

          {/* Hint button */}
          {!hasSubmitted && !isInspectOnly && (
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setShowHint(!showHint)}
                className="text-xs font-medium text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
              >
                <span>💡</span> {showHint ? 'Sembunyikan Petunjuk' : 'Butuh Petunjuk Soal?'}
              </button>
            </div>
          )}

          {showHint && !hasSubmitted && (
            <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900">
              <strong>Petunjuk:</strong> {question.hint}
            </div>
          )}

          {/* Options List */}
          <div className="space-y-2">
            {question.options.map((opt, idx) => {
              const letter = String.fromCharCode(65 + idx); // A, B, C, D
              let stateStyles = 'border-slate-200 hover:border-emerald-400 bg-white hover:bg-emerald-50/50 text-slate-800';

              if (hasSubmitted || isInspectOnly) {
                if (idx === question.correctIndex) {
                  stateStyles = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold ring-2 ring-emerald-500/50';
                } else if (idx === selectedIndex) {
                  stateStyles = 'border-rose-400 bg-rose-50 text-rose-950 ring-2 ring-rose-400/50';
                } else {
                  stateStyles = 'border-slate-200 bg-slate-50/50 text-slate-400 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={hasSubmitted || isInspectOnly}
                  className={`w-full text-left p-3 sm:p-3.5 rounded-xl border-2 sm:border-3 transition-all flex items-start gap-3 outline-none touch-manipulation ${stateStyles} ${
                    !hasSubmitted && !isInspectOnly ? 'cursor-pointer active:scale-[0.99]' : ''
                  }`}
                >
                  <span
                    className={`flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center font-mono ${
                      hasSubmitted && idx === question.correctIndex
                        ? 'bg-emerald-600 text-white'
                        : hasSubmitted && idx === selectedIndex
                        ? 'bg-rose-500 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-xs sm:text-sm md:text-base leading-relaxed pt-0.5">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Result Feedback Banner & Explanation */}
          {(hasSubmitted || isInspectOnly) && (
            <div className="space-y-3 pt-2 border-t border-slate-100 animate-in fade-in duration-300">
              {!isInspectOnly && (
                <div
                  className={`p-3 rounded-xl border-2 flex items-center gap-3 ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                      : 'bg-rose-50 border-rose-300 text-rose-900'
                  }`}
                >
                  <span className="text-2xl">{isCorrect ? '🎉' : '⚠️'}</span>
                  <div>
                    <h4 className="font-bold text-sm">
                      {isCorrect ? 'Jawaban Tim Benar! Luar Biasa!' : 'Jawaban Tim Belum Tepat!'}
                    </h4>
                    <p className="text-xs">
                      {isCorrect
                        ? `Sesuai aturan permainan: Tim tetap di posisi aman (Kotak ${question.cellNumber}) dan siap melempar dadu di giliran berikutnya! 🚀`
                        : 'Aturan permainan: Tim harus mundur 2 langkah! Waspada sarang ular di belakang! 🐍'}
                    </p>
                  </div>
                </div>
              )}

              {/* Explanation Card */}
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs sm:text-sm text-blue-950 space-y-1">
                <span className="font-bold block text-blue-900 flex items-center gap-1 text-xs">
                  <span>📖</span> PEMBAHASAN IPAS KELAS 5 SD:
                </span>
                <p className="leading-relaxed text-blue-900/90">{question.explanation}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="p-3 sm:p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <div className="text-xs text-slate-500">
            {isInspectOnly ? (
              <span>Mode Eksplorasi Materi Pembelajaran</span>
            ) : hasSubmitted ? (
              <span>Tekan tombol untuk melanjutkan langkah tim</span>
            ) : (
              <span>Pilih satu jawaban yang telah disepakati</span>
            )}
          </div>

          {isInspectOnly ? (
            <button
              onClick={onCloseInspect}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              Tutup Materi
            </button>
          ) : hasSubmitted ? (
            <button
              onClick={() => onAnswerResolved(isCorrect)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white shadow-md transition-all cursor-pointer ${
                isCorrect
                  ? 'bg-emerald-600 hover:bg-emerald-700 active:scale-95'
                  : 'bg-amber-600 hover:bg-amber-700 active:scale-95'
              }`}
            >
              {isCorrect ? 'Benar! Tetap di Posisi Ini ➔' : 'Mengerti, Tim Mundur 2 Langkah ➔'}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};
