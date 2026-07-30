export const difficultyLevels = ['easy', 'moderate', 'hard', 'extreme'] as const;

export type DifficultyLevel = (typeof difficultyLevels)[number];

export interface Trail {
  id: string;
  name: string;
  miles: number;
  difficulty: 'easy' | 'moderate' | 'hard' | 'extreme';
}

export type TrailCreate = Omit<Trail, 'id'>;

export type TrailModel = Trail & {
  favorite: boolean;
};
