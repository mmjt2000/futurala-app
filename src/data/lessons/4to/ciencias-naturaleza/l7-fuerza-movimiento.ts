import type { Lesson } from '../../../types';

export const cienciasL7: Lesson = {
  id: 'nat-l7',
  subjectId: 'ciencias-naturaleza',
  grade: '4to',
  order: 7,
  title: 'Fuerza, movimiento y máquinas simples',
  objective: 'Comprender el concepto de fuerza, las leyes básicas del movimiento y el funcionamiento de las máquinas simples.',
  explanation: [
    'Una fuerza es una acción capaz de deformar un cuerpo o cambiar su estado de movimiento.',
    'Las fuerzas se miden en newtons (N) y pueden ser de contacto (empujar, jalar) o a distancia (gravedad, magnetismo).',
    'Primera ley de Newton (inercia): un cuerpo en reposo tiende a permanecer en reposo, y uno en movimiento continúa moviéndose, si no actúa una fuerza sobre él.',
    'Segunda ley: la aceleración de un cuerpo es proporcional a la fuerza aplicada e inversamente proporcional a su masa (F = m × a).',
    'Tercera ley: a toda acción corresponde una reacción igual y opuesta.',
    'Las máquinas simples facilitan el trabajo: palanca, plano inclinado, polea, rueda y tornillo.',
    'La palanca permite levantar objetos pesados con poca fuerza.',
  ],
  keyConcepts: [
    { term: 'Fuerza', definition: 'Acción capaz de deformar un cuerpo o cambiar su movimiento.' },
    { term: 'Inercia', definition: 'Tendencia de un cuerpo a mantener su estado de reposo o movimiento.' },
    { term: 'Máquina simple', definition: 'Dispositivo que facilita el trabajo aplicando una fuerza.' },
    { term: 'Palanca', definition: 'Máquina simple que permite levantar objetos pesados con poca fuerza.' },
    { term: 'Newton (N)', definition: 'Unidad de medida de la fuerza.' },
  ],
  workedExample: {
    statement: 'Si aplicas una fuerza de 20 N a una masa de 4 kg, ¿cuál es la aceleración?',
    steps: [
      'Usamos la fórmula F = m × a.',
      'Despejamos a = F / m.',
      'a = 20 N / 4 kg = 5 m/s².',
    ],
    result: 'La aceleración es 5 m/s².',
  },
  summary: [
    'Fuerza = acción que cambia movimiento o forma.',
    'Se mide en newtons.',
    '1ª ley: inercia. 2ª ley: F = m×a. 3ª ley: acción y reacción.',
    'Máquinas simples: palanca, plano inclinado, polea, rueda, tornillo.',
  ],
  questionIds: ['nat-l7-q1', 'nat-l7-q2', 'nat-l7-q3', 'nat-l7-q4', 'nat-l7-q5'],
  reviewTips: [
    'Identifica máquinas simples en tu casa.',
    'Practica problemas con F = m × a.',
  ],
};
