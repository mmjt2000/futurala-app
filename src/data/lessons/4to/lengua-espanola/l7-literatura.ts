import type { Lesson } from '../../../types';

export const lenL7: Lesson = {
  id: 'len-l7',
  subjectId: 'lengua-espanola',
  grade: '4to',
  order: 7,
  title: 'Literatura dominicana y universal',
  objective: 'Conocer autores representativos de la literatura dominicana y universal, y los principales géneros literarios.',
  explanation: [
    'La literatura se divide en tres grandes géneros: narrativo, lírico y dramático.',
    'Género narrativo: cuenta historias (cuento, novela, fábula, leyenda).',
    'Género lírico: expresa sentimientos y emociones (poesía).',
    'Género dramático: se representa en escena (teatro).',
    'En la literatura dominicana destacan: Juan Bosch (cuentista), Salomé Ureña (poetisa), Pedro Mir (poeta nacional) y Juan Pablo Duarte (escritor).',
    'En la literatura universal destacan: Miguel de Cervantes (Don Quijote), William Shakespeare (Romeo y Julieta), Gabriel García Márquez (Cien años de soledad) y Edgar Allan Poe (cuentos de terror).',
    'La fábula es un relato breve con animales como personajes y una moraleja final.',
  ],
  keyConcepts: [
    { term: 'Género narrativo', definition: 'Género que cuenta historias (cuento, novela).' },
    { term: 'Género lírico', definition: 'Género que expresa sentimientos (poesía).' },
    { term: 'Género dramático', definition: 'Género destinado a la representación teatral.' },
    { term: 'Fábula', definition: 'Relato breve con animales y moraleja.' },
    { term: 'Juan Bosch', definition: 'Destacado cuentista y escritor dominicano.' },
  ],
  workedExample: {
    statement: '¿A qué género pertenece una obra de teatro?',
    steps: [
      'Una obra de teatro está destinada a ser representada en escena.',
      'Tiene diálogos entre personajes y acotaciones.',
      'Por lo tanto, pertenece al género dramático.',
    ],
    result: 'Género dramático.',
  },
  summary: [
    'Géneros: narrativo, lírico, dramático.',
    'Narrativo: cuento, novela, fábula.',
    'Lírico: poesía.',
    'Dramático: teatro.',
    'Autores dominicanos: Juan Bosch, Salomé Ureña, Pedro Mir.',
  ],
  questionIds: ['len-l7-q1', 'len-l7-q2', 'len-l7-q3', 'len-l7-q4', 'len-l7-q5'],
  reviewTips: [
    'Lee cuentos dominicanos (Juan Bosch) y fábulas clásicas.',
    'Identifica el género de cada texto que leas.',
  ],
};
