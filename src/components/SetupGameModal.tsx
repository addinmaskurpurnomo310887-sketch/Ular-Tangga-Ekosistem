import React, { useState } from 'react';
import { Team } from '../types/game';
import { AVATAR_OPTIONS } from '../data/boardConfig';

interface SetupGameModalProps {
  currentTeam: Team;
  onStartGame: (team: Team) => void;
  onClose?: () => void;
}

export const SetupGameModal: React.FC<SetupGameModalProps> = ({
  currentTeam,
  onStartGame,
  onClose,
}) => {
  const [teamName, setTeamName] = useState<string>(currentTeam.name);
  const [members, setMembers] = useState<string>(currentTeam.members || 'Siswa Kelas 5 SD');
  const [selectedAvatarIdx, setSelectedAvatarIdx] = useState<number>(0);

  const handleStart = () => {
    const avatarDef = AVATAR_OPTIONS[selectedAvatarIdx % AVATAR_OPTIONS.length];
    const newTeam: Team = {
      id: 'team-1',
      name: teamName.trim() || 'Tim Petualang Ekosistem',
      mascotName: avatarDef.name,
      avatar: avatarDef.emoji,
      color: avatarDef.color,
      bgColor: avatarDef.bgColor,
      borderColor: avatarDef.borderColor,
      position: 0, // Starts at START (outside box 1)
      members: members.trim() || 'Siswa Kelas 5 SD',
      rollCount: 0,
      correctAnswersCount: 0,
      wrongAnswersCount: 0,
      laddersClimbed: 0,
      snakesBitten: 0,
      challengesCompleted: 0,
      score: 0,
    };

    onStartGame(newTeam);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-emerald-950/80 backdrop-blur-xs">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border-4 border-emerald-600 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Banner */}
        <div className="p-5 bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-800 text-white text-center">
          <div className="text-4xl mb-1">🤝🌿🏆</div>
          <h2 className="text-xl sm:text-2xl font-black font-['Fredoka'] tracking-wide">
            PENGATURAN TIM PETUALANG
          </h2>
          <p className="text-xs sm:text-sm text-emerald-200 mt-1">
            Bekerjasama sebagai 1 Tim untuk menaklukkan 60 kotak Ekosistem!
          </p>
        </div>

        {/* Configuration Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* Team Name Input */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Nama Tim
            </label>
            <input
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Contoh: Tim Harimau Sawah / Kelas 5A"
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-300 bg-slate-50 text-slate-800 text-sm font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white"
            />
          </div>

          {/* Members / Class Input */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Anggota Tim / Kelas
            </label>
            <input
              type="text"
              value={members}
              onChange={(e) => setMembers(e.target.value)}
              placeholder="Contoh: Siswa Kelas 5 SD / Tim Belajar Ceria"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 text-slate-800 text-xs focus:outline-none focus:border-emerald-500 focus:bg-white"
            />
          </div>

          {/* Team Mascot Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Pilih Maskot Satwa Tim
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {AVATAR_OPTIONS.map((av, idx) => {
                const isSelected = selectedAvatarIdx === idx;
                return (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => setSelectedAvatarIdx(idx)}
                    className={`p-2.5 rounded-2xl border-2 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-500/40 scale-102 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <span className="text-3xl mb-1">{av.emoji}</span>
                    <strong className="text-xs text-slate-800">{av.name}</strong>
                    <span className="text-[10px] text-slate-500 leading-tight mt-0.5">
                      {av.role}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Info Card for Team Collaboration */}
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs space-y-1">
            <strong className="block text-amber-900 font-bold flex items-center gap-1">
              <span>💡</span> Petualangan Kolaborasi 1 Tim:
            </strong>
            <p className="leading-relaxed">
              Seluruh anggota tim berdiskusi bersama untuk menentukan jawaban setiap pertanyaan di papan. Jika benar tim akan bertahan & naik tangga, jika keliru tim mundur 2 langkah bersama-sama!
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          {onClose && (
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-600 hover:bg-slate-100 font-bold text-xs cursor-pointer"
            >
              Batal
            </button>
          )}
          <button
            onClick={handleStart}
            className="flex-1 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-sm shadow-md transition-transform active:scale-95 cursor-pointer flex items-center justify-center gap-2"
          >
            <span>🚀</span> Mulai Petualangan Tim!
          </button>
        </div>
      </div>
    </div>
  );
};
