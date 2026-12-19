import type { Lesson } from '../../../types';

export const cienciasL13: Lesson = {
  id: 'nat-l13',
  subjectId: 'ciencias-naturaleza',
  grade: '4to',
  order: 13,
  title: 'Sistema endocrino y sistema nervioso',
  objective: 'Comprender la estructura y función del sistema endocrino y del sistema nervioso, y su papel en la coordinación del cuerpo.',
  explanation: [
    'El sistema endocrino está formado por glándulas que producen hormonas.',
    'Las hormonas son sustancias químicas que viajan por la sangre y regulan funciones del cuerpo.',
    'Glándulas principales: hipófisis, tiroides, páncreas, suprarrenales, ovarios y testículos.',
    'El sistema nervioso está formado por el sistema nervioso central (cerebro y médula espinal) y el periférico (nervios).',
    'La neurona es la unidad funcional del sistema nervioso. Transmite impulsos nerviosos.',
    'El cerebro controla las funciones superiores: pensamiento, memoria, lenguaje, movimiento voluntario.',
    'El sistema nervioso y el endocrino trabajan juntos para mantener la homeostasis (equilibrio interno).',
  ],
  keyConcepts: [
    { term: 'Sistema endocrino', definition: 'Conjunto de glándulas que producen hormonas.' },
    { term: 'Hormona', definition: 'Sustancia química que regula funciones del cuerpo.' },
    { term: 'Neurona', definition: 'Unidad funcional del sistema nervioso.' },
    { term: 'Sistema nervioso central', definition: 'Cerebro y médula espinal.' },
    { term: 'Homeostasis', definition: 'Equilibrio interno del cuerpo.' },
  ],
  workedExample: {
    statement: '¿Qué sistema interviene cuando el cuerpo responde al estrés?',
    steps: [
      'El cerebro detecta una situación de estrés.',
      'El sistema nervioso envía señales a las glándulas suprarrenales.',
      'Las glándulas liberan adrenalina, que acelera el corazón y la respiración.',
    ],
    result: 'Intervienen los sistemas nervioso y endocrino coordinados.',
  },
  summary: [
    'Endocrino: glándulas → hormonas.',
    'Hormonas: viajan por la sangre.',
    'Nervioso central: cerebro y médula.',
    'Neurona: unidad funcional.',
    'Ambos sistemas mantienen la homeostasis.',
  ],
  questionIds: ['nat-l13-q1', 'nat-l13-q2', 'nat-l13-q3', 'nat-l13-q4', 'nat-l13-q5'],
  reviewTips: [
    'Asocia cada glándula con su hormona principal.',
    'Diferencia sistema nervioso central y periférico.',
  ],
};