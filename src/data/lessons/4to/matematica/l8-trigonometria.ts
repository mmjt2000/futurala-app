import type { Lesson } from '../../../types';

export const mateL8: Lesson = {
  id: 'mate-l8',
  subjectId: 'matematicas',
  grade: '4to',
  order: 8,
  title: 'Trigonometría básica: seno, coseno y tangente',
  objective: 'Comprender las razones trigonométricas en triángulos rectángulos y resolver problemas con ángulos notables.',
  explanation: [
    'La trigonometría estudia las relaciones entre los lados y ángulos de los triángulos.',
    'En un triángulo rectángulo, respecto a un ángulo agudo θ: el lado opuesto es el que está frente al ángulo, el adyacente es el que forma el ángulo, y la hipotenusa es el lado más largo.',
    'Razones trigonométricas básicas: seno(θ) = opuesto / hipotenusa; coseno(θ) = adyacente / hipotenusa; tangente(θ) = opuesto / adyacente.',
    'Teorema de Pitágoras: en todo triángulo rectángulo, (hipotenusa)² = (cateto1)² + (cateto2)².',
    'Valores notables: sen(30°) = 1/2, sen(45°) = √2/2, sen(60°) = √3/2; cos(30°) = √3/2, cos(45°) = √2/2, cos(60°) = 1/2.',
    'tangente(θ) = seno(θ) / coseno(θ). Ejemplo: tan(45°) = 1.',
    'Aplicación práctica: calcular la altura de un edificio conociendo la distancia y el ángulo de elevación.',
  ],
  keyConcepts: [
    { term: 'Hipotenusa', definition: 'Lado más largo de un triángulo rectángulo, opuesto al ángulo recto.' },
    { term: 'Cateto opuesto', definition: 'Lado que está frente al ángulo que se estudia.' },
    { term: 'Cateto adyacente', definition: 'Lado que forma el ángulo con la hipotenusa.' },
    { term: 'Seno', definition: 'Razón entre el cateto opuesto y la hipotenusa.' },
    { term: 'Coseno', definition: 'Razón entre el cateto adyacente y la hipotenusa.' },
    { term: 'Tangente', definition: 'Razón entre el cateto opuesto y el cateto adyacente.' },
  ],
  workedExample: {
    statement: 'En un triángulo rectángulo, el ángulo θ = 30° y la hipotenusa mide 10 cm. ¿Cuánto mide el cateto opuesto?',
    steps: [
      'Usamos la razón seno: sen(θ) = opuesto / hipotenusa.',
      'sen(30°) = 1/2.',
      '1/2 = opuesto / 10 → opuesto = 10 × 1/2 = 5 cm.',
    ],
    result: 'El cateto opuesto mide 5 cm.',
  },
  summary: [
    'Seno = opuesto / hipotenusa.',
    'Coseno = adyacente / hipotenusa.',
    'Tangente = opuesto / adyacente.',
    'Pitágoras: c² = a² + b².',
    'Valores notables: 30°, 45°, 60°.',
  ],
  questionIds: ['mate-l8-q1', 'mate-l8-q2', 'mate-l8-q3', 'mate-l8-q4', 'mate-l8-q5', 'mate-l8-q6', 'mate-l8-q7', 'mate-l8-q8'],
  reviewTips: [
    'Memoriza los valores de seno y coseno para 30°, 45° y 60°.',
    'Dibuja siempre el triángulo rectángulo e identifica opuesto, adyacente e hipotenusa.',
  ],
};

