import type { Lesson } from '../../../types';

export const cienciasL10: Lesson = {
  id: 'nat-l10',
  subjectId: 'ciencias-naturaleza',
  grade: '4to',
  order: 10,
  title: 'Genética: ADN, herencia y leyes de Mendel',
  objective: 'Comprender la estructura del ADN, los mecanismos de la herencia y las leyes de Mendel.',
  explanation: [
    'La genética estudia la herencia: cómo se transmiten los caracteres de padres a hijos.',
    'El ADN (ácido desoxirribonucleico) contiene la información genética. Tiene forma de doble hélice y está formado por nucleótidos (A, T, C, G).',
    'Un gen es un segmento de ADN que codifica una característica. Los alelos son las variantes de un gen.',
    'Los cromosomas son estructuras formadas por ADN y proteínas; los humanos tenemos 46 (23 pares).',
    'Leyes de Mendel: 1) ley de la uniformidad, 2) ley de la segregación, 3) ley de la distribución independiente.',
    'Genotipo: conjunto de genes de un individuo. Fenotipo: características observables.',
    'Herencia dominante: el alelo dominante (A) se manifiesta sobre el recesivo (a). Ejemplo: AA, Aa → rasgo dominante; aa → rasgo recesivo.',
  ],
  keyConcepts: [
    { term: 'ADN', definition: 'Molécula en doble hélice que contiene la información genética.' },
    { term: 'Gen', definition: 'Segmento de ADN que codifica una característica.' },
    { term: 'Alelo', definition: 'Variante de un gen (dominante o recesivo).' },
    { term: 'Genotipo', definition: 'Conjunto de genes de un individuo.' },
    { term: 'Fenotipo', definition: 'Características observables de un individuo.' },
    { term: 'Leyes de Mendel', definition: 'Principios que explican la transmisión de caracteres hereditarios.' },
  ],
  workedExample: {
    statement: 'Un padre AA (ojos oscuros) y una madre aa (ojos claros) tienen un hijo. ¿Cómo serán sus ojos?',
    steps: [
      'El padre solo puede aportar el alelo A.',
      'La madre solo puede aportar el alelo a.',
      'El hijo será Aa (heterocigoto). Como A es dominante, tendrá ojos oscuros.',
    ],
    result: 'Ojos oscuros (Aa).',
  },
  summary: [
    'Genética: estudio de la herencia.',
    'ADN: doble hélice, bases A-T-C-G.',
    'Gen: segmento de ADN. Alelo: variante del gen.',
    'Genotipo (genes) vs fenotipo (características).',
    'Leyes de Mendel: uniformidad, segregación, distribución independiente.',
  ],
  questionIds: ['nat-l10-q1', 'nat-l10-q2', 'nat-l10-q3', 'nat-l10-q4', 'nat-l10-q5'],
  reviewTips: [
    'Memoriza las bases del ADN: A se une con T, C se une con G.',
    'Practica cruces genéticos con un cuadro de Punnett.',
  ],
};