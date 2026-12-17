import type { Lesson } from '../../../types';

export const lenL3: Lesson = {
  id: 'len-l3',
  subjectId: 'lengua-espanola',
  grade: '4to',
  order: 3,
  title: 'Ortografía y acentuación: agudas, graves y esdrújulas',
  objective: 'Clasificar palabras según su acento (agudas, graves, esdrújulas) y aplicar correctamente la tilde según las reglas.',
  explanation: [
    'En español, todas las palabras tienen una sílaba tónica (la que se pronuncia con más fuerza), pero no todas llevan tilde.',
    'Reglas de acentuación:',
    '• Agudas: la sílaba tónica es la última. Llevan tilde si terminan en vocal, "n" o "s". Ej: canción, café, compás.',
    '• Graves (o llanas): la sílaba tónica es la penúltima. Llevan tilde si NO terminan en vocal, "n" o "s". Ej: árbol, lápiz, fácil.',
    '• Esdrújulas: la sílaba tónica es la antepenúltima. Siempre llevan tilde. Ej: música, teléfono, rápido.',
    'También existe la tilde diacrítica, que distingue palabras que se escriben igual pero tienen significados distintos (ej: "él" pronombre vs. "el" artículo; "sí" afirmación vs. "si" condición).',
  ],
  keyConcepts: [
    { term: 'Sílaba tónica', definition: 'La sílaba que se pronuncia con mayor intensidad.' },
    { term: 'Tilde', definition: 'El acento escrito (la rayita sobre la vocal).' },
    { term: 'Aguda', definition: 'Palabra con la sílaba tónica en la última posición.' },
    { term: 'Grave', definition: 'Palabra con la sílaba tónica en la penúltima posición.' },
    { term: 'Esdrújula', definition: 'Palabra con la sílaba tónica en la antepenúltima posición.' },
    { term: 'Tilde diacrítica', definition: 'Tilde que distingue palabras homógrafas con significados distintos.' },
  ],
  workedExample: {
    statement: '¿Por qué "árbol" lleva tilde y "flor" no?',
    steps: [
      'Sílaba tónica de "árbol": ÁR-bol (grave).',
      'Regla de las graves: llevan tilde si NO terminan en vocal, n o s.',
      '"Árbol" termina en "l", por lo que lleva tilde.',
      '"Flor" es aguda (flor) y termina en "r", por lo que NO lleva tilde.',
    ],
    result: 'Árbol lleva tilde por ser grave terminada en "l"; flor no lleva porque es aguda terminada en "r".',
  },
  summary: [
    'Agudas: tilde si terminan en vocal, n o s.',
    'Graves: tilde si terminan en cualquier otra consonante.',
    'Esdrújulas: siempre tilde.',
    'Tilde diacrítica: distingue significados (él/el, sí/si).',
  ],
  questionIds: ['len-l3-q1', 'len-l3-q2', 'len-l3-q3', 'len-l3-q4', 'len-l3-q5'],
  reviewTips: [
    'Separa las palabras en sílabas y marca la tónica.',
    'Practica con listas de palabras agudas, graves y esdrújulas.',
  ],
};