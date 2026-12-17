import type { Lesson } from '../../../types';

export const socialesL2: Lesson = {
  id: 'soc-l2',
  subjectId: 'ciencias-sociales',
  grade: '4to',
  order: 2,
  title: 'Geografía de la República Dominicana: relieve, clima y regiones',
  objective: 'Identificar las principales regiones geográficas de la República Dominicana y sus características de relieve y clima.',
  explanation: [
    'La República Dominicana ocupa los dos tercios orientales de la isla La Española, en el Caribe. Su territorio es montañoso en su mayor parte.',
    'El relieve dominicano se organiza en cordilleras y valles: la Cordillera Central (con el Pico Duarte, el más alto del Caribe, 3,098 m), la Cordillera Septentrional, la Cordillera Oriental, la Sierra de Neiba y la Sierra de Bahoruco.',
    'Entre las cordilleras se encuentran valles fértiles, como el Valle del Cibao (al norte) y la Llanura Costera del Caribe (al sur).',
    'El clima es tropical, con temperaturas cálidas todo el año. Las lluvias varían según la región y la época: hay una estación lluviosa (mayo-noviembre) y una seca (diciembre-abril).',
    'Las regiones geográficas principales son: Cibao (norte), Valle del Yuna, Llanura Costera del Caribe, Suroeste, Este y la región montañosa central.',
  ],
  keyConcepts: [
    { term: 'Cordillera Central', definition: 'Principal sistema montañoso del país; contiene el Pico Duarte.' },
    { term: 'Pico Duarte', definition: 'Montaña más alta del Caribe (3,098 m).' },
    { term: 'Valle del Cibao', definition: 'Región fértil y agrícola del norte del país.' },
    { term: 'Clima tropical', definition: 'Cálido todo el año, con estación lluviosa y seca.' },
    { term: 'La Española', definition: 'Isla que comparten Haití y República Dominicana.' },
  ],
  workedExample: {
    statement: '¿Cuál es la montaña más alta de la República Dominicana y del Caribe?',
    steps: [
      'Se ubica en la Cordillera Central.',
      'Su nombre es Pico Duarte.',
      'Tiene una altura de 3,098 metros sobre el nivel del mar.',
    ],
    result: 'El Pico Duarte, con 3,098 m.',
  },
  summary: [
    'RD ocupa 2/3 de La Española.',
    'Relieve montañoso: Cordillera Central, Septentrional, Oriental.',
    'Pico Duarte: 3,098 m (el más alto del Caribe).',
    'Clima tropical con estación lluviosa y seca.',
  ],
  questionIds: ['soc-l2-q1', 'soc-l2-q2', 'soc-l2-q3', 'soc-l2-q4', 'soc-l2-q5'],
  reviewTips: [
    'Dibuja un mapa esquemático con las cordilleras y valles.',
    'Asocia cada región con su actividad económica.',
  ],
};