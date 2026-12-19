import type { Lesson } from '../../../types';

export const socialesL14: Lesson = {
  id: 'soc-l14',
  subjectId: 'ciencias-sociales',
  grade: '4to',
  order: 14,
  title: 'Globalización y desarrollo sostenible',
  objective: 'Comprender el concepto de globalización, sus ventajas y desventajas, y la importancia del desarrollo sostenible.',
  explanation: [
    'La globalización es el proceso de integración económica, cultural y tecnológica entre los países.',
    'Ventajas: acceso a productos, intercambio cultural, avances tecnológicos, oportunidades comerciales.',
    'Desventajas: desigualdad entre países ricos y pobres, pérdida de identidad cultural, contaminación.',
    'El desarrollo sostenible busca satisfacer las necesidades del presente sin comprometer las de las futuras generaciones.',
    'Los Objetivos de Desarrollo Sostenible (ODS) son 17 metas aprobadas por la ONU en 2015.',
    'Ejemplos de acciones sostenibles: reciclar, usar energías renovables, cuidar el agua, reducir la contaminación.',
    'La República Dominicana participa en acuerdos internacionales sobre cambio climático y desarrollo sostenible.',
  ],
  keyConcepts: [
    { term: 'Globalización', definition: 'Integración económica, cultural y tecnológica entre países.' },
    { term: 'Desarrollo sostenible', definition: 'Satisfacer las necesidades actuales sin comprometer las futuras.' },
    { term: 'ODS', definition: '17 Objetivos de Desarrollo Sostenible de la ONU (2015).' },
    { term: 'Energía renovable', definition: 'Energía que se obtiene de fuentes naturales inagotables (solar, eólica).' },
    { term: 'Cambio climático', definition: 'Variación del clima causada por la actividad humana.' },
  ],
  workedExample: {
    statement: '¿Por qué es importante el desarrollo sostenible?',
    steps: [
      'Los recursos naturales son limitados.',
      'El desarrollo sostenible busca que las futuras generaciones puedan satisfacer sus necesidades.',
      'Reduce la contaminación y protege el planeta.',
    ],
    result: 'Porque garantiza que las futuras generaciones tengan recursos y un planeta sano.',
  },
  summary: [
    'Globalización: integración mundial.',
    'Ventajas: comercio, tecnología, cultura.',
    'Desventajas: desigualdad, contaminación.',
    'Sostenibilidad: satisfacer necesidades sin comprometer el futuro.',
    'ODS: 17 metas de la ONU (2015).',
  ],
  questionIds: ['soc-l14-q1', 'soc-l14-q2', 'soc-l14-q3', 'soc-l14-q4', 'soc-l14-q5'],
  reviewTips: [
    'Identifica ejemplos de globalización en tu vida diaria.',
    'Relaciona los ODS con acciones concretas.',
  ],
};