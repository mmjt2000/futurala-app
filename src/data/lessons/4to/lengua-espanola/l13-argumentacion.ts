import type { Lesson } from '../../../types';

export const lenL13: Lesson = {
  id: 'len-l13',
  subjectId: 'lengua-espanola',
  grade: '4to',
  order: 13,
  title: 'La argumentación: texto argumentativo y falacias',
  objective: 'Reconocer la estructura del texto argumentativo y detectar las falacias más comunes.',
  explanation: [
    'El texto argumentativo defiende una tesis con razones y pruebas.',
    'Su estructura: introducción (presenta el tema), desarrollo (argumentos) y conclusión (reafirma la tesis).',
    'La tesis es la idea central que se defiende; los argumentos la apoyan.',
    'Tipos de argumentos: de autoridad, de datos, de ejemplos, de causa-efecto.',
    'Las falacias son errores en el razonamiento que invalidan un argumento.',
    'Falacias comunes: ad hominem (atacar a la persona), falsa causa, generalización apresurada, apelación a la emoción.',
    'Un buen texto argumentativo usa argumentos sólidos, claros y bien fundamentados.',
  ],
  keyConcepts: [
    { term: 'Texto argumentativo', definition: 'Texto que defiende una tesis con razones y pruebas.' },
    { term: 'Tesis', definition: 'Idea central que se defiende en un texto argumentativo.' },
    { term: 'Argumento', definition: 'Razón o prueba que apoya la tesis.' },
    { term: 'Falacia', definition: 'Error en el razonamiento que invalida un argumento.' },
    { term: 'Ad hominem', definition: 'Falacia que ataca a la persona en lugar del argumento.' },
  ],
  workedExample: {
    statement: '¿Cuál es la tesis en: "El reciclaje debe ser obligatorio porque reduce la contaminación y ahorra recursos"?',
    steps: [
      'La tesis es la idea central: "El reciclaje debe ser obligatorio".',
      'Las razones son: "reduce la contaminación y ahorra recursos".',
    ],
    result: 'Tesis: "El reciclaje debe ser obligatorio".',
  },
  summary: [
    'Argumentativo: introducción, desarrollo, conclusión.',
    'Tesis: idea central.',
    'Argumentos: autoridad, datos, ejemplos, causa-efecto.',
    'Falacias: ad hominem, falsa causa, generalización.',
    'Buen argumento: sólido, claro, fundamentado.',
  ],
  questionIds: ['len-l13-q1', 'len-l13-q2', 'len-l13-q3', 'len-l13-q4', 'len-l13-q5'],
  reviewTips: [
    'Identifica la tesis en textos de opinión.',
    'Reconoce las falacias más comunes en debates.',
  ],
};