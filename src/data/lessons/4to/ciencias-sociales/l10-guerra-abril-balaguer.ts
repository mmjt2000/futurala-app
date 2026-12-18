import type { Lesson } from '../../../types';

export const socialesL10: Lesson = {
  id: 'soc-l10',
  subjectId: 'ciencias-sociales',
  grade: '4to',
  order: 10,
  title: 'Guerra de Abril de 1965 y los 12 años de Balaguer',
  objective: 'Comprender la Guerra de Abril de 1965, la intervención de Estados Unidos y el período de gobierno de Joaquín Balaguer (1966-1978).',
  explanation: [
    'En 1963, Juan Bosch fue derrocado por un golpe militar, lo que generó un clima de inestabilidad política y social.',
    'En abril de 1965, un grupo de militares constitucionalistas liderados por el coronel Francisco Alberto Caamaño Deñó se levantó en armas para restaurar el gobierno democrático de Bosch.',
    'Estados Unidos intervino militarmente en el conflicto, enviando tropas para evitar lo que consideraba una amenaza comunista.',
    'La intervención de EE. UU. y la OEA llevaron a un acuerdo que instauró un gobierno provisional y luego a elecciones en 1966.',
    'Joaquín Balaguer ganó las elecciones de 1966 y gobernó durante 12 años (1966-1978), período conocido como "Los 12 años de Balaguer".',
    'Su gobierno se caracterizó por la represión política, la corrupción, pero también por la modernización del país (infraestructura, educación).',
    'En 1978, Balaguer fue derrotado por Antonio Guzmán Fernández (PRD), iniciando una transición democrática.',
  ],
  keyConcepts: [
    { term: 'Guerra de Abril', definition: 'Conflicto civil de 1965 liderado por los constitucionalistas.' },
    { term: 'Francisco Alberto Caamaño', definition: 'Líder militar de los constitucionalistas en 1965.' },
    { term: 'Intervención de EE. UU.', definition: 'Ocupación militar estadounidense en 1965-1966.' },
    { term: 'Los 12 años de Balaguer', definition: 'Período de gobierno de Joaquín Balaguer (1966-1978).' },
    { term: 'Transición democrática', definition: 'Cambio hacia un gobierno democrático en 1978.' },
  ],
  workedExample: {
    statement: '¿Por qué Estados Unidos intervino en la Guerra de Abril de 1965?',
    steps: [
      'En 1965, los constitucionalistas luchaban por restaurar el gobierno de Juan Bosch.',
      'EE. UU. temía que el conflicto llevara al poder a un gobierno de izquierda o comunista.',
      'Argumentó la necesidad de proteger a los ciudadanos estadounidenses y evitar la expansión del comunismo.',
    ],
    result: 'EE. UU. intervino para evitar un gobierno de izquierda y proteger sus intereses.',
  },
  summary: [
    '1963: golpe a Juan Bosch.',
    '1965: Guerra de Abril (constitucionalistas).',
    '1965-1966: intervención de EE. UU.',
    '1966-1978: los 12 años de Balaguer.',
    '1978: transición democrática (Guzmán Fernández).',
  ],
  questionIds: ['soc-l10-q1', 'soc-l10-q2', 'soc-l10-q3', 'soc-l10-q4', 'soc-l10-q5'],
  reviewTips: [
    'Diferencia la Guerra de Abril (1965) de la Guerra de Restauración (1863-1865).',
    'Memoriza las fechas clave: 1963, 1965, 1966, 1978.',
  ],
};