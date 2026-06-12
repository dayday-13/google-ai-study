export enum MissionType {
  QUIZ = 'quiz',
  DRAG_DROP = 'drag-drop',
  CODE_FILL = 'code-fill',
  MINI_PROJECT = 'mini-project'
}

export interface Option {
  id: string;
  text: string;
}

export interface Mission {
  id: string;
  levelId: number;
  type: MissionType;
  title: string;
  description: string;
  instructions: string;
  codeTemplate?: string;
  expectedOutput?: string;
  options?: Option[]; // For quizzes or drag-drop
  correctAnswer?: string; // For quiz, code-fill, drag-drop
  dragBlocks?: string[]; // For drag-and-drop code building
  correctOrder?: string[]; // For drag-and-drop alignment
  hint: string;
  rewardCoins: number;
}

export interface Level {
  id: number;
  title: string;
  theme: string;
  description: string;
  badge: string; // lucide icon name
  missions: Mission[];
  projectTitle: string;
  projectDescription: string;
}

export interface CharacterSkin {
  id: string;
  name: string;
  cost: number;
  unlocked: boolean;
  colorClass: string; // Tailwind bg color
  emoji: string;
}

export interface Character {
  id: string;
  name: string;
  levelRequired: number;
  description: string;
  powerName: string;
  powerDescription: string;
  powerBonusRatio: number; // e.g. 1.2 = 20% more coins
  powerHintDiscount: number; // e.g. 5 = hints cost 5 less coins
  emoji: string;
  baseColor: string;
  skins: CharacterSkin[];
  activeSkinId: string; // defaults to 'default'
}

export interface LeaderboardUser {
  id: string;
  name: string;
  avatar: string;
  avatarColor: string;
  level: number;
  score: number;
  isCurrentUser?: boolean;
}

export interface UserProgress {
  currentLevelId: number;
  completedMissions: string[]; // List of completed mission IDs
  completedProjects: number[]; // List of level IDs where project is completed
  coins: number;
  activeCharacterId: string;
  streak: number;
  lastPlayedDate: string; // ISO String
  unlockedCharacters: string[]; // List of characters unlocked
  boughtSkins: string[]; // format "characterId-skinId"
}
