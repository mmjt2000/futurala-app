import type { Lesson } from '../../../types';

export const socialesL4: Lesson = {
  id: 'soc-l4',
  subjectId: 'ciencias-sociales',
  grade: '4to',
  order: 4,
  title: 'Formación ciudadana y democracia',
  objective: 'Comprender los principios de la democracia, los derechos y deberes ciudadanos y los mecanismos de participación.',
  explanation: [
    'La democracia es una forma de gobierno en la que el poder reside en el pueblo. Se basa en principios como la igualdad, la libertad, la justicia y el respeto a los derechos humanos.',
    'En una democracia representativa, los ciudadanos eligen a sus representantes mediante el voto libre, secreto y directo.',
    'La Constitución de la República Dominicana establece los derechos fundamentales y los deberes de los ciudadanos.',
    'Los poderes del Estado son tres: Ejecutivo, Legislativo y Judicial. Cada uno tiene funciones separadas e independientes.',
    'Los ciudadanos tienen derechos (a la vida, a la educación, a la salud, a la libertad de expresión) y deberes (respetar las leyes, pagar impuestos, cuidar el medio ambiente).',
    'Los mecanismos de participación ciudadana incluyen el voto, las consultas populares, las iniciativas legislativas y la participación en organizaciones sociales.',
  ],
  keyConcepts: [
    { term: 'Democracia', definition: 'Forma de gobierno en la que el poder reside en el pueblo.' },
    { term: 'Voto', definition: 'Mecanismo de participación ciudadana para elegir representantes.' },
    { term: 'Constitución', definition: 'Ley fundamental que establece los derechos y deberes de los ciudadanos.' },
    { term: 'Poderes del Estado', definition: 'Ejecutivo, Legislativo y Judicial.' },
    { term: 'Participación ciudadana', definition: 'Involucramiento de los ciudadanos en la vida pública.' },
  ],
  workedExample: {
    statement: '¿Por qué es importante votar en una democracia?',
    steps: [
      'El voto es el mecanismo por el cual los ciudadanos eligen a sus representantes.',
      'Al votar, los ciudadanos participan en las decisiones del país.',
      'El voto libre, secreto y directo garantiza que la voluntad popular se exprese sin presiones.',
    ],
    result: 'Porque permite a los ciudadanos elegir a sus representantes y participar en la vida democrática.',
  },
  summary: [
    'Democracia: poder del pueblo.',
    'Voto libre, secreto y directo.',
    'Constitución: derechos y deberes.',
    'Poderes: Ejecutivo, Legislativo, Judicial.',
    'Participación ciudadana: voto, consultas, organizaciones.',
  ],
  questionIds: ['soc-l4-q1', 'soc-l4-q2', 'soc-l4-q3', 'soc-l4-q4', 'soc-l4-q5'],
  reviewTips: [
    'Lee la Constitución dominicana (parte de derechos fundamentales).',
    'Identifica ejemplos de participación ciudadana en tu comunidad.',
  ],
};