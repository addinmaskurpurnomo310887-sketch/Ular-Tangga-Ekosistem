export type EcosystemType = 'sawah' | 'hutan' | 'kolam' | 'laut' | 'umum';

export interface QuestionOption {
  id: string;
  text: string;
}

export interface CellQuestion {
  cellNumber: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  isChallenge: boolean;
  ecosystem: EcosystemType;
  hint: string;
  animalIcon?: string;
}

export interface Team {
  id: string;
  name: string;
  mascotName: string;
  avatar: string; // emoji or icon id
  color: string;
  bgColor: string;
  borderColor: string;
  position: number; // 1 to 60
  members: string; // names of students/class
  rollCount: number;
  correctAnswersCount: number;
  wrongAnswersCount: number;
  laddersClimbed: number;
  snakesBitten: number;
  challengesCompleted: number;
  score: number;
}

export type Player = Team;

export type GamePhase =
  | 'turn_ready'     // waiting for team to roll
  | 'rolling'        // rolling animation
  | 'moving'         // walking step by step
  | 'question'       // answering question on cell
  | 'resolving'      // applying ladder/snake/penalty
  | 'game_over';     // finished

export interface GameLogEntry {
  id: string;
  teamId: string;
  teamName: string;
  teamColor: string;
  text: string;
  type: 'roll' | 'correct' | 'wrong' | 'ladder' | 'snake' | 'challenge' | 'win';
  timestamp: string;
}
