import React from 'react';
import { Team, CellQuestion } from '../types/game';
import { QUESTIONS_DATA } from '../data/questionsData';
import {
  LADDERS,
  SNAKES,
  CHALLENGE_CELLS,
  CELL_COLOR_MAP,
  getCellCenterPercent,
} from '../data/boardConfig';

interface BoardProps {
  team: Team;
  onCellClick?: (question: CellQuestion) => void;
  highlightedCell?: number | null;
  targetMoveCell?: number | null;
  isPidFitMode?: boolean;
}

export const Board: React.FC<BoardProps> = ({
  team,
  onCellClick,
  highlightedCell,
  targetMoveCell,
  isPidFitMode = false,
}) => {
  // Render bamboo wooden ladders matching the poster
  const renderLaddersSVG = () => {
    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-15" viewBox="0 0 1000 600">
        <defs>
          <linearGradient id="ladderBamboo" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ca8a04" />
            <stop offset="40%" stopColor="#facc15" />
            <stop offset="70%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#a16207" />
          </linearGradient>
          <filter id="ladderDropShadow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="2" dy="4" stdDeviation="3" floodOpacity="0.45" />
          </filter>
        </defs>

        {LADDERS.map((ladder) => {
          const start = getCellCenterPercent(ladder.from);
          const end = getCellCenterPercent(ladder.to);

          const x1 = start.x * 10;
          const y1 = start.y * 6;
          const x2 = end.x * 10;
          const y2 = end.y * 6;

          const dx = x2 - x1;
          const dy = y2 - y1;
          const length = Math.sqrt(dx * dx + dy * dy);
          const normX = dx / length;
          const normY = dy / length;

          const railOffset = 11;
          const perpX = -normY * railOffset;
          const perpY = normX * railOffset;

          const leftRail1 = { x: x1 - perpX, y: y1 - perpY };
          const leftRail2 = { x: x2 - perpX, y: y2 - perpY };
          const rightRail1 = { x: x1 + perpX, y: y1 + perpY };
          const rightRail2 = { x: x2 + perpX, y: y2 + perpY };

          const numRungs = Math.max(4, Math.floor(length / 26));
          const rungs = [];
          for (let i = 1; i < numRungs; i++) {
            const t = i / numRungs;
            const rx1 = leftRail1.x + t * (leftRail2.x - leftRail1.x);
            const ry1 = leftRail1.y + t * (leftRail2.y - leftRail1.y);
            const rx2 = rightRail1.x + t * (rightRail2.x - rightRail1.x);
            const ry2 = rightRail1.y + t * (rightRail2.y - rightRail1.y);
            rungs.push({ rx1, ry1, rx2, ry2 });
          }

          return (
            <g key={`ladder-${ladder.from}-${ladder.to}`} filter="url(#ladderDropShadow)">
              {/* Left Rail */}
              <line
                x1={leftRail1.x}
                y1={leftRail1.y}
                x2={leftRail2.x}
                y2={leftRail2.y}
                stroke="url(#ladderBamboo)"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              {/* Right Rail */}
              <line
                x1={rightRail1.x}
                y1={rightRail1.y}
                x2={rightRail2.x}
                y2={rightRail2.y}
                stroke="url(#ladderBamboo)"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              {/* Bamboo Rungs */}
              {rungs.map((rung, idx) => (
                <line
                  key={idx}
                  x1={rung.rx1}
                  y1={rung.ry1}
                  x2={rung.rx2}
                  y2={rung.ry2}
                  stroke="#78350f"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              ))}
              {/* Small bamboo knot marks */}
              {rungs.map((rung, idx) => (
                <circle key={`knot-${idx}`} cx={rung.rx1} cy={rung.ry1} r="2.5" fill="#78350f" />
              ))}
            </g>
          );
        })}
      </svg>
    );
  };

  // Render Illustrated Snakes matching the poster
  const renderSnakesSVG = () => {
    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-15" viewBox="0 0 1000 600">
        <defs>
          <filter id="snakeShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="3" dy="5" stdDeviation="4" floodOpacity="0.45" />
          </filter>
        </defs>

        {SNAKES.map((snake, sIndex) => {
          const headPoint = getCellCenterPercent(snake.from);
          const tailPoint = getCellCenterPercent(snake.to);

          const hx = headPoint.x * 10;
          const hy = headPoint.y * 6;
          const tx = tailPoint.x * 10;
          const ty = tailPoint.y * 6;

          const midX = (hx + tx) / 2;
          const midY = (hy + ty) / 2;
          const waveOffset = (sIndex % 2 === 0 ? 1 : -1) * 48;

          const cpx1 = hx + (midX - hx) * 0.5 + waveOffset;
          const cpy1 = hy + (midY - hy) * 0.5;
          const cpx2 = midX + (tx - midX) * 0.5 - waveOffset;
          const cpy2 = midY + (ty - midY) * 0.5;

          const pathD = `M ${hx} ${hy} C ${cpx1} ${cpy1}, ${cpx2} ${cpy2}, ${tx} ${ty}`;

          const snakeThemes = [
            { main: '#7e22ce', belly: '#f3e8ff', spots: '#fbbf24' }, // Purple serpent (17 to 4)
            { main: '#b45309', belly: '#fef3c7', spots: '#f59e0b' }, // Brown viper (31 to 10)
            { main: '#dc2626', belly: '#fee2e2', spots: '#fef08a' }, // Red serpent (40 to 21)
            { main: '#059669', belly: '#dcfce7', spots: '#fef08a' }, // Emerald python (51 to 34)
            { main: '#ea580c', belly: '#ffedd5', spots: '#fde047' }, // Orange snake (57 to 43)
          ];
          const theme = snakeThemes[sIndex % snakeThemes.length];

          return (
            <g key={`snake-${snake.from}-${snake.to}`} filter="url(#snakeShadow)">
              {/* Outer Body Outline */}
              <path
                d={pathD}
                fill="none"
                stroke="#1e293b"
                strokeWidth="16"
                strokeLinecap="round"
              />
              {/* Main Body Color */}
              <path
                d={pathD}
                fill="none"
                stroke={theme.main}
                strokeWidth="12"
                strokeLinecap="round"
              />
              {/* Spots/Scales */}
              <path
                d={pathD}
                fill="none"
                stroke={theme.spots}
                strokeWidth="5"
                strokeDasharray="4 14"
                strokeLinecap="round"
              />

              {/* Snake Head at snake.from */}
              <g transform={`translate(${hx}, ${hy})`}>
                <ellipse rx="13" ry="10" fill={theme.main} stroke="#1e293b" strokeWidth="2.5" />
                {/* Eyes */}
                <circle cx="-4" cy="-3" r="3" fill="#ffffff" />
                <circle cx="-4" cy="-3" r="1.5" fill="#000000" />
                <circle cx="4" cy="-3" r="3" fill="#ffffff" />
                <circle cx="4" cy="-3" r="1.5" fill="#000000" />
                {/* Red forked tongue */}
                <path
                  d="M 0 10 L 0 18 M 0 18 L -3 21 M 0 18 L 3 21"
                  stroke="#ef4444"
                  strokeWidth="2.2"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>

              {/* Tapered Snake Tail */}
              <circle cx={tx} cy={ty} r="4.5" fill={theme.main} stroke="#1e293b" strokeWidth="1.5" />
            </g>
          );
        })}
      </svg>
    );
  };

  // Render the 60 boxes exactly matching the poster grid in winding order
  const renderGridCells = () => {
    const gridCells = [];

    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 10; c++) {
        const rowFromBottom = 5 - r;
        const posInRow = rowFromBottom % 2 === 0 ? c : 9 - c;
        const cellNum = rowFromBottom * 10 + posInRow + 1;

        const q = QUESTIONS_DATA.find((item) => item.cellNumber === cellNum);
        const isChallenge = CHALLENGE_CELLS.includes(cellNum);
        const colorDef = CELL_COLOR_MAP[cellNum] || { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' };

        const isHighlighted = highlightedCell === cellNum || targetMoveCell === cellNum;
        const isCurrentPawnTile = team.position === cellNum;

        gridCells.push(
          <div
            key={`cell-${cellNum}`}
            onClick={() => q && onCellClick?.(q)}
            title={`Kotak ${cellNum}: ${q?.question}`}
            style={{
              backgroundColor: colorDef.bg,
              borderColor: isCurrentPawnTile ? '#f59e0b' : colorDef.border,
            }}
            className={`relative flex flex-col justify-between p-1 sm:p-1.5 border-2 rounded-xl transition-all duration-200 cursor-pointer select-none overflow-hidden shadow-xs hover:shadow-md ${
              isCurrentPawnTile
                ? 'ring-4 ring-amber-400 ring-offset-2 z-20 scale-[1.03] shadow-lg'
                : isHighlighted
                ? 'ring-2 ring-emerald-500 z-10 scale-[1.01]'
                : 'hover:scale-[1.01]'
            }`}
          >
            {/* Top row: Number Badge + Star Tantangan */}
            <div className="flex items-center justify-between w-full pointer-events-none">
              {/* Bold Number Badge (1 to 60) */}
              <span className="font-['Fredoka'] font-black text-xs sm:text-sm text-slate-900 bg-white/95 border border-slate-700/60 px-1.5 py-0.2 rounded-lg shadow-2xs leading-none">
                {cellNum}
              </span>

              {/* Star for Challenge Cells */}
              {isChallenge && (
                <span
                  className="text-amber-500 text-xs sm:text-base leading-none animate-pulse filter drop-shadow-xs"
                  title="Kotak Tantangan!"
                >
                  ⭐
                </span>
              )}
            </div>

            {/* Middle: Indonesian Question matching the poster */}
            <div className="my-auto py-0.5 px-0.5 text-center flex-1 flex flex-col items-center justify-center pointer-events-none">
              <p className="text-[8.5px] sm:text-[10px] md:text-[10.5px] leading-[1.18] font-bold text-slate-900 line-clamp-3">
                {q?.question.replace('⭐ TANTANGAN: ', '').replace('⭐ TANTANGAN PUNCAK FINISH: ', '')}
              </p>
            </div>

            {/* Bottom Row: Animal / Nature Illustration */}
            <div className="flex items-center justify-between w-full pointer-events-none min-h-[16px] sm:min-h-[20px]">
              <span className="text-sm sm:text-base md:text-lg leading-none filter drop-shadow-2xs">
                {q?.animalIcon || '🌿'}
              </span>

              {/* Tile Footnote indicator if cell has ladder or snake */}
              <div className="text-[9px] font-bold flex items-center gap-0.5">
                {LADDERS.some((l) => l.from === cellNum) && (
                  <span className="text-emerald-700 font-extrabold" title="Naik Tangga">🪜</span>
                )}
                {SNAKES.some((s) => s.from === cellNum) && (
                  <span className="text-rose-600 font-extrabold" title="Turun Ular">🐍</span>
                )}
              </div>
            </div>
          </div>
        );
      }
    }
    return gridCells;
  };

  // Center coordinate of current team position for the gliding pawn overlay
  const pawnPos = getCellCenterPercent(team.position);

  return (
    <div className="w-full relative select-none">
      {/* Outer Wooden Adventure Frame matching poster */}
      <div
        className={`relative rounded-3xl bg-gradient-to-b from-[#15803d] via-[#166534] to-[#14532d] shadow-2xl border-4 sm:border-6 border-[#a16207] ${
          isPidFitMode ? 'p-1.5 sm:p-2.5 max-h-[62vh] flex flex-col justify-center' : 'p-2 sm:p-4'
        }`}
      >
        {/* Golden inner bezel */}
        <div
          className={`relative rounded-2xl bg-gradient-to-b from-[#fef08a] via-[#facc15] to-[#ca8a04] shadow-inner ${
            isPidFitMode ? 'p-1 sm:p-1.5' : 'p-1.5 sm:p-2'
          }`}
        >
          {/* Board Playing Ground Container */}
          <div
            className={`relative aspect-[10/6] w-full rounded-xl overflow-hidden bg-[#ecfdf5] border-2 sm:border-3 border-[#854d0e] shadow-inner ${
              isPidFitMode ? 'max-h-[58vh]' : ''
            }`}
          >
            {/* 10x6 Grid of 60 tiles */}
            <div className="grid grid-cols-10 grid-rows-6 w-full h-full gap-1 p-1 sm:p-1.5">
              {renderGridCells()}
            </div>

            {/* SVG Overlays: Bamboo Ladders & Illustrated Snakes */}
            {renderLaddersSVG()}
            {renderSnakesSVG()}

            {/* START Signpost on bottom-left beside Box 1 */}
            <div className="absolute left-1 bottom-1 z-20 pointer-events-none flex items-center gap-1">
              <div className="bg-[#b45309] border-2 border-[#78350f] text-[#fef08a] font-['Fredoka'] font-black text-[9px] sm:text-xs px-2 py-0.5 rounded-lg shadow-md tracking-wider flex items-center gap-1">
                <span>START</span>
                <span>➔</span>
              </div>
              <span className="text-base sm:text-lg">🐸</span>
            </div>

            {/* FINISH Trophy Badge on top-left beside Box 60 */}
            <div className="absolute left-1 top-1 z-20 pointer-events-none flex items-center gap-1">
              <div className="bg-gradient-to-r from-amber-400 to-yellow-300 border-2 border-amber-700 text-slate-900 font-['Fredoka'] font-black text-[9px] sm:text-xs px-2 py-0.5 rounded-lg shadow-md tracking-wider flex items-center gap-1">
                <span>🏆</span>
                <span>FINISH!</span>
              </div>
            </div>

            {/* GLIDING TEAM PAWN OVERLAY (Hops sequentially from box 1 to 60!) */}
            <div
              className="absolute z-30 pointer-events-none transition-all duration-350 ease-out -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${pawnPos.x}%`,
                top: `${pawnPos.y}%`,
              }}
            >
              <div className="relative flex flex-col items-center">
                {/* 3D Animated Pawn Token */}
                <div
                  className={`w-8 h-8 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center text-lg sm:text-2xl font-black shadow-2xl border-2 sm:border-3 border-white ring-4 ring-amber-400 ${team.bgColor} text-white animate-bounce`}
                  style={{
                    boxShadow: '0 8px 18px rgba(0,0,0,0.55), 0 2px 4px rgba(255,255,255,0.7)',
                  }}
                >
                  <span>{team.avatar}</span>
                </div>
                {/* Soft ground shadow underneath pawn */}
                <div className="w-5 sm:w-7 h-1.5 rounded-full bg-black/45 blur-[2px] mt-0.5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
