import type { Lesson } from '../../../types';

export const lenL8: Lesson = {
  id: 'len-l8',
  subjectId: 'lengua-espanola',
  grade: '4to',
  order: 8,
  title: 'Géneros textuales: crónica, instructivo, informe y artículo de opinión',
  objective: 'Identificar las características, estructura y propósito de la crónica, el texto instructivo, el informe de investigación y el artículo de opinión.',
  explanation: [
    'La crónica narra hechos reales en orden cronológico, con detalles y valoración del cronista. Ejemplo: crónica deportiva, crónica de viaje.',
    'El texto instructivo indica pasos ordenados para realizar una tarea. Usa verbos en imperativo o infinitivo. Ejemplo: receta de cocina, manual de uso.',
    'El informe de investigación presenta los resultados de un estudio: introducción, metodología, resultados y conclusiones.',
    'El artículo de opinión expresa el punto de vista del autor sobre un tema de actualidad. Busca persuadir o reflexionar.',
    'La crónica combina narración y descripción; suele incluir la voz del cronista.',
    'El texto instructivo debe ser claro, ordenado y preciso; suele usar conectores de secuencia (primero, luego, después, finalmente).',
    'El informe de investigación usa lenguaje objetivo y datos verificables.',
  ],
  keyConcepts: [
    { term: 'Crónica', definition: 'Texto que narra hechos reales en orden cronológico con valoración del autor.' },
    { term: 'Texto instructivo', definition: 'Texto que indica pasos ordenados para realizar una tarea.' },
    { term: 'Informe de investigación', definition: 'Texto que presenta resultados de un estudio con metodología y conclusiones.' },
    { term: 'Artículo de opinión', definition: 'Texto que expresa el punto de vista del autor sobre un tema de actualidad.' },
    { term: 'Conectores de secuencia', definition: 'Palabras que ordenan los pasos: primero, luego, después, finalmente.' },
  ],
  workedExample: {
    statement: '¿Qué tipo de texto es: "Primero, lavar las manos. Luego, mezclar los ingredientes. Finalmente, hornear durante 30 minutos"?',
    steps: [
      'Presenta pasos ordenados para realizar una tarea (cocinar).',
      'Usa conectores de secuencia: primero, luego, finalmente.',
      'Usa verbos en infinitivo (lavar, mezclar, hornear).',
    ],
    result: 'Es un texto instructivo (receta).',
  },
  summary: [
    'Crónica: narra hechos reales en orden cronológico.',
    'Instructivo: pasos ordenados (receta, manual).',
    'Informe: resultados de investigación (intro, método, resultados, conclusiones).',
    'Artículo de opinión: punto de vista del autor.',
    'Conectores de secuencia: primero, luego, después, finalmente.',
  ],
  questionIds: ['len-l8-q1', 'len-l8-q2', 'len-l8-q3', 'len-l8-q4', 'len-l8-q5', 'len-l8-q6', 'len-l8-q7', 'len-l8-q8'],
  reviewTips: [
    'Identifica el propósito de cada tipo de texto.',
    'Reconoce los conectores de secuencia en textos instructivos.',
  ],
};

