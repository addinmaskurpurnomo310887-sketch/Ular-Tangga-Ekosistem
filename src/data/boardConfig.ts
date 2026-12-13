export interface Ladder {
  from: number;
  to: number;
  name: string;
}

export interface Snake {
  from: number;
  to: number;
  name: string;
  color: string;
  headRotation?: number;
}

export const LADDERS: Ladder[] = [
  { from: 2, to: 19, name: "Tangga Fotosintesis (Produsen ke Kolam)" },
  { from: 14, to: 27, name: "Tangga Rusa Hutan (Herbivora)" },
  { from: 20, to: 41, name: "Tangga Kesuburan Sawah (ke Pengurai)" },
  { from: 35, to: 56, name: "Tangga Rantai Hutan Rimba" },
  { from: 44, to: 58, name: "Tangga Simbiosis Ekosistem" },
];

export const SNAKES: Snake[] = [
  { from: 17, to: 4, name: "Ular Ungu Samudera", color: "#9333ea" },
  { from: 31, to: 10, name: "Ular Cokelat Pestisida", color: "#b45309" },
  { from: 40, to: 21, name: "Ular Merah Rimba", color: "#dc2626" },
  { from: 51, to: 34, name: "Ular Hijau Kanopi", color: "#059669" },
  { from: 57, to: 43, name: "Ular Oranye Deforestasi", color: "#ea580c" },
];

export const CHALLENGE_CELLS = [3, 19, 25, 32, 38, 40, 42, 50, 57, 60];

// Exact poster cell colors
export const CELL_COLOR_MAP: { [key: number]: { bg: string; border: string; badgeBorder: string } } = {
  1: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },
  2: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  3: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },
  4: { bg: '#bbf7d0', border: '#4ade80', badgeBorder: '#16a34a' },
  5: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },
  6: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  7: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },
  8: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  9: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  10: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },

  11: { bg: '#e9d5ff', border: '#c084fc', badgeBorder: '#9333ea' },
  12: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },
  13: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  14: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },
  15: { bg: '#bbf7d0', border: '#4ade80', badgeBorder: '#16a34a' },
  16: { bg: '#bbf7d0', border: '#4ade80', badgeBorder: '#16a34a' },
  17: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  18: { bg: '#e9d5ff', border: '#c084fc', badgeBorder: '#9333ea' },
  19: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },
  20: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },

  21: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  22: { bg: '#bbf7d0', border: '#4ade80', badgeBorder: '#16a34a' },
  23: { bg: '#e9d5ff', border: '#c084fc', badgeBorder: '#9333ea' },
  24: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },
  25: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },
  26: { bg: '#e9d5ff', border: '#c084fc', badgeBorder: '#9333ea' },
  27: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  28: { bg: '#e9d5ff', border: '#c084fc', badgeBorder: '#9333ea' },
  29: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  30: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },

  31: { bg: '#e9d5ff', border: '#c084fc', badgeBorder: '#9333ea' },
  32: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },
  33: { bg: '#bbf7d0', border: '#4ade80', badgeBorder: '#16a34a' },
  34: { bg: '#bbf7d0', border: '#4ade80', badgeBorder: '#16a34a' },
  35: { bg: '#bbf7d0', border: '#4ade80', badgeBorder: '#16a34a' },
  36: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  37: { bg: '#bbf7d0', border: '#4ade80', badgeBorder: '#16a34a' },
  38: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },
  39: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  40: { bg: '#fecdd3', border: '#fb7185', badgeBorder: '#e11d48' },

  41: { bg: '#fecdd3', border: '#fb7185', badgeBorder: '#e11d48' },
  42: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },
  43: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  44: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  45: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },
  46: { bg: '#fecdd3', border: '#fb7185', badgeBorder: '#e11d48' },
  47: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  48: { bg: '#fecdd3', border: '#fb7185', badgeBorder: '#e11d48' },
  49: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  50: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },

  51: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  52: { bg: '#fecdd3', border: '#fb7185', badgeBorder: '#e11d48' },
  53: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },
  54: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  55: { bg: '#e9d5ff', border: '#c084fc', badgeBorder: '#9333ea' },
  56: { bg: '#bbf7d0', border: '#4ade80', badgeBorder: '#16a34a' },
  57: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },
  58: { bg: '#e9d5ff', border: '#c084fc', badgeBorder: '#9333ea' },
  59: { bg: '#bae6fd', border: '#38bdf8', badgeBorder: '#0284c7' },
  60: { bg: '#fef08a', border: '#eab308', badgeBorder: '#ca8a04' },
};

// Map cell 1-60 to grid coordinates (col: 0..9, row: 0..5)
export function getCellCoordinates(cellNum: number): { col: number; row: number } {
  if (cellNum < 1) cellNum = 1;
  if (cellNum > 60) cellNum = 60;
  
  const rowFromBottom = Math.floor((cellNum - 1) / 10);
  const row = 5 - rowFromBottom;
  const posInRow = (cellNum - 1) % 10;
  // Alternate row direction for winding snake path:
  // Row 0 (bottom): left-to-right (col 0 -> 9)
  // Row 1: right-to-left (col 9 -> 0)
  // Row 2: left-to-right (col 0 -> 9)
  // Row 3: right-to-left (col 9 -> 0)
  // Row 4: left-to-right (col 0 -> 9)
  // Row 5 (top): right-to-left (col 9 -> 0, finishing at col 0 = cell 60)
  const col = rowFromBottom % 2 === 0 ? posInRow : 9 - posInRow;
  return { col, row };
}

// Map grid coordinates (col: 0..9, row: 0..5) to percentage center (x: %, y: %)
export function getCellCenterPercent(cellNum: number): { x: number; y: number } {
  if (cellNum <= 0) {
    // START spot (outside board near wooden arrow and frog)
    return { x: 3, y: 92 };
  }
  const { col, row } = getCellCoordinates(cellNum);
  const x = (col + 0.5) * 10; // 0..100%
  const y = (row + 0.5) * (100 / 6); // 0..100%
  return { x, y };
}

export const AVATAR_OPTIONS = [
  { id: 'kancil', name: 'Si Kancil', emoji: '🦌', role: 'Herbivora Cerdik', color: '#16a34a', bgColor: 'bg-emerald-500', borderColor: 'border-emerald-600' },
  { id: 'elang', name: 'Si Elang', emoji: '🦅', role: 'Karnivora Perkasa', color: '#ea580c', bgColor: 'bg-amber-500', borderColor: 'border-amber-600' },
  { id: 'katak', name: 'Si Katak', emoji: '🐸', role: 'Insektivora Lincah', color: '#059669', bgColor: 'bg-teal-500', borderColor: 'border-teal-600' },
  { id: 'jamur', name: 'Si Jamur', emoji: '🍄', role: 'Pengurai Hebat', color: '#dc2626', bgColor: 'bg-rose-500', borderColor: 'border-rose-600' },
  { id: 'lumba', name: 'Si Lumba', emoji: '🐬', role: 'Konsumen Laut', color: '#0284c7', bgColor: 'bg-sky-500', borderColor: 'border-sky-600' },
  { id: 'lebah', name: 'Si Lebah', emoji: '🐝', role: 'Penyerbuk Bunga', color: '#ca8a04', bgColor: 'bg-yellow-500', borderColor: 'border-yellow-600' },
];
