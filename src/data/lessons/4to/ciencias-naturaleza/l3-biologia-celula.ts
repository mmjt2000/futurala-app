import type { Lesson } from '../../../types';

export const cienciasL3: Lesson = {
  id: 'nat-l3',
  subjectId: 'ciencias-naturaleza',
  grade: '4to',
  order: 3,
  title: 'Biología: la célula y los seres vivos',
  objective: 'Identificar las partes principales de la célula y comprender sus funciones básicas.',
  explanation: [
    'La célula es la unidad estructural y funcional de todos los seres vivos. Todos los organismos están formados por una o más células.',
    'Toda célula tiene membrana plasmática (controla el paso de sustancias), citoplasma (medio interno donde ocurren reacciones) y material genético (ADN).',
    'Las células procariotas (bacterias) no tienen núcleo definido: su ADN está libre en el citoplasma. Las eucariotas (animales, plantas, hongos, protistas) sí tienen núcleo que encierra el ADN.',
    'Las células eucariotas poseen organelos: mitocondrias (respiración celular, producen energía), ribosomas (síntesis de proteínas), retículo endoplásmico y aparato de Golgi (transporte y empaquetamiento). Las células vegetales además tienen cloroplastos (fotosíntesis) y pared celular (soporte).',
    'La mitocondria se considera la "central energética" porque produce ATP mediante la respiración celular.',
  ],
  keyConcepts: [
    { term: 'Membrana plasmática', definition: 'Barrera selectiva que regula el intercambio de sustancias.' },
    { term: 'Núcleo', definition: 'Organelo que contiene el ADN en eucariotas.' },
    { term: 'Mitocondria', definition: 'Organelo donde ocurre la respiración celular y se produce ATP.' },
    { term: 'Cloroplasto', definition: 'Organelo vegetal donde ocurre la fotosíntesis.' },
    { term: 'Procariota', definition: 'Célula sin núcleo definido (bacterias).' },
    { term: 'Eucariota', definition: 'Célula con núcleo definido (animales, plantas, hongos, protistas).' },
  ],
  workedExample: {
    statement: 'Una célula tiene pared celular, cloroplastos y núcleo. ¿De qué tipo de célula se trata y por qué?',
    steps: [
      'Presencia de núcleo → es eucariota (descarta procariota).',
      'Pared celular y cloroplastos → estructuras típicas de células vegetales.',
      'Los cloroplastos permiten la fotosíntesis; la pared da soporte.',
    ],
    result: 'Célula vegetal eucariota.',
  },
  summary: [
    'Célula = unidad estructural y funcional de la vida.',
    'Toda célula: membrana, citoplasma, material genético.',
    'Procariota: sin núcleo. Eucariota: con núcleo.',
    'Mitocondria → energía (ATP). Cloroplasto → fotosíntesis (solo vegetales).',
    'Pared celular → presente en vegetales (y bacterias), no en animales.',
  ],
  questionIds: ['nat-l3-q1', 'nat-l3-q2', 'nat-l3-q3', 'nat-l3-q4', 'nat-l3-q5'],
  reviewTips: [
    'Dibuja una célula animal y una vegetal y rotula 5 organelos.',
    'Haz una tabla procariota vs eucariota.',
    'Relaciona cada organelo con su función en una frase.',
  ],
};