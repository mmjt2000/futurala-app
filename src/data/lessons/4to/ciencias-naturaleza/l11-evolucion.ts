import type { Lesson } from '../../../types';

export const cienciasL11: Lesson = {
  id: 'nat-l11',
  subjectId: 'ciencias-naturaleza',
  grade: '4to',
  order: 11,
  title: 'Evolución: origen de la vida y teorías',
  objective: 'Comprender las principales teorías sobre el origen de la vida y los mecanismos de la evolución biológica.',
  explanation: [
    'La evolución es el cambio gradual de las especies a lo largo del tiempo.',
    'Teorías del origen de la vida: creacionismo, generación espontánea, panspermia y teoría química (Oparin-Haldane).',
    'El experimento de Miller y Urey (1953) demostró que se pueden formar moléculas orgánicas a partir de gases simples.',
    'Lamarck propuso el uso y desuso de los órganos y la herencia de caracteres adquiridos (hoy rechazada).',
    'Darwin propuso la teoría de la selección natural: los individuos mejor adaptados sobreviven y se reproducen más.',
    'Pruebas de la evolución: fósiles, anatomía comparada, embriología, bioquímica y biogeografía.',
    'La evolución ocurre por mutación, selección natural, deriva genética y flujo génico.',
  ],
  keyConcepts: [
    { term: 'Evolución', definition: 'Cambio gradual de las especies a lo largo del tiempo.' },
    { term: 'Selección natural', definition: 'Teoría de Darwin: los mejor adaptados sobreviven y se reproducen.' },
    { term: 'Fósil', definition: 'Resto o huella de un organismo antiguo conservado en rocas.' },
    { term: 'Panspermia', definition: 'Teoría que sugiere que la vida llegó del espacio.' },
    { term: 'Teoría química', definition: 'Oparin y Haldane: la vida surgió de moléculas orgánicas en la Tierra primitiva.' },
  ],
  workedExample: {
    statement: '¿Cómo explicó Darwin la evolución de las jirafas de cuello largo?',
    steps: [
      'En una población había jirafas con cuellos de distintas longitudes.',
      'Las de cuello largo podían alcanzar hojas más altas y sobrevivían mejor.',
      'Al reproducirse transmitían el cuello largo a sus descendientes.',
      'Con el tiempo, la población quedó formada por jirafas de cuello largo.',
    ],
    result: 'Por selección natural: los individuos mejor adaptados sobreviven y transmiten sus rasgos.',
  },
  summary: [
    'Evolución: cambio de las especies en el tiempo.',
    'Teorías del origen: creacionismo, generación espontánea, panspermia, teoría química.',
    'Lamarck: uso y desuso (rechazada).',
    'Darwin: selección natural.',
    'Pruebas: fósiles, anatomía comparada, embriología, bioquímica, biogeografía.',
  ],
  questionIds: ['nat-l11-q1', 'nat-l11-q2', 'nat-l11-q3', 'nat-l11-q4', 'nat-l11-q5'],
  reviewTips: [
    'Diferencia Lamarck (uso y desuso) de Darwin (selección natural).',
    'Memoriza las 5 pruebas de la evolución.',
  ],
};