import type { Lesson } from '../../../types';

export const lenL1: Lesson = {
  id: 'lengua-l1',
  subjectId: 'lengua-espanola',
  grade: '4to',
  order: 1,
  title: 'Comprensión lectora: idea principal e inferencias',
  objective: 'Identificar la idea principal de un texto y hacer inferencias a partir del contexto.',
  explanation: [
    'La idea principal es el mensaje central del texto. Todo lo demás la apoya.',
    'Las ideas secundarias amplían, ejemplifican o justifican la idea principal.',
    'Una inferencia es una conclusión que el lector saca a partir de pistas del texto.',
    'Los conectores ayudan a entender las relaciones entre ideas: "sin embargo" (contraste), "además" (adición), "por lo tanto" (consecuencia).',
  ],
  keyConcepts: [
    { term: 'Idea principal', definition: 'Mensaje central del texto.' },
    { term: 'Inferencia', definition: 'Conclusión basada en pistas del texto.' },
    { term: 'Conector', definition: 'Palabra que une ideas (sin embargo, además, por lo tanto).' },
  ],
  workedExample: {
    statement: 'Texto: "Pedro miró el reloj, suspiró y apuró el paso." ¿Qué se puede inferir?',
    steps: [
      'Pista 1: mira el reloj → está pendiente del tiempo.',
      'Pista 2: suspira → preocupación o cansancio.',
      'Pista 3: apura el paso → tiene prisa.',
      'Conclusión: Pedro va con retraso.',
    ],
    result: 'Pedro va con retraso.',
  },
  summary: [
    'Idea principal = mensaje central.',
    'Inferencia = conclusión a partir de pistas.',
    'Conectores = relaciones entre ideas.',
  ],
  questionIds: ['lengua-l1-q1', 'lengua-l1-q2', 'lengua-l1-q3', 'lengua-l1-q4', 'lengua-l1-q5'],
  reviewTips: [
    'Busca la oración que resume todo el texto.',
    'Las pistas están en las acciones y descripciones.',
  ],
};