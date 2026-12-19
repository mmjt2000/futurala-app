import type { Lesson } from '../../../types';

export const cienciasL14: Lesson = {
  id: 'nat-l14',
  subjectId: 'ciencias-naturaleza',
  grade: '4to',
  order: 14,
  title: 'Óptica: luz, reflexión y refracción',
  objective: 'Comprender la naturaleza de la luz y los fenómenos de reflexión y refracción.',
  explanation: [
    'La luz es una forma de energía que se propaga en línea recta en forma de ondas electromagnéticas.',
    'La luz blanca está formada por una mezcla de colores (rojo, naranja, amarillo, verde, azul, añil y violeta).',
    'La reflexión es el cambio de dirección de la luz cuando choca contra una superficie. Ejemplo: espejos.',
    'La refracción es el cambio de dirección de la luz al pasar de un medio a otro con distinta densidad. Ejemplo: un lápiz dentro de un vaso de agua parece doblado.',
    'Los espejos planos forman imágenes virtuales; los espejos cóncavos y convexos pueden ampliar o reducir la imagen.',
    'Las lentes convergentes (convexas) concentran la luz; las divergentes (cóncavas) la dispersan.',
    'El ojo humano tiene una lente (cristalino) que enfoca la luz en la retina.',
  ],
  keyConcepts: [
    { term: 'Luz', definition: 'Onda electromagnética que se propaga en línea recta.' },
    { term: 'Reflexión', definition: 'Cambio de dirección de la luz al chocar con una superficie.' },
    { term: 'Refracción', definition: 'Cambio de dirección de la luz al pasar de un medio a otro.' },
    { term: 'Lente convergente', definition: 'Lente convexa que concentra la luz.' },
    { term: 'Lente divergente', definition: 'Lente cóncava que dispersa la luz.' },
  ],
  workedExample: {
    statement: '¿Por qué un lápiz dentro de un vaso con agua parece doblado?',
    steps: [
      'La luz pasa del agua al aire.',
      'Al cambiar de medio, la luz se refracta.',
      'El cerebro interpreta la luz refractada como si el lápiz estuviera doblado.',
    ],
    result: 'Por refracción de la luz al pasar del agua al aire.',
  },
  summary: [
    'Luz: onda electromagnética.',
    'Blanca: mezcla de colores.',
    'Reflexión: espejos.',
    'Refracción: cambio de medio.',
    'Lentes: convergentes (convexas) y divergentes (cóncavas).',
  ],
  questionIds: ['nat-l14-q1', 'nat-l14-q2', 'nat-l14-q3', 'nat-l14-q4', 'nat-l14-q5'],
  reviewTips: [
    'Diferencia reflexión (rebote) de refracción (cambio de medio).',
    'Identifica lentes convergentes y divergentes.',
  ],
};