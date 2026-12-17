import type { Lesson } from '../../../types';

export const socialesL3: Lesson = {
  id: 'soc-l3',
  subjectId: 'ciencias-sociales',
  grade: '4to',
  order: 3,
  title: 'Historia universal: Edad Media y Edad Moderna',
  objective: 'Comprender los principales procesos de la Edad Media y la Edad Moderna y su impacto en el mundo actual.',
  explanation: [
    'La Edad Media (siglos V a XV) comenzó con la caída del Imperio Romano de Occidente (476 d.C.) y terminó con el descubrimiento de América (1492) o la caída de Constantinopla (1453).',
    'Durante la Edad Media se desarrolló el feudalismo: un sistema social en el que los señores feudales controlaban la tierra y los campesinos trabajaban para ellos a cambio de protección.',
    'La Iglesia Católica tuvo un papel central en la cultura, la política y la educación. Se organizaron las Cruzadas para recuperar Tierra Santa.',
    'La Edad Moderna (siglos XV a XVIII) se caracterizó por: el Renacimiento (renacimiento del arte y la ciencia), la Reforma Protestante (ruptura con la Iglesia Católica), la Ilustración (confianza en la razón), y la expansión europea por el mundo.',
    'El descubrimiento de América en 1492 marcó el inicio de la colonización europea del continente americano, incluida la isla La Española.',
  ],
  keyConcepts: [
    { term: 'Edad Media', definition: 'Periodo histórico entre los siglos V y XV.' },
    { term: 'Feudalismo', definition: 'Sistema social y económico de la Edad Media basado en la tierra y la servidumbre.' },
    { term: 'Edad Moderna', definition: 'Periodo histórico entre los siglos XV y XVIII.' },
    { term: 'Renacimiento', definition: 'Movimiento cultural de los siglos XV-XVI que renovó el arte y la ciencia.' },
    { term: 'Ilustración', definition: 'Movimiento intelectual del siglo XVIII que confiaba en la razón y la ciencia.' },
  ],
  workedExample: {
    statement: '¿Qué acontecimiento marcó el inicio de la Edad Moderna?',
    steps: [
      'Uno de los hitos más aceptados es el descubrimiento de América en 1492.',
      'Otro hito importante es la caída de Constantinopla en 1453.',
      'Ambos eventos marcan el fin de la Edad Media y el inicio de la Edad Moderna.',
    ],
    result: 'El descubrimiento de América (1492) y/o la caída de Constantinopla (1453).',
  },
  summary: [
    'Edad Media: feudalismo, Iglesia, Cruzadas.',
    'Edad Moderna: Renacimiento, Reforma, Ilustración.',
    '1492: descubrimiento de América.',
    '1453: caída de Constantinopla.',
  ],
  questionIds: ['soc-l3-q1', 'soc-l3-q2', 'soc-l3-q3', 'soc-l3-q4', 'soc-l3-q5'],
  reviewTips: [
    'Haz una línea del tiempo con los principales eventos.',
    'Relaciona cada periodo con sus características culturales y políticas.',
  ],
};