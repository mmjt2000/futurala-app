import type { Lesson } from '../../../types';

export const lenL2: Lesson = {
  id: 'len-l2',
  subjectId: 'lengua-espanola',
  grade: '4to',
  order: 2,
  title: 'Gramática: sujeto, predicado y concordancia',
  objective: 'Identificar el sujeto y el predicado en una oración, y aplicar la concordancia entre sujeto y verbo.',
  explanation: [
    'La oración es una unidad de comunicación con sentido completo. Se compone de dos partes principales: el sujeto y el predicado.',
    'El sujeto es la persona, animal o cosa de quien se habla en la oración. Responde a la pregunta: ¿quién? o ¿qué? realiza la acción.',
    'El predicado es lo que se dice del sujeto. Contiene el verbo y responde a la pregunta: ¿qué hace? o ¿qué se dice del sujeto?',
    'La concordancia es la regla gramatical que exige que el verbo coincida en número y persona con el sujeto. Por ejemplo: "El niño juega" (singular) vs. "Los niños juegan" (plural).',
  ],
  keyConcepts: [
    { term: 'Sujeto', definition: 'Persona, animal o cosa de quien se habla en la oración.' },
    { term: 'Predicado', definition: 'Lo que se dice del sujeto. Contiene el verbo.' },
    { term: 'Concordancia', definition: 'Coincidencia en número y persona entre el sujeto y el verbo.' },
    { term: 'Núcleo del sujeto', definition: 'El sustantivo o pronombre principal del sujeto.' },
    { term: 'Núcleo del predicado', definition: 'El verbo principal del predicado.' },
  ],
  workedExample: {
    statement: 'Identifica el sujeto y el predicado en: "La niña lee un libro."',
    steps: [
      'Preguntamos: ¿Quién lee un libro? → "La niña" es el sujeto.',
      'Preguntamos: ¿Qué se dice de la niña? → "lee un libro" es el predicado.',
      'El núcleo del sujeto es "niña". El núcleo del predicado es "lee".',
    ],
    result: 'Sujeto: La niña. Predicado: lee un libro.',
  },
  summary: [
    'Sujeto: quién realiza la acción o de quién se habla.',
    'Predicado: lo que se dice del sujeto. Contiene el verbo.',
    'Concordancia: el verbo coincide en número y persona con el sujeto.',
  ],
  questionIds: ['len-l2-q1', 'len-l2-q2', 'len-l2-q3', 'len-l2-q4', 'len-l2-q5'],
  reviewTips: [
    'En cada oración, pregúntate "¿quién?" para encontrar el sujeto.',
    'Verifica que el verbo concuerde con el sujeto en número.',
  ],
};