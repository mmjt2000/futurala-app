import type { Lesson } from '../../../types';

export const socialesL7: Lesson = {
  id: 'soc-l7',
  subjectId: 'ciencias-sociales',
  grade: '4to',
  order: 7,
  title: 'Geografía mundial y continentes',
  objective: 'Identificar los continentes, océanos y principales características geográficas del mundo.',
  explanation: [
    'La Tierra tiene cinco océanos: Pacífico, Atlántico, Índico, Ártico y Antártico.',
    'Los continentes son grandes extensiones de tierra: América, Europa, Asia, África, Oceanía y Antártida.',
    'América se divide en América del Norte, América Central y América del Sur.',
    'Asia es el continente más extenso y poblado. África es el segundo más extenso.',
    'Europa es el continente con mayor densidad de población y desarrollo económico.',
    'Oceanía está formada por Australia, Nueva Zelanda y numerosas islas del Pacífico.',
    'La Antártida es el continente más frío y está cubierto de hielo.',
    'Los principales ríos del mundo son el Amazonas, el Nilo y el Yangtsé.',
    'Las cordilleras más importantes son el Himalaya (Asia) y los Andes (América del Sur).',
  ],
  keyConcepts: [
    { term: 'Continente', definition: 'Gran extensión de tierra separada por océanos.' },
    { term: 'Océano', definition: 'Gran masa de agua salada que cubre la mayor parte de la Tierra.' },
    { term: 'Himalaya', definition: 'Cordillera más alta del mundo, en Asia.' },
    { term: 'Amazonas', definition: 'Río más caudaloso del mundo, en América del Sur.' },
    { term: 'Antártida', definition: 'Continente más frío, cubierto de hielo.' },
  ],
  workedExample: {
    statement: '¿En qué continente se encuentra el río Amazonas?',
    steps: [
      'El río Amazonas atraviesa varios países de América del Sur.',
      'Es el río más caudaloso del mundo.',
      'Su desembocadura está en el océano Atlántico.',
    ],
    result: 'En América del Sur.',
  },
  summary: [
    '5 océanos: Pacífico, Atlántico, Índico, Ártico, Antártico.',
    '6 continentes: América, Europa, Asia, África, Oceanía, Antártida.',
    'Asia: más extenso y poblado.',
    'África: segundo más extenso.',
    'Antártida: más frío.',
  ],
  questionIds: ['soc-l7-q1', 'soc-l7-q2', 'soc-l7-q3', 'soc-l7-q4', 'soc-l7-q5'],
  reviewTips: [
    'Estudia un mapamundi y ubica continentes y océanos.',
    'Memoriza los ríos y cordilleras principales.',
  ],
};
