export const CATEGORIAS_TREINO = [
  'Costas',
  'Pernas',
  'Peito',
  'Braços',
  'Ombros',
  'Abdômen',
  'Cardio',
  'Full body',
] as const;

export type CategoriaTreino = typeof CATEGORIAS_TREINO[number];
