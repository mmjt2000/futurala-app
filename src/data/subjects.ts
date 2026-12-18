import type { SubjectId } from './types';

export const SUBJECTS = [
  {
    id: 'lengua-espanola' as SubjectId,
    name: 'Lengua Española',
    shortName: 'Lengua',
    icon: '📖',
    color: '#3b82f6', // bleu
    description: 'Comprensión, gramática, ortografía y literatura.',
  },
  {
    id: 'matematicas' as SubjectId,
    name: 'Matemáticas',
    shortName: 'Mate',
    icon: '🔢',
    color: '#10b981', // vert
    description: 'Números, geometría, álgebra, estadística y trigonometría.',
  },
  {
    id: 'ciencias-naturaleza' as SubjectId,
    name: 'Ciencias de la Naturaleza',
    shortName: 'Naturaleza',
    icon: '🔬',
    color: '#8b5cf6', // violet
    description: 'Biología, química, física y cuerpo humano.',
  },
  {
    id: 'ciencias-sociales' as SubjectId,
    name: 'Ciencias Sociales',
    shortName: 'Sociales',
    icon: '🌍',
    color: '#f59e0b', // orange/amber
    description: 'Historia, geografía, economía y democracia.',
  },
];