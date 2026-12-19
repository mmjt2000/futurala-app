import type { Lesson } from '../../../types';

export const socialesL11: Lesson = {
  id: 'soc-l11',
  subjectId: 'ciencias-sociales',
  grade: '4to',
  order: 11,
  title: 'Geografía humana: población, migración y urbanización',
  objective: 'Comprender los conceptos básicos de la demografía, los movimientos migratorios y el proceso de urbanización.',
  explanation: [
    'La geografía humana estudia la relación entre las personas y el espacio donde viven.',
    'La demografía estudia la población: tamaño, distribución, estructura por edad y sexo, natalidad y mortalidad.',
    'La densidad de población es el número de habitantes por km². República Dominicana tiene una densidad alta en el sur y el Cibao.',
    'La migración es el desplazamiento de personas de un lugar a otro. Puede ser interna (dentro del país) o externa (fuera del país).',
    'Causas de la migración: económicas, políticas, sociales o ambientales.',
    'La urbanización es el crecimiento de las ciudades. En América Latina, más del 80% de la población vive en ciudades.',
    'El éxodo rural es la migración del campo a la ciudad en busca de trabajo y servicios.',
  ],
  keyConcepts: [
    { term: 'Demografía', definition: 'Estudio de la población y sus características.' },
    { term: 'Densidad de población', definition: 'Habitantes por km² en un territorio.' },
    { term: 'Migración', definition: 'Desplazamiento de personas de un lugar a otro.' },
    { term: 'Éxodo rural', definition: 'Migración del campo a la ciudad.' },
    { term: 'Urbanización', definition: 'Crecimiento de la población urbana.' },
  ],
  workedExample: {
    statement: 'Un país tiene 10 millones de habitantes y una superficie de 50,000 km². ¿Cuál es su densidad de población?',
    steps: [
      'Densidad = población / superficie.',
      'Densidad = 10,000,000 / 50,000 = 200 habitantes/km².',
    ],
    result: '200 hab/km².',
  },
  summary: [
    'Geografía humana: personas y espacio.',
    'Demografía: población, natalidad, mortalidad.',
    'Densidad = habitantes / km².',
    'Migración: interna o externa. Causas: económicas, políticas, sociales, ambientales.',
    'Éxodo rural: campo → ciudad.',
  ],
  questionIds: ['soc-l11-q1', 'soc-l11-q2', 'soc-l11-q3', 'soc-l11-q4', 'soc-l11-q5'],
  reviewTips: [
    'Diferencia migración interna (dentro del país) y externa (fuera).',
    'Relaciona éxodo rural con urbanización.',
  ],
};