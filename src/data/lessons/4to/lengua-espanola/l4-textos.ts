import type { Lesson } from '../../../types';

export const lenL4: Lesson = {
  id: 'len-l4',
  subjectId: 'lengua-espanola',
  grade: '4to',
  order: 4,
  title: 'Textos informativos y de opinión: hechos y opiniones',
  objective: 'Distinguir entre hechos y opiniones, e identificar el propósito de textos informativos y de opinión.',
  explanation: [
    'Los textos informativos transmiten información objetiva sobre hechos reales. Su propósito principal es informar. Ejemplos: noticias, reportajes, artículos de divulgación.',
    'Los textos de opinión expresan el punto de vista del autor sobre un tema. Su propósito principal es persuadir o reflexionar. Ejemplos: editoriales, columnas, artículos de opinión.',
    'Un hecho es una afirmación comprobable objetivamente. Ejemplo: "El agua hierve a 100 °C".',
    'Una opinión es un juicio personal no verificable. Ejemplo: "El agua es el mejor líquido".',
    'En un texto de opinión, el autor suele usar expresiones como "en mi opinión", "creo que", "considero que", "es evidente que".',
    'Los textos informativos deben ser objetivos: presentan los hechos sin juicios de valor.',
  ],
  keyConcepts: [
    { term: 'Texto informativo', definition: 'Texto que transmite información objetiva sobre hechos reales.' },
    { term: 'Texto de opinión', definition: 'Texto que expresa el punto de vista del autor sobre un tema.' },
    { term: 'Hecho', definition: 'Afirmación comprobable objetivamente.' },
    { term: 'Opinión', definition: 'Juicio personal no verificable.' },
    { term: 'Tesis', definition: 'Postura u opinión que el autor defiende en un texto de opinión.' },
  ],
  workedExample: {
    statement: 'Clasifica el siguiente texto: "Según el INEGI, el desempleo aumentó un 2% en el último trimestre. En mi opinión, el gobierno no está haciendo lo suficiente."',
    steps: [
      'La primera oración contiene un dato del INEGI: es un hecho comprobable.',
      'La segunda oración dice "en mi opinión": es una opinión personal.',
      'Por lo tanto, el texto mezcla información y opinión.',
    ],
    result: 'El texto contiene un hecho (dato del INEGI) y una opinión ("en mi opinión...").',
  },
  summary: [
    'Informativo: informa sobre hechos.',
    'Opinión: expresa el punto de vista del autor.',
    'Hecho = comprobable. Opinión = juicio personal.',
    'Expresiones de opinión: "en mi opinión", "creo que".',
  ],
  questionIds: ['len-l4-q1', 'len-l4-q2', 'len-l4-q3', 'len-l4-q4', 'len-l4-q5'],
  reviewTips: [
    'Lee noticias y editoriales, y clasifícalos.',
    'Identifica las expresiones que introducen opiniones.',
  ],
};