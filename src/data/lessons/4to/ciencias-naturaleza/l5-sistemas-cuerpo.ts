import type { Lesson } from '../../../types';

export const cienciasL5: Lesson = {
  id: 'nat-l5',
  subjectId: 'ciencias-naturaleza',
  grade: '4to',
  order: 5,
  title: 'Sistemas del cuerpo humano',
  objective: 'Identificar los principales sistemas del cuerpo humano, sus órganos y sus funciones vitales.',
  explanation: [
    'El cuerpo humano está organizado en sistemas que trabajan juntos para mantener la vida.',
    'Sistema digestivo: transforma los alimentos en nutrientes. Órganos: boca, esófago, estómago, intestino delgado y grueso.',
    'Sistema respiratorio: intercambia oxígeno y dióxido de carbono. Órganos: nariz, tráquea, pulmones.',
    'Sistema circulatorio: transporta sangre, oxígeno y nutrientes. Órganos: corazón, arterias, venas.',
    'Sistema nervioso: coordina las funciones del cuerpo. Órganos: cerebro, médula espinal, nervios.',
    'Sistema excretor: elimina desechos mediante la orina. Órganos: riñones, vejiga.',
    'Sistema locomotor: permite el movimiento. Formado por huesos, músculos y articulaciones.',
  ],
  keyConcepts: [
    { term: 'Sistema digestivo', definition: 'Conjunto de órganos que digieren los alimentos y absorben nutrientes.' },
    { term: 'Sistema respiratorio', definition: 'Conjunto de órganos que permiten el intercambio de gases.' },
    { term: 'Sistema circulatorio', definition: 'Conjunto de órganos que transportan la sangre por el cuerpo.' },
    { term: 'Sistema nervioso', definition: 'Red que coordina y controla las funciones del cuerpo.' },
    { term: 'Sistema excretor', definition: 'Conjunto de órganos que eliminan los desechos del cuerpo.' },
  ],
  workedExample: {
    statement: '¿Qué sistema interviene cuando respiras profundamente después de correr?',
    steps: [
      'Al correr, los músculos consumen más oxígeno.',
      'El sistema respiratorio aumenta la frecuencia respiratoria para captar más oxígeno.',
      'El sistema circulatorio acelera el corazón para llevar ese oxígeno a los músculos.',
    ],
    result: 'Intervienen principalmente el sistema respiratorio y el circulatorio.',
  },
  summary: [
    'Digestivo: procesa alimentos.',
    'Respiratorio: intercambia gases.',
    'Circulatorio: transporta sangre.',
    'Nervioso: coordina funciones.',
    'Excretor: elimina desechos.',
  ],
  questionIds: ['nat-l5-q1', 'nat-l5-q2', 'nat-l5-q3', 'nat-l5-q4', 'nat-l5-q5'],
  reviewTips: [
    'Dibuja cada sistema con sus órganos principales.',
    'Relaciona cada sistema con una función vital.',
  ],
};
