import React, { useState } from 'react';
import { soundManager } from '../utils/audio';

interface DiceProps {
  value: number;
  isRolling: boolean;
  disabled: boolean;
  onRoll: () => void;
  playerColor?: string;
  playerName?: string;
  size?: 'compact' | 'normal';
  showLabel?: boolean;
}

export const Dice: React.FC<DiceProps> = ({
  value,
  isRolling,
  disabled,
  onRoll,
  playerColor = '#f59e0b',
  playerName = 'Tim',
  size = 'compact',
  showLabel = true,
}) => {
  const [displayValue, setDisplayValue] = useState(value);

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRolling) {
      soundManager.playDiceRoll();
      interval = setInterval(() => {
        setDisplayValue(Math.floor(Math.random() * 6) + 1);
      }, 70);
    } else {
      setDisplayValue(value);
    }
    return () => clearInterval(interval);
  }, [isRolling, value]);

  const renderDots = (num: number) => {
    const dots: { [key: number]: number[][] } = {
      1: [[50, 50]],
      2: [[25, 25], [75, 75]],
      3: [[25, 25], [50, 50], [75, 75]],
      4: [[25, 25], [75, 25], [25, 75], [75, 75]],
      5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]],
      6: [[25, 22], [75, 22], [25, 50], [75, 50], [25, 78], [75, 78]],
    };

    const currentDots = dots[num] || dots[1];

    return (
      <svg viewBox="0 0 100 100" className="w-full h-full pointer-events-none p-1">
        {currentDots.map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={num === 1 ? '13' : '9.5'}
            fill={num === 1 ? '#ef4444' : '#1e293b'}
          />
        ))}
      </svg>
    );
  };

  const isCompact = size === 'compact';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <button
        onClick={onRoll}
        disabled={disabled || isRolling}
        aria-label={`Lempar dadu untuk ${playerName}`}
        className={`relative group touch-manipulation transition-all duration-200 outline-none flex items-center gap-2 p-1 rounded-2xl ${
          disabled || isRolling
            ? 'opacity-85 cursor-not-allowed scale-95'
            : 'hover:scale-105 active:scale-95 cursor-pointer'
        }`}
      >
        {/* Glow halo */}
        <div
          className={`absolute -inset-1 rounded-2xl blur-sm opacity-50 transition-opacity ${
            !disabled && !isRolling ? 'group-hover:opacity-90 animate-pulse' : 'opacity-0'
          }`}
          style={{ backgroundColor: playerColor }}
        />

        {/* 3D Dice Cube */}
        <div
          className={`relative bg-white rounded-xl sm:rounded-2xl border-3 sm:border-4 shadow-lg flex items-center justify-center transition-transform ${
            isCompact ? 'w-11 h-11 sm:w-13 sm:h-13' : 'w-18 h-18 sm:w-22 sm:h-22'
          } ${isRolling ? 'animate-bounce rotate-12 scale-110' : ''}`}
          style={{
            borderColor: playerColor,
            boxShadow: `0 8px 16px -4px ${playerColor}60, inset 0 2px 4px rgba(255,255,255,0.9), inset 0 -3px 5px rgba(0,0,0,0.2)`,
          }}
        >
          {renderDots(displayValue)}

          {/* Active Ping */}
          {!disabled && !isRolling && (
            <div className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-emerald-400 animate-ping pointer-events-none" />
          )}
        </div>

        {/* Action Button Label */}
        {showLabel && (
          <div
            className={`flex flex-col items-start px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-xl border text-left transition-colors ${
              disabled || isRolling
                ? 'bg-emerald-950/40 border-emerald-800/40 text-emerald-300/60'
                : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 border-amber-300 text-slate-950 font-black shadow-md'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-['Fredoka'] font-black tracking-wide uppercase leading-tight">
                {isRolling ? 'Mengocok...' : disabled ? 'Pion Bergerak' : 'Lempar Dadu!'}
              </span>
              <span className="text-[10px] font-mono leading-none opacity-90 bg-black/10 px-1 py-0.2 rounded">
                Dadu: <strong>{displayValue}</strong>
              </span>
            </div>

            {/* Keterangan Label Pengembang tepat di bawah tulisan Lempar Dadu */}
            <div className="mt-0.5 pt-0.5 border-t border-black/15 text-slate-950 leading-tight">
              <span className="text-[9px] sm:text-[9.5px] font-black block tracking-tight">
                Pengembang - Addin Maskur Purnomo, S.Pd
              </span>
              <span className="text-[8px] sm:text-[8.5px] font-bold text-slate-800 block leading-none">
                Guru SDN Paluhombo 02
              </span>
            </div>
          </div>
        )}
      </button>
    </div>
  );
};
