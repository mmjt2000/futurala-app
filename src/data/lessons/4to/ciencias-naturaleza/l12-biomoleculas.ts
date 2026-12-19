import type { Lesson } from '../../../types';

export const cienciasL12: Lesson = {
  id: 'nat-l12',
  subjectId: 'ciencias-naturaleza',
  grade: '4to',
  order: 12,
  title: 'Biomoléculas: carbohidratos, lípidos, proteínas y enzimas',
  objective: 'Identificar las principales biomoléculas, sus funciones y su importancia para los seres vivos.',
  explanation: [
    'Las biomoléculas son compuestos químicos que forman parte de los seres vivos.',
    'Carbohidratos (glúcidos): fuente de energía. Ejemplos: glucosa, almidón, celulosa. Se encuentran en pan, arroz, frutas.',
    'Lípidos: reserva de energía y aislamiento. Ejemplos: grasas, aceites, fosfolípidos. Forman la membrana celular.',
    'Proteínas: formadas por aminoácidos. Cumplen funciones estructurales (colágeno), enzimáticas, de transporte (hemoglobina) y de defensa (anticuerpos).',
    'Enzimas: proteínas que aceleran las reacciones químicas del cuerpo sin consumirse.',
    'Ácidos nucleicos (ADN y ARN): almacenan y transmiten la información genética.',
    'El agua es la biomolécula más abundante del cuerpo y participa en casi todas las reacciones químicas.',
  ],
  keyConcepts: [
    { term: 'Biomolécula', definition: 'Compuesto químico que forma parte de los seres vivos.' },
    { term: 'Carbohidrato', definition: 'Biomolécula que aporta energía (glucosa, almidón).' },
    { term: 'Lípido', definition: 'Biomolécula de reserva energética y aislamiento (grasas, aceites).' },
    { term: 'Proteína', definition: 'Biomolécula formada por aminoácidos con múltiples funciones.' },
    { term: 'Enzima', definition: 'Proteína que acelera reacciones químicas sin consumirse.' },
  ],
  workedExample: {
    statement: '¿Qué biomolécula es la principal fuente de energía rápida para el cuerpo?',
    steps: [
      'El cuerpo obtiene energía rápida de los carbohidratos.',
      'La glucosa es un carbohidrato simple que las células usan para producir ATP.',
    ],
    result: 'Los carbohidratos (especialmente la glucosa).',
  },
  summary: [
    'Biomoléculas: carbohidratos, lípidos, proteínas, ácidos nucleicos.',
    'Carbohidratos: energía rápida.',
    'Lípidos: reserva energética y membrana.',
    'Proteínas: estructura, enzimas, transporte, defensa.',
    'Enzimas: aceleran reacciones.',
  ],
  questionIds: ['nat-l12-q1', 'nat-l12-q2', 'nat-l12-q3', 'nat-l12-q4', 'nat-l12-q5'],
  reviewTips: [
    'Asocia cada biomolécula con su función principal.',
    'Recuerda que las enzimas son proteínas.',
  ],
};