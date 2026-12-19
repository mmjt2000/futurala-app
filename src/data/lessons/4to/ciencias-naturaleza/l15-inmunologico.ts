import type { Lesson } from '../../../types';

export const cienciasL15: Lesson = {
  id: 'nat-l15',
  subjectId: 'ciencias-naturaleza',
  grade: '4to',
  order: 15,
  title: 'El sistema inmunológico y las vacunas',
  objective: 'Comprender cómo el sistema inmunológico protege al cuerpo y la importancia de las vacunas.',
  explanation: [
    'El sistema inmunológico es la defensa del cuerpo contra virus, bacterias y otros patógenos.',
    'Sus principales componentes son los glóbulos blancos (linfocitos), los anticuerpos y los órganos linfoides (médula ósea, timo, bazo, ganglios).',
    'Los anticuerpos son proteínas que reconocen y neutralizan a los patógenos.',
    'La inmunidad puede ser innata (de nacimiento) o adquirida (después de una infección o vacuna).',
    'Las vacunas contienen versiones debilitadas o inactivadas de un patógeno para que el cuerpo produzca anticuerpos sin enfermar.',
    'Las vacunas han erradicado enfermedades como la viruela y controlado otras como la polio y el sarampión.',
    'La higiene, una buena alimentación y el descanso fortalecen el sistema inmunológico.',
  ],
  keyConcepts: [
    { term: 'Sistema inmunológico', definition: 'Defensa del cuerpo contra patógenos.' },
    { term: 'Anticuerpo', definition: 'Proteína que reconoce y neutraliza patógenos.' },
    { term: 'Glóbulo blanco', definition: 'Célula del sistema inmunológico que defiende al cuerpo.' },
    { term: 'Vacuna', definition: 'Sustancia que entrena al sistema inmunológico sin causar la enfermedad.' },
    { term: 'Inmunidad adquirida', definition: 'Protección que se desarrolla después de una infección o vacuna.' },
  ],
  workedExample: {
    statement: '¿Cómo actúa una vacuna en el cuerpo?',
    steps: [
      'La vacuna introduce un patógeno debilitado o inactivado.',
      'El sistema inmunológico lo reconoce como extraño.',
      'Produce anticuerpos específicos contra ese patógeno.',
      'Si el cuerpo se encuentra con el patógeno real, ya está preparado para combatirlo.',
    ],
    result: 'La vacuna entrena al sistema inmunológico para reconocer y combatir el patógeno.',
  },
  summary: [
    'Sistema inmunológico: defensa del cuerpo.',
    'Glóbulos blancos y anticuerpos: principales defensas.',
    'Inmunidad innata vs adquirida.',
    'Vacunas: entrenan al sistema inmunológico.',
    'Han erradicado enfermedades graves.',
  ],
  questionIds: ['nat-l15-q1', 'nat-l15-q2', 'nat-l15-q3', 'nat-l15-q4', 'nat-l15-q5'],
  reviewTips: [
    'Diferencia inmunidad innata de adquirida.',
    'Explica cómo actúa una vacuna en 3 pasos.',
  ],
};