import type { Lesson } from '../../../types';

export const lenL10: Lesson = {
  id: 'len-l10',
  subjectId: 'lengua-espanola',
  grade: '4to',
  order: 10,
  title: 'El teatro y el discurso oral: debate y mesa redonda',
  objective: 'Identificar los elementos del género dramático y las características del debate y la mesa redonda.',
  explanation: [
    'El teatro (género dramático) es una obra literaria destinada a ser representada en escena.',
    'Elementos del teatro: diálogo, acotaciones (indicaciones del autor), personajes, conflicto, espacio y tiempo.',
    'Subgéneros dramáticos: tragedia, comedia, drama, tragicomedia, sainete.',
    'La mesa redonda: un grupo de expertos discute un tema moderado por una persona; cada participante expone su punto de vista.',
    'El debate: dos o más personas defienden posturas opuestas sobre un tema, con un moderador que regula el turno de palabra.',
    'En el discurso oral se debe cuidar: voz, entonación, postura, contacto visual y respeto por el turno de palabra.',
    'El discurso de agradecimiento y la felicitación son textos orales formales que cumplen una función social.',
  ],
  keyConcepts: [
    { term: 'Género dramático', definition: 'Obra literaria destinada a la representación escénica.' },
    { term: 'Acotación', definition: 'Indicación del autor sobre escenografía, vestuario o movimientos.' },
    { term: 'Mesa redonda', definition: 'Discusión grupal moderada entre varios expertos.' },
    { term: 'Debate', definition: 'Discusión con posturas opuestas sobre un tema.' },
    { term: 'Discurso oral', definition: 'Texto que se pronuncia frente a un público.' },
  ],
  workedExample: {
    statement: 'En una mesa redonda sobre el cambio climático, ¿qué hace el moderador?',
    steps: [
      'El moderador presenta a los participantes y el tema.',
      'Regula el tiempo de cada intervención.',
      'Formula preguntas y cierra la mesa con una conclusión.',
    ],
    result: 'El moderador coordina la discusión, regula tiempos y cierra la mesa.',
  },
  summary: [
    'Teatro: género dramático (diálogo + acotaciones).',
    'Subgéneros: tragedia, comedia, drama, sainete.',
    'Mesa redonda: varios expertos + moderador.',
    'Debate: posturas opuestas + moderador.',
    'Discurso oral: voz, entonación, postura, respeto.',
  ],
  questionIds: ['len-l10-q1', 'len-l10-q2', 'len-l10-q3', 'len-l10-q4', 'len-l10-q5'],
  reviewTips: [
    'Diferencia mesa redonda (colaboración) y debate (confrontación).',
    'Reconoce las acotaciones en un texto teatral.',
  ],
};