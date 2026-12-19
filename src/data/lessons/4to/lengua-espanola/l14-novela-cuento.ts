import type { Lesson } from '../../../types';

export const lenL14: Lesson = {
  id: 'len-l14',
  subjectId: 'lengua-espanola',
  grade: '4to',
  order: 14,
  title: 'La novela y el cuento: análisis literario',
  objective: 'Analizar los elementos narrativos del cuento y la novela: narrador, personajes, acción, tiempo, espacio y tema.',
  explanation: [
    'La novela es un género narrativo extenso; el cuento es breve.',
    'Elementos narrativos: narrador, personajes, acción, tiempo, espacio y tema.',
    'Tipos de narrador: omnisciente (sabe todo), testigo (cuenta lo que ve), protagonista (es el personaje principal).',
    'Los personajes pueden ser principales (protagonistas) o secundarios.',
    'El tiempo puede ser cronológico (orden de los hechos) o retrospectivo (recuerdos, flashbacks).',
    'El espacio es el lugar donde ocurren los hechos.',
    'El tema es la idea central de la obra: amor, justicia, libertad, amistad.',
    'Un cuento tiene estructura de inicio, nudo y desenlace.',
  ],
  keyConcepts: [
    { term: 'Narrador', definition: 'Voz que cuenta la historia.' },
    { term: 'Personaje', definition: 'Ser que actúa en la historia.' },
    { term: 'Acción', definition: 'Conjunto de hechos que ocurren en la narración.' },
    { term: 'Tiempo', definition: 'Momento o época en que ocurren los hechos.' },
    { term: 'Tema', definition: 'Idea central de la obra.' },
  ],
  workedExample: {
    statement: 'En un cuento, el narrador sabe lo que piensan todos los personajes. ¿Qué tipo de narrador es?',
    steps: [
      'El narrador conoce los pensamientos de todos los personajes.',
      'Ese tipo de narrador se llama omnisciente.',
    ],
    result: 'Narrador omnisciente.',
  },
  summary: [
    'Novela: extensa; cuento: breve.',
    'Elementos: narrador, personajes, acción, tiempo, espacio, tema.',
    'Narrador: omnisciente, testigo o protagonista.',
    'Tiempo: cronológico o retrospectivo.',
    'Cuento: inicio, nudo, desenlace.',
  ],
  questionIds: ['len-l14-q1', 'len-l14-q2', 'len-l14-q3', 'len-l14-q4', 'len-l14-q5'],
  reviewTips: [
    'Identifica el tipo de narrador en los cuentos que leas.',
    'Diferencia cuento y novela por su extensión y complejidad.',
  ],
};