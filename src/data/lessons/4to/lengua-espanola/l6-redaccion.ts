import type { Lesson } from '../../../types';

export const lenL6: Lesson = {
  id: 'len-l6',
  subjectId: 'lengua-espanola',
  grade: '4to',
  order: 6,
  title: 'Redacción y coherencia textual',
  objective: 'Redactar textos coherentes y cohesionados, utilizando conectores y una estructura adecuada.',
  explanation: [
    'Un texto es coherente cuando sus ideas están organizadas y tienen sentido global.',
    'Un texto es cohesionado cuando las oraciones se conectan correctamente mediante conectores.',
    'La estructura básica de un texto es: introducción, desarrollo y conclusión.',
    'Los conectores de adición añaden información: además, también, asimismo.',
    'Los conectores de contraste oponen ideas: pero, sin embargo, no obstante.',
    'Los conectores de causa explican el porqué: porque, ya que, debido a.',
    'Los conectores de consecuencia indican resultado: por eso, en consecuencia, por lo tanto.',
    'Cada párrafo debe desarrollar una idea principal con ideas secundarias que la apoyen.',
  ],
  keyConcepts: [
    { term: 'Coherencia', definition: 'Organización lógica de las ideas de un texto.' },
    { term: 'Cohesión', definition: 'Conexión adecuada entre las oraciones mediante conectores.' },
    { term: 'Conector', definition: 'Palabra o expresión que une ideas o párrafos.' },
    { term: 'Párrafo', definition: 'Conjunto de oraciones que desarrollan una idea principal.' },
    { term: 'Introducción', definition: 'Parte inicial del texto que presenta el tema.' },
  ],
  workedExample: {
    statement: 'Elige el conector adecuado: "Estudié mucho; ___, aprobé el examen."',
    steps: [
      'La primera parte expresa una causa (estudiar mucho).',
      'La segunda parte expresa un resultado (aprobar).',
      'Necesitamos un conector de consecuencia.',
    ],
    result: 'Por lo tanto / En consecuencia.',
  },
  summary: [
    'Coherencia: ideas organizadas con sentido.',
    'Cohesión: oraciones conectadas con conectores.',
    'Estructura: introducción, desarrollo, conclusión.',
    'Conectores: adición, contraste, causa, consecuencia.',
    'Cada párrafo: una idea principal.',
  ],
  questionIds: ['len-l6-q1', 'len-l6-q2', 'len-l6-q3', 'len-l6-q4', 'len-l6-q5'],
  reviewTips: [
    'Revisa tus textos y verifica que cada párrafo tenga una idea clara.',
    'Usa conectores variados para evitar repeticiones.',
  ],
};
