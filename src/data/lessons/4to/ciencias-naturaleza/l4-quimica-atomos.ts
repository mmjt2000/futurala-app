import type { Lesson } from '../../../types';

export const cienciasL4: Lesson = {
  id: 'nat-l4',
  subjectId: 'ciencias-naturaleza',
  grade: '4to',
  order: 4,
  title: 'Química: átomos, elementos y tabla periódica',
  objective: 'Comprender la estructura del átomo y cómo se organizan los elementos en la tabla periódica.',
  explanation: [
    'El átomo es la unidad más pequeña de un elemento químico que conserva sus propiedades.',
    'Está formado por un núcleo (protones y neutrones) y una corteza (electrones).',
    '• Protones: tienen carga positiva (+). Su número determina el elemento químico (número atómico, Z).',
    '• Neutrones: no tienen carga (neutros). Su número puede variar (isótopos).',
    '• Electrones: tienen carga negativa (-). Giran alrededor del núcleo en niveles de energía.',
    'La tabla periódica ordena los elementos por número atómico creciente. Se organiza en grupos (columnas, con propiedades químicas similares) y períodos (filas, que indican el número de niveles de energía).',
    'Los metales están a la izquierda, los no metales a la derecha, y los gases nobles en el extremo derecho.',
  ],
  keyConcepts: [
    { term: 'Protón', definition: 'Partícula con carga positiva en el núcleo. Define el elemento.' },
    { term: 'Neutrón', definition: 'Partícula sin carga en el núcleo.' },
    { term: 'Electrón', definition: 'Partícula con carga negativa que orbita el núcleo.' },
    { term: 'Número atómico (Z)', definition: 'Número de protones en el núcleo.' },
    { term: 'Isótopo', definition: 'Átomos del mismo elemento con diferente número de neutrones.' },
  ],
  workedExample: {
    statement: 'Un átomo tiene 11 protones, 12 neutrones y 11 electrones. ¿Qué elemento es y cuál es su número másico?',
    steps: [
      'Número atómico (Z) = número de protones = 11. El elemento con Z=11 es el Sodio (Na).',
      'Número másico (A) = protones + neutrones = 11 + 12 = 23.',
      'Como tiene 11 electrones, es un átomo neutro (sin carga).',
    ],
    result: 'Es Sodio (Na), con número másico 23.',
  },
  summary: [
    'Protones (+) definen el elemento.',
    'Neutrones (0) y electrones (-) completan el átomo.',
    'Z = número de protones. A = protones + neutrones.',
    'La tabla periódica ordena por Z creciente.',
    'Grupos = columnas (propiedades similares), Períodos = filas.',
  ],
  questionIds: ['nat-l4-q1', 'nat-l4-q2', 'nat-l4-q3', 'nat-l4-q4', 'nat-l4-q5'],
  reviewTips: [
    'Memoriza los primeros 20 elementos de la tabla periódica.',
    'Distingue entre número atómico (Z) y número másico (A).',
  ],
};