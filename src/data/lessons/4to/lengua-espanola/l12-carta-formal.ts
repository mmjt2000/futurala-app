import type { Lesson } from '../../../types';

export const lenL12: Lesson = {
  id: 'len-l12',
  subjectId: 'lengua-espanola',
  grade: '4to',
  order: 12,
  title: 'La carta formal y el correo electrónico',
  objective: 'Reconocer la estructura y el lenguaje de la carta formal y del correo electrónico.',
  explanation: [
    'La carta formal es un texto escrito que se dirige a una persona o institución con un propósito específico (solicitud, reclamo, información).',
    'Su estructura: lugar y fecha, saludo formal, cuerpo, despedida y firma.',
    'El lenguaje de la carta formal es respetuoso, claro y objetivo. Se usan fórmulas como "Estimado señor" o "Atentamente".',
    'El correo electrónico (email) es un mensaje digital. Su estructura: destinatario, asunto, saludo, cuerpo, despedida y firma.',
    'El asunto debe ser breve y describir el tema del correo.',
    'Tanto la carta formal como el correo electrónico deben ser claros, breves y respetuosos.',
    'Se usan conectores formales: "por medio de la presente", "en respuesta a", "agradezco de antemano".',
  ],
  keyConcepts: [
    { term: 'Carta formal', definition: 'Texto escrito dirigido a una persona o institución con un propósito específico.' },
    { term: 'Correo electrónico', definition: 'Mensaje digital con destinatario, asunto, cuerpo y firma.' },
    { term: 'Saludo formal', definition: 'Fórmula respetuosa de inicio: "Estimado señor", "Distinguido".' },
    { term: 'Despedida formal', definition: 'Fórmula respetuosa de cierre: "Atentamente", "Cordialmente".' },
    { term: 'Asunto', definition: 'Línea que resume el tema del correo electrónico.' },
  ],
  workedExample: {
    statement: '¿Cuál es la estructura correcta de una carta formal?',
    steps: [
      'Lugar y fecha.',
      'Saludo formal.',
      'Cuerpo (mensaje).',
      'Despedida y firma.',
    ],
    result: 'Fecha → saludo → cuerpo → despedida → firma.',
  },
  summary: [
    'Carta formal: fecha, saludo, cuerpo, despedida, firma.',
    'Correo electrónico: destinatario, asunto, saludo, cuerpo, despedida, firma.',
    'Lenguaje respetuoso y claro.',
    'Fórmulas: "Estimado", "Atentamente".',
    'El asunto debe ser breve y claro.',
  ],
  questionIds: ['len-l12-q1', 'len-l12-q2', 'len-l12-q3', 'len-l12-q4', 'len-l12-q5'],
  reviewTips: [
    'Practica escribir una carta formal de 4 líneas.',
    'Diferencia el asunto del cuerpo en un correo electrónico.',
  ],
};