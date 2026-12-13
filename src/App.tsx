import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Team, CellQuestion, GamePhase, GameLogEntry } from './types/game';
import { Board } from './components/Board';
import { PosterHeader } from './components/PosterHeader';
import { PosterFooter } from './components/PosterFooter';
import { Dice } from './components/Dice';
import { QuizModal } from './components/QuizModal';
import { VictoryModal } from './components/VictoryModal';
import { EcosystemEncyclopediaModal } from './components/EcosystemEncyclopediaModal';
import { SetupGameModal } from './components/SetupGameModal';
import { HomePage } from './components/HomePage';
import { SdnPaluhomboLogo } from './components/SdnPaluhomboLogo';
import { getQuestionByCell } from './data/questionsData';
import { LADDERS, SNAKES } from './data/boardConfig';
import { soundManager } from './utils/audio';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'game'>('home');
  const [team, setTeam] = useState<Team>({
    id: 'team-1',
    name: 'Tim Petualang Ekosistem',
    mascotName: 'Si Elang Perkasa',
    avatar: '🦅',
    color: '#ea580c',
    bgColor: 'bg-amber-500',
    borderColor: 'border-amber-600',
    position: 0, // Starts at START (outside box 1)
    members: 'Siswa Kelas 5 SD',
    rollCount: 0,
    correctAnswersCount: 0,
    wrongAnswersCount: 0,
    laddersClimbed: 0,
    snakesBitten: 0,
    challengesCompleted: 0,
    score: 0,
  });

  const [gamePhase, setGamePhase] = useState<GamePhase>('turn_ready');
  const [diceValue, setDiceValue] = useState<number>(1);
  const [isRolling, setIsRolling] = useState<boolean>(false);
  const [activeQuestion, setActiveQuestion] = useState<CellQuestion | null>(null);
  const [inspectedQuestion, setInspectedQuestion] = useState<CellQuestion | null>(null);
  const [isVictorious, setIsVictorious] = useState<boolean>(false);
  const [showSetup, setShowSetup] = useState<boolean>(false);
  const [showEncyclopedia, setShowEncyclopedia] = useState<boolean>(false);
  const [showLogs, setShowLogs] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // 75-inch Interactive Display (PID) Fullscreen & Fit Mode
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isPidFitMode, setIsPidFitMode] = useState<boolean>(true); // Default to Fit-to-Screen for classroom PID

  const [logs, setLogs] = useState<GameLogEntry[]>([
    {
      id: '1',
      teamId: 'team-1',
      teamName: 'Tim Petualang Ekosistem',
      teamColor: '#10b981',
      text: 'Pion siap di START! Lempar dadu di bilah atas untuk memulai petualangan 60 kotak!',
      type: 'roll',
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const logsEndRef = useRef<HTMLDivElement>(null);

  // Monitor browser fullscreen state
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
      if (document.fullscreenElement) {
        setIsPidFitMode(true);
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Keyboard shortcut: F for fullscreen PID, Space for roll dice (great for teacher clicker)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
      if (e.code === 'Space' && gamePhase === 'turn_ready' && !activeQuestion) {
        e.preventDefault();
        handleRollDice();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gamePhase, activeQuestion]);

  // Toggle Fullscreen PID
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
      setIsPidFitMode(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (text: string, type: GameLogEntry['type']) => {
    const newEntry: GameLogEntry = {
      id: Math.random().toString(36).substring(2, 9),
      teamId: team.id,
      teamName: team.name,
      teamColor: team.color,
      text,
      type,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };
    setLogs((prev) => [...prev.slice(-35), newEntry]);
  };

  // Sequential Step-by-Step Dice Movement
  const handleRollDice = useCallback(async () => {
    if (gamePhase !== 'turn_ready' || isRolling) return;

    setIsRolling(true);
    setGamePhase('rolling');

    const roll = Math.floor(Math.random() * 6) + 1;
    setDiceValue(roll);

    // Roll duration
    await sleep(850);
    setIsRolling(false);
    setGamePhase('moving');

    const startPos = team.position;
    const targetPos = Math.min(60, startPos + roll);

    addLog(`Tim melempar dadu (${roll})! Melangkah maju dari ${startPos === 0 ? 'START' : `Kotak ${startPos}`} menuju Kotak ${targetPos}... 🎲`, 'roll');
    setTeam((prev) => ({ ...prev, rollCount: prev.rollCount + 1 }));

    // Move sequentially 1 by 1 (e.g. 0 -> 1 -> 2 -> 3)
    let current = startPos;
    while (current < targetPos) {
      current += 1;
      soundManager.playStep();
      setTeam((prev) => ({ ...prev, position: current }));
      await sleep(360);
    }

    // Arrived at targetPos
    await sleep(250);
    const question = getQuestionByCell(targetPos);
    setActiveQuestion(question);
    setGamePhase('question');

    if (question.isChallenge) {
      soundManager.playStarChallenge();
      addLog(`Tim mendarat di Kotak Tantangan ⭐ #${targetPos}!`, 'challenge');
    }
  }, [gamePhase, isRolling, team.position]);

  // Answer resolution: correct answer STAYS in position; wrong retreats 2 steps
  const handleAnswerResolved = async (isCorrect: boolean) => {
    if (!activeQuestion) return;
    const currentCell = activeQuestion.cellNumber;

    if (isCorrect) {
      // Rule: "Jawaban benar ➔ tetap di posisi. Jangan sampai bergerak pindah kotak!"
      addLog(
        `Jawaban Tim BENAR di Kotak #${currentCell}! Sesuai aturan: Tim tetap di posisi aman (Kotak #${currentCell})! ✨`,
        'correct'
      );

      setTeam((prev) => ({
        ...prev,
        // Position stays unchanged at currentCell
        correctAnswersCount: prev.correctAnswersCount + 1,
        challengesCompleted:
          prev.challengesCompleted + (activeQuestion.isChallenge ? 1 : 0),
        score: prev.score + (activeQuestion.isChallenge ? 200 : 100),
      }));

      setActiveQuestion(null);

      if (currentCell === 60) {
        await sleep(300);
        setIsVictorious(true);
        setGamePhase('game_over');
        return;
      }

      setGamePhase('turn_ready');
    } else {
      // Rule: "Jawaban salah ➔ mundur 2 langkah!"
      setActiveQuestion(null);
      const retreatTarget = Math.max(0, currentCell - 2);

      addLog(
        `Jawaban Tim keliru di Kotak #${currentCell}! Sesuai aturan: Tim mundur 2 langkah ke Kotak #${retreatTarget === 0 ? 'START' : retreatTarget}! 🔙`,
        'wrong'
      );

      let current = currentCell;
      while (current > retreatTarget) {
        current -= 1;
        soundManager.playStep();
        setTeam((prev) => ({ ...prev, position: current }));
        await sleep(340);
      }

      // Check if retreatTarget is a snake head!
      const snake = SNAKES.find((s) => s.from === retreatTarget);
      if (snake) {
        await sleep(350);
        soundManager.playSnakeDown();
        addLog(
          `🐍 AWAS! Kotak #${retreatTarget} adalah sarang ular! Tim meluncur turun ke Kotak #${snake.to}!`,
          'snake'
        );

        setTeam((prev) => ({
          ...prev,
          position: snake.to,
          wrongAnswersCount: prev.wrongAnswersCount + 1,
          snakesBitten: prev.snakesBitten + 1,
        }));
      } else {
        setTeam((prev) => ({
          ...prev,
          wrongAnswersCount: prev.wrongAnswersCount + 1,
        }));
      }

      setGamePhase('turn_ready');
    }
  };

  const handleStartNewGame = (customTeam: Team) => {
    setTeam({ ...customTeam, position: 0 }); // Start at START
    setGamePhase('turn_ready');
    setDiceValue(1);
    setActiveQuestion(null);
    setIsVictorious(false);
    setShowSetup(false);
    setLogs([
      {
        id: Math.random().toString(),
        teamId: customTeam.id,
        teamName: customTeam.name,
        teamColor: customTeam.color,
        text: `Petualangan Baru Dimulai bersama ${customTeam.name}! Pion siap di START menuju Kotak 60! 🚀`,
        type: 'roll',
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  const toggleSound = () => {
    const muted = soundManager.toggleMute();
    setIsMuted(muted);
  };

  const progressPct = Math.round((team.position / 60) * 100);

  // Home Screen (Beranda) View
  if (currentView === 'home') {
    return (
      <>
        <HomePage
          team={team}
          onStartGame={() => {
            soundManager.playCorrect();
            setCurrentView('game');
          }}
          onOpenEncyclopedia={() => setShowEncyclopedia(true)}
          onOpenSetup={() => setShowSetup(true)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
        />

        {/* Global Modals accessible from Home */}
        {showSetup && (
          <SetupGameModal
            currentTeam={team}
            onStartGame={(updatedTeam) => {
              setTeam(updatedTeam);
              setShowSetup(false);
            }}
            onClose={() => setShowSetup(false)}
          />
        )}

        {showEncyclopedia && (
          <EcosystemEncyclopediaModal onClose={() => setShowEncyclopedia(false)} />
        )}
      </>
    );
  }

  return (
    <div
      className={`min-h-screen bg-gradient-to-b from-sky-300 via-teal-100 via-emerald-100 to-amber-100 text-slate-900 flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-amber-400 selection:text-slate-950 relative overflow-x-hidden ${
        isPidFitMode
          ? 'h-screen max-h-screen overflow-hidden justify-between pb-1'
          : 'pb-8'
      }`}
    >
      {/* Playful Floating Background Nature Motifs (Warna-warni ramah anak) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-12 left-4 w-28 h-10 bg-white/60 rounded-full blur-xs opacity-60 pointer-events-none" />
        <div className="absolute top-24 right-8 w-36 h-12 bg-white/60 rounded-full blur-xs opacity-50 pointer-events-none" />
        <span className="absolute top-16 left-2 text-2xl opacity-30 select-none pointer-events-none">☀️</span>
        <span className="absolute top-20 right-4 text-2xl opacity-30 select-none pointer-events-none">🦋</span>
        <span className="absolute bottom-16 left-6 text-2xl opacity-25 select-none pointer-events-none">🌿</span>
        <span className="absolute bottom-12 right-10 text-2xl opacity-25 select-none pointer-events-none">🐸</span>
      </div>

      {/* Top Sticky Command Navbar with Integrated Dice and Fullscreen PID Controls */}
      <nav
        className={`sticky top-0 z-40 bg-gradient-to-r from-sky-700 via-teal-700 to-emerald-700 text-white backdrop-blur-md border-b-3 border-amber-400 px-2 sm:px-4 shadow-xl ${
          isPidFitMode ? 'py-1 sm:py-1.5' : 'py-2'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 flex-wrap">
          {/* Left: School Emblem & Team Info */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* School Emblem Badge */}
            <button
              onClick={() => setCurrentView('home')}
              className="flex items-center gap-1.5 bg-black/35 hover:bg-black/55 border border-emerald-500/50 rounded-xl px-2 py-1 text-left transition cursor-pointer group"
              title="SDN Paluhombo 02 - Klik untuk kembali ke Beranda"
            >
              <SdnPaluhomboLogo size="sm" showText={false} className="w-6 h-6 sm:w-7 sm:h-7" />
              <div className="leading-tight hidden sm:block">
                <span className="text-[9px] font-black text-amber-300 block font-['Fredoka'] group-hover:text-amber-200">
                  SDN PALUHOMBO 02
                </span>
                <span className="text-[7.5px] text-emerald-300 block font-semibold">
                  IPAS KELAS 5 SD
                </span>
              </div>
            </button>

            {/* Team Avatar & Info */}
            <div className="flex items-center gap-2 border-l border-emerald-800/80 pl-2">
              <div
                className={`rounded-xl sm:rounded-2xl flex items-center justify-center font-black shadow-md border-2 border-white/80 ${
                  team.bgColor
                } ring-2 ring-amber-400/60 flex-shrink-0 ${
                  isPidFitMode
                    ? 'w-8 h-8 sm:w-10 sm:h-10 text-lg sm:text-xl'
                    : 'w-9 h-9 sm:w-11 sm:h-11 text-xl sm:text-2xl'
                }`}
              >
                {team.avatar}
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-['Fredoka'] font-black text-xs sm:text-sm text-[#fef08a] leading-tight">
                    {team.name}
                  </span>
                  <span className="text-[10px] bg-emerald-950 px-1.5 py-0.2 rounded-full text-emerald-200 border border-emerald-700 hidden xs:inline">
                    {team.mascotName}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-emerald-100">
                  <span>Posisi:</span>
                  <span className="font-mono font-bold text-amber-300 bg-black/30 px-1.5 py-0.2 rounded">
                    {team.position === 0 ? 'START ➔' : `Kotak ${team.position} / 60`}
                  </span>
                  <span className="text-emerald-400 font-mono text-[10px] font-semibold">({progressPct}%)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Center: Interactive Dice in Navbar (Zero obstruction of board!) */}
          <div className="flex items-center gap-2 bg-black/25 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-2xl border border-white/10 shadow-inner">
            <Dice
              value={diceValue}
              isRolling={isRolling}
              disabled={gamePhase !== 'turn_ready'}
              onRoll={handleRollDice}
              playerColor={team.color}
              playerName={team.name}
              size="compact"
              showLabel={true}
            />

            <div className="text-[10.5px] sm:text-xs text-amber-200/90 font-medium pl-1 border-l border-white/10 hidden lg:block">
              {gamePhase === 'turn_ready' ? (
                <span className="text-emerald-300">
                  {team.position === 0 ? 'Lempar dadu untuk melangkah ke Kotak 1!' : 'Siap lempar dadu!'}
                </span>
              ) : gamePhase === 'rolling' ? (
                <span className="text-amber-300 animate-pulse">Mengocok dadu...</span>
              ) : gamePhase === 'moving' ? (
                <span className="text-teal-300">Pion melangkah berurutan...</span>
              ) : (
                <span className="text-amber-300">Diskusikan & jawab kuis!</span>
              )}
            </div>
          </div>

          {/* Right: PID Screen Controls & Action Buttons */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Back to Home / Beranda Button */}
            <button
              onClick={() => setCurrentView('home')}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-black flex items-center gap-1.5 cursor-pointer transition-all shadow-md active:scale-95 border border-amber-300"
              title="Kembali ke Beranda (Cerita & Informasi Sekolah)"
            >
              <span className="text-sm">🏠</span>
              <span className="font-['Fredoka']">Beranda</span>
            </button>

            {/* Dedicated Fullscreen PID 75" Button */}
            <button
              onClick={toggleFullscreen}
              className={`px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-black flex items-center gap-1.5 cursor-pointer transition-all shadow-md active:scale-95 ${
                isFullscreen
                  ? 'bg-amber-400 text-slate-950 border-amber-300 ring-2 ring-amber-300/50'
                  : 'bg-emerald-700 hover:bg-emerald-600 text-white border-emerald-500'
              }`}
              title="Aktifkan Layar Penuh untuk Papan Interaktif Digital (75 Inch) [Hotkey: F]"
            >
              <span className="text-sm">{isFullscreen ? '⛷' : '⛶'}</span>
              <span className="hidden sm:inline font-['Fredoka']">
                {isFullscreen ? 'Keluar Fullscreen' : 'Layar Penuh PID (75")'}
              </span>
            </button>

            {/* Toggle Fit 1 Layar PID vs Mode Gulir */}
            <button
              onClick={() => setIsPidFitMode(!isPidFitMode)}
              className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                isPidFitMode
                  ? 'bg-teal-800 text-teal-200 border-teal-600'
                  : 'bg-emerald-900/80 text-emerald-200 border-emerald-700'
              }`}
              title={isPidFitMode ? 'Mode Pas 1 Layar Aktif (Tanpa Gulir)' : 'Beralih ke Mode Pas 1 Layar PID'}
            >
              <span>{isPidFitMode ? '📐' : '📜'}</span>
              <span className="hidden md:inline">
                {isPidFitMode ? 'Pas 1 Layar' : 'Mode Gulir'}
              </span>
            </button>

            <button
              onClick={() => setShowLogs(!showLogs)}
              className="p-1.5 sm:px-2 sm:py-1.5 rounded-xl bg-emerald-900/80 hover:bg-emerald-800 border border-emerald-700 text-xs font-bold text-emerald-200 flex items-center gap-1 cursor-pointer transition-colors"
              title="Lihat Catatan Langkah"
            >
              <span>📜</span>
              <span className="hidden lg:inline">Log</span>
            </button>

            <button
              onClick={() => setShowEncyclopedia(true)}
              className="px-2 sm:px-2.5 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 border border-emerald-600 text-xs font-bold text-emerald-100 flex items-center gap-1 cursor-pointer transition-colors shadow-xs"
              title="Buku Pintar IPAS & Bank Soal"
            >
              <span>📚</span>
              <span className="hidden xl:inline">Buku Pintar</span>
            </button>

            <button
              onClick={toggleSound}
              className="p-1.5 sm:p-2 rounded-xl bg-emerald-900/80 hover:bg-emerald-800 border border-emerald-700 text-xs font-bold text-emerald-200 cursor-pointer transition-colors shadow-xs"
              title={isMuted ? 'Nyalakan Suara' : 'Matikan Suara'}
            >
              {isMuted ? '🔇' : '🔊'}
            </button>

            <button
              onClick={() => setShowSetup(true)}
              className="px-2 sm:px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center gap-1 cursor-pointer transition-colors shadow-sm"
              title="Atur Tim & Maskot"
            >
              <span>⚙️</span>
              <span className="hidden xl:inline">Atur Tim</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Poster Canvas with 100% UNBLOCKED Full Visibility (Optimized for 75" PID) */}
      <main
        className={`flex-1 w-full mx-auto px-2 sm:px-4 flex flex-col items-center justify-between ${
          isPidFitMode
            ? 'max-w-6xl max-h-[calc(100vh-56px)] overflow-hidden py-0.5'
            : 'max-w-5xl py-2 sm:py-4'
        }`}
      >
        {/* Poster Header */}
        <PosterHeader isPidFitMode={isPidFitMode} />

        {/* Poster Board */}
        <div className={`w-full ${isPidFitMode ? 'my-0.5 flex-1 flex flex-col justify-center' : 'my-1.5'}`}>
          <Board
            team={team}
            onCellClick={(q) => setInspectedQuestion(q)}
            highlightedCell={team.position}
            isPidFitMode={isPidFitMode}
          />
        </div>

        {/* Poster Footer (Aturan Permainan, Keterangan, Jaga Keseimbangan) */}
        <PosterFooter isPidFitMode={isPidFitMode} />
      </main>

      {/* Log Feed Modal */}
      {showLogs && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-[#064e3b] rounded-3xl border-3 border-amber-400 p-4 max-w-md w-full shadow-2xl flex flex-col max-h-[80vh]">
            <div className="flex items-center justify-between pb-2 border-b border-emerald-800 text-amber-300 font-['Fredoka'] font-black">
              <span className="flex items-center gap-2 text-base">
                <span>📜</span> Catatan Perjalanan Tim
              </span>
              <button
                onClick={() => setShowLogs(false)}
                className="w-7 h-7 rounded-full bg-black/30 hover:bg-black/50 text-white text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 py-3 pr-1 text-xs text-slate-200">
              {logs.map((item) => (
                <div
                  key={item.id}
                  className="p-2 rounded-xl bg-black/25 border border-white/10 flex items-start gap-2"
                >
                  <span className="text-base">
                    {item.type === 'roll' && '🎲'}
                    {item.type === 'correct' && '✅'}
                    {item.type === 'wrong' && '❌'}
                    {item.type === 'ladder' && '🪜'}
                    {item.type === 'snake' && '🐍'}
                    {item.type === 'challenge' && '⭐'}
                    {item.type === 'win' && '🏆'}
                  </span>
                  <div className="flex-1">
                    <p className="leading-snug text-slate-100">{item.text}</p>
                    <span className="text-[9px] text-emerald-400 font-mono">{item.timestamp}</span>
                  </div>
                </div>
              ))}
              <div ref={logsEndRef} />
            </div>

            <div className="pt-2 border-t border-emerald-800 flex justify-end">
              <button
                onClick={() => setShowLogs(false)}
                className="px-4 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Active Question Modal when landing on a tile */}
      {activeQuestion && (
        <QuizModal
          question={activeQuestion}
          team={team}
          onAnswerResolved={handleAnswerResolved}
        />
      )}

      {/* Inspected Question Modal when clicking any tile on the board */}
      {inspectedQuestion && (
        <QuizModal
          question={inspectedQuestion}
          team={team}
          isInspectOnly={true}
          onCloseInspect={() => setInspectedQuestion(null)}
          onAnswerResolved={() => {}}
        />
      )}

      {/* Victory Celebration Modal */}
      {isVictorious && (
        <VictoryModal
          team={team}
          onRestart={() => setShowSetup(true)}
        />
      )}

      {/* Encyclopedia / Buku Pintar IPAS */}
      {showEncyclopedia && (
        <EcosystemEncyclopediaModal onClose={() => setShowEncyclopedia(false)} />
      )}

      {/* Setup / Team Customization Modal */}
      {showSetup && (
        <SetupGameModal
          currentTeam={team}
          onStartGame={handleStartNewGame}
          onClose={() => setShowSetup(false)}
        />
      )}
    </div>
  );
}
