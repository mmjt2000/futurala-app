import type { Lesson } from '../../../types';

export const cienciasL8: Lesson = {
  id: 'nat-l8',
  subjectId: 'ciencias-naturaleza',
  grade: '4to',
  order: 8,
  title: 'Química orgánica: el carbono y los hidrocarburos',
  objective: 'Comprender las propiedades del carbono y clasificar los hidrocarburos básicos (alcanos, alquenos y alquinos).',
  explanation: [
    'La química orgánica estudia los compuestos que contienen carbono.',
    'El carbono tiene 4 electrones de valencia, por lo que forma 4 enlaces covalentes. Puede unirse a otros carbonos formando cadenas largas y anillos.',
    'Los hidrocarburos son compuestos formados solo por carbono (C) e hidrógeno (H).',
    'Alcanos: tienen solo enlaces simples C-C. Su fórmula general es CnH2n+2. Ejemplo: metano (CH4), etano (C2H6), propano (C3H8).',
    'Alquenos: tienen al menos un doble enlace C=C. Fórmula general: CnH2n. Ejemplo: eteno (C2H4).',
    'Alquinos: tienen al menos un triple enlace C≡C. Fórmula general: CnH2n-2. Ejemplo: etino (C2H2).',
    'El metano (CH4) es el hidrocarburo más simple y principal componente del gas natural.',
    'Los hidrocarburos son la base de combustibles como la gasolina, el gas natural y el petróleo.',
  ],
  keyConcepts: [
    { term: 'Química orgánica', definition: 'Rama que estudia los compuestos del carbono.' },
    { term: 'Hidrocarburo', definition: 'Compuesto formado solo por carbono e hidrógeno.' },
    { term: 'Alcano', definition: 'Hidrocarburo con solo enlaces simples C-C (CnH2n+2).' },
    { term: 'Alqueno', definition: 'Hidrocarburo con al menos un doble enlace C=C (CnH2n).' },
    { term: 'Alquino', definition: 'Hidrocarburo con al menos un triple enlace C≡C (CnH2n-2).' },
    { term: 'Metano', definition: 'Hidrocarburo más simple (CH4), componente del gas natural.' },
  ],
  workedExample: {
    statement: '¿Qué tipo de hidrocarburo es el eteno (C2H4)?',
    steps: [
      'El eteno tiene 2 carbonos y 4 hidrógenos.',
      'Su fórmula es CnH2n con n=2: C2H4.',
      'Cumple la fórmula general de los alquenos, que tienen un doble enlace.',
    ],
    result: 'Es un alqueno (tiene un doble enlace C=C).',
  },
  summary: [
    'Carbono: 4 enlaces covalentes, forma cadenas.',
    'Hidrocarburos: solo C e H.',
    'Alcanos: enlaces simples (CnH2n+2).',
    'Alquenos: doble enlace (CnH2n).',
    'Alquinos: triple enlace (CnH2n-2).',
  ],
  questionIds: ['nat-l8-q1', 'nat-l8-q2', 'nat-l8-q3', 'nat-l8-q4', 'nat-l8-q5', 'nat-l8-q6', 'nat-l8-q7', 'nat-l8-q8'],
  reviewTips: [
    'Memoriza las fórmulas generales de alcanos, alquenos y alquinos.',
    'Identifica el tipo de enlace (simple, doble, triple) en cada hidrocarburo.',
  ],
};

