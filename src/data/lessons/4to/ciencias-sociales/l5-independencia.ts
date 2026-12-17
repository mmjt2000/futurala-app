import type { Lesson } from '../../../types';

export const socialesL5: Lesson = {
  id: 'soc-l5',
  subjectId: 'ciencias-sociales',
  grade: '4to',
  order: 5,
  title: 'Independencia de América y de República Dominicana',
  objective: 'Comprender los procesos de independencia en América y la independencia de la República Dominicana.',
  explanation: [
    'En el siglo XIX, las colonias americanas iniciaron procesos de independencia inspirados en la Ilustración y las revoluciones de EE. UU. y Francia.',
    'En la isla La Española, la Revolución Haitiana (1791) llevó a la abolición de la esclavitud y a la independencia de Haití en 1804.',
    'En 1821, José Núñez de Cáceres proclamó la independencia efímera de la parte española, pero en 1822 Haití unificó la isla.',
    'El 27 de febrero de 1844, Juan Pablo Duarte, Francisco del Rosario Sánchez y Ramón Matías Mella proclamaron la independencia de la República Dominicana.',
    'La independencia se logró gracias a La Trinitaria, una sociedad secreta fundada por Duarte en 1838.',
    'Los símbolos patrios (bandera, escudo e himno) representan la identidad nacional.',
  ],
  keyConcepts: [
    { term: 'La Trinitaria', definition: 'Sociedad secreta fundada por Duarte en 1838 para luchar por la independencia.' },
    { term: 'Independencia efímera', definition: 'Proclamación del 1 de diciembre de 1821 por Núñez de Cáceres.' },
    { term: '27 de febrero de 1844', definition: 'Fecha de la proclamación de la independencia dominicana.' },
    { term: 'Padres de la Patria', definition: 'Duarte, Sánchez y Mella, principales líderes independentistas.' },
    { term: 'Símbolos patrios', definition: 'Bandera, escudo e himno nacional.' },
  ],
  workedExample: {
    statement: '¿Por qué se celebra el 27 de febrero como Día de la Independencia Nacional?',
    steps: [
      'El 27 de febrero de 1844 se proclamó la independencia de la República Dominicana.',
      'Fue el resultado del movimiento liderado por Duarte, Sánchez y Mella.',
      'Marcó la separación definitiva de Haití.',
    ],
    result: 'Porque ese día se proclamó la independencia dominicana tras el movimiento de La Trinitaria.',
  },
  summary: [
    'Influencias: Ilustración y revoluciones.',
    'Independencia efímera: 1821.',
    'Ocupación haitiana: 1822-1844.',
    'Independencia: 27 de febrero de 1844.',
    'Padres de la Patria: Duarte, Sánchez y Mella.',
  ],
  questionIds: ['soc-l5-q1', 'soc-l5-q2', 'soc-l5-q3', 'soc-l5-q4', 'soc-l5-q5'],
  reviewTips: [
    'Memoriza las fechas clave: 1821, 1822 y 1844.',
    'Identifica a los Padres de la Patria y su papel.',
  ],
};
