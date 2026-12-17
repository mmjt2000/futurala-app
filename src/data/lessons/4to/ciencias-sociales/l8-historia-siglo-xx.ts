import type { Lesson } from '../../../types';

export const socialesL8: Lesson = {
  id: 'soc-l8',
  subjectId: 'ciencias-sociales',
  grade: '4to',
  order: 8,
  title: 'República Dominicana (1865-1916): inestabilidad, Heureaux y ocupación americana',
  objective: 'Comprender los principales acontecimientos políticos y económicos de la República Dominicana entre 1865 y 1916.',
  explanation: [
    'Tras la Restauración (1863-1865), el país vivió una etapa de inestabilidad política con frecuentes cambios de gobierno y luchas entre caudillos.',
    'Ulises Heureaux ("Lilís") gobernó de forma dictatorial entre 1882 y 1899. Impulsó el ferrocarril, el telégrafo y la modernización, pero endeudó al país con bancos extranjeros.',
    'Tras el magnicidio de Heureaux en 1899, el país entró en una crisis económica y política conocida como "la pacificación" y el período de los "bolos" (caudillos regionales).',
    'En 1905, el presidente Theodore Roosevelt estableció el "Corolario Roosevelt", que justificaba la intervención de EE. UU. en asuntos internos de América Latina.',
    'En 1905, EE. UU. tomó el control de las aduanas dominicanas para asegurar el pago de la deuda externa.',
    'En 1916, tras una nueva crisis política, Estados Unidos ocupó militarmente la República Dominicana. La ocupación duró hasta 1924.',
    'Durante la ocupación se impusieron reformas administrativas, se creó la Guardia Nacional (futura policía y ejército) y se controló la economía.',
  ],
  keyConcepts: [
    { term: 'Ulises Heureaux', definition: 'Dictador dominicano que gobernó entre 1882 y 1899; modernizó el país pero lo endeudó.' },
    { term: 'Restauración', definition: 'Guerra (1863-1865) que recuperó la independencia tras la anexión a España.' },
    { term: 'Corolario Roosevelt', definition: 'Política de EE. UU. que justificaba intervenir en países latinoamericanos.' },
    { term: 'Ocupación americana (1916-1924)', definition: 'Intervención militar de EE. UU. en la República Dominicana.' },
    { term: 'Guardia Nacional', definition: 'Cuerpo militar creado durante la ocupación americana.' },
  ],
  workedExample: {
    statement: '¿Por qué Estados Unidos intervino en la República Dominicana en 1916?',
    steps: [
      'El país tenía una gran deuda externa con bancos europeos y estadounidenses.',
      'La inestabilidad política y los conflictos entre caudillos amenazaban los intereses económicos de EE. UU.',
      'EE. UU. aplicó el Corolario Roosevelt para justificar la ocupación militar.',
    ],
    result: 'Por la inestabilidad política, la deuda externa y la política del Corolario Roosevelt.',
  },
  summary: [
    '1865-1882: inestabilidad y caudillismo.',
    '1882-1899: dictadura de Ulises Heureaux (modernización y deuda).',
    '1905: control de las aduanas por EE. UU.',
    '1916-1924: ocupación militar estadounidense.',
  ],
  questionIds: ['soc-l8-q1', 'soc-l8-q2', 'soc-l8-q3', 'soc-l8-q4', 'soc-l8-q5', 'soc-l8-q6', 'soc-l8-q7', 'soc-l8-q8'],
  reviewTips: [
    'Diferencia entre el período de Heureaux y el de los caudillos posteriores.',
    'Relaciona el Corolario Roosevelt con la ocupación de 1916.',
  ],
};

