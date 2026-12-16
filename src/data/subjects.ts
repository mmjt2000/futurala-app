import type { Subject } from './types';

export const SUBJECTS: Subject[] = [
  {
    id: 'lengua-espanola',
    name: 'Lengua Española',
    shortName: 'Lengua',
    icon: '📖',
    color: 'emerald',
    description: 'Comprensión lectora, gramática, ortografía y literatura dominicana.',
  },
  {
    id: 'matematicas',
    name: 'Matemáticas',
    shortName: 'Mate',
    icon: '🔢',
    color: 'blue',
    description: 'Números, álgebra, geometría, proporcionalidad, estadística y probabilidad.',
  },
  {
    id: 'ciencias-naturaleza',
    name: 'Ciencias de la Naturaleza',
    shortName: 'Ciencias',
    icon: '🔬',
    color: 'amber',
    description: 'Biología, Física y Química integradas (célula, materia, energía, ecosistemas).',
  },
  {
    id: 'ciencias-sociales',
    name: 'Ciencias Sociales',
    shortName: 'Sociales',
    icon: '🌎',
    color: 'violet',
    description: 'Historia dominicana y universal, geografía y formación cívica.',
  },
];