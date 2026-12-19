import type { Lesson } from '../../../types';

export const socialesL15: Lesson = {
  id: 'soc-l15',
  subjectId: 'ciencias-sociales',
  grade: '4to',
  order: 15,
  title: 'La Revolución Industrial y su impacto social',
  objective: 'Comprender las causas, características y consecuencias de la Revolución Industrial.',
  explanation: [
    'La Revolución Industrial fue un proceso de transformación económica y social que comenzó en Inglaterra en el siglo XVIII.',
    'Causas: avances técnicos (máquina de vapor), acumulación de capital, disponibilidad de carbón y hierro, y crecimiento de la población.',
    'Características: paso de la producción artesanal a la producción industrial en fábricas.',
    'Consecuencias económicas: aumento de la producción, aparición del capitalismo industrial, crecimiento de las ciudades.',
    'Consecuencias sociales: surgimiento de la clase obrera (proletariado) y de la burguesía industrial; malas condiciones de trabajo; movimientos obreros y sindicatos.',
    'Consecuencias ambientales: contaminación, explotación de recursos naturales.',
    'La Revolución Industrial transformó la sociedad y sentó las bases del mundo moderno.',
  ],
  keyConcepts: [
    { term: 'Revolución Industrial', definition: 'Transformación económica y social iniciada en Inglaterra en el siglo XVIII.' },
    { term: 'Máquina de vapor', definition: 'Invento clave de la Revolución Industrial.' },
    { term: 'Proletariado', definition: 'Clase obrera que trabaja en las fábricas.' },
    { term: 'Burguesía industrial', definition: 'Dueños de las fábricas y del capital.' },
    { term: 'Sindicato', definition: 'Organización de trabajadores para defender sus derechos.' },
  ],
  workedExample: {
    statement: '¿Por qué la Revolución Industrial comenzó en Inglaterra?',
    steps: [
      'Inglaterra tenía abundantes recursos naturales (carbón, hierro).',
      'Tenía capital acumulado del comercio colonial.',
      'Había estabilidad política y avances técnicos.',
    ],
    result: 'Por sus recursos, capital, estabilidad política y avances técnicos.',
  },
  summary: [
    'Inicio: Inglaterra, siglo XVIII.',
    'Causas: máquina de vapor, carbón, capital, población.',
    'Producción: artesanal → industrial.',
    'Consecuencias sociales: proletariado y burguesía.',
    'Impacto ambiental: contaminación.',
  ],
  questionIds: ['soc-l15-q1', 'soc-l15-q2', 'soc-l15-q3', 'soc-l15-q4', 'soc-l15-q5'],
  reviewTips: [
    'Memoriza las causas y consecuencias principales.',
    'Relaciona la Revolución Industrial con el mundo actual.',
  ],
};