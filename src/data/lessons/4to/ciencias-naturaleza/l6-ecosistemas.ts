import type { Lesson } from '../../../types';

export const cienciasL6: Lesson = {
  id: 'nat-l6',
  subjectId: 'ciencias-naturaleza',
  grade: '4to',
  order: 6,
  title: 'Ecosistemas y biodiversidad',
  objective: 'Comprender qué es un ecosistema, sus componentes y la importancia de la biodiversidad.',
  explanation: [
    'Un ecosistema es el conjunto de seres vivos (bióticos) y el ambiente físico (abióticos) que interactúan en un espacio determinado.',
    'Factores bióticos: plantas, animales, hongos, bacterias. Factores abióticos: agua, suelo, luz, temperatura.',
    'Los productores (plantas) elaboran su propio alimento mediante la fotosíntesis.',
    'Los consumidores (animales) se alimentan de otros seres vivos. Pueden ser herbívoros, carnívoros u omnívoros.',
    'Los descomponedores (hongos y bacterias) reciclan la materia orgánica.',
    'La cadena alimenticia muestra cómo fluye la energía: productor → consumidor → descomponedor.',
    'La biodiversidad es la variedad de seres vivos en un ecosistema. República Dominicana es un país megadiverso.',
  ],
  keyConcepts: [
    { term: 'Ecosistema', definition: 'Conjunto de seres vivos y su ambiente físico que interactúan.' },
    { term: 'Biodiversidad', definition: 'Variedad de seres vivos en un ecosistema o región.' },
    { term: 'Productor', definition: 'Ser vivo que fabrica su propio alimento (plantas).' },
    { term: 'Consumidor', definition: 'Ser vivo que se alimenta de otros seres vivos.' },
    { term: 'Cadena alimenticia', definition: 'Secuencia que muestra cómo fluye la energía entre los seres vivos.' },
  ],
  workedExample: {
    statement: 'En un ecosistema hay pasto, conejos y zorros. ¿Cómo se representa la cadena alimenticia?',
    steps: [
      'El pasto es el productor (fabrica su alimento).',
      'El conejo es consumidor primario (come pasto).',
      'El zorro es consumidor secundario (come conejos).',
    ],
    result: 'Pasto → conejo → zorro.',
  },
  summary: [
    'Ecosistema = bióticos + abióticos.',
    'Productores: plantas. Consumidores: animales. Descomponedores: hongos y bacterias.',
    'Cadena alimenticia: flujo de energía.',
    'Biodiversidad: variedad de vida.',
    'RD es un país megadiverso.',
  ],
  questionIds: ['nat-l6-q1', 'nat-l6-q2', 'nat-l6-q3', 'nat-l6-q4', 'nat-l6-q5'],
  reviewTips: [
    'Identifica ejemplos de ecosistemas en tu comunidad.',
    'Dibuja una cadena alimenticia local.',
  ],
};
