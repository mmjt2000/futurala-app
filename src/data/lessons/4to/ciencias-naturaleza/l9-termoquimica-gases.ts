import type { Lesson } from '../../../types';

export const cienciasL9: Lesson = {
  id: 'nat-l9',
  subjectId: 'ciencias-naturaleza',
  grade: '4to',
  order: 9,
  title: 'Termoquímica y leyes de los gases',
  objective: 'Comprender los cambios de energía en las reacciones químicas y las leyes básicas de los gases ideales.',
  explanation: [
    'La termoquímica estudia el intercambio de calor que ocurre en las reacciones químicas.',
    'Reacción exotérmica: libera energía en forma de calor (ΔH < 0). Ejemplo: combustión de madera.',
    'Reacción endotérmica: absorbe energía en forma de calor (ΔH > 0). Ejemplo: fotosíntesis.',
    'La entalpía (H) es una medida de la energía térmica de un sistema. El cambio de entalpía (ΔH) indica cuánto calor se libera o absorbe.',
    'Ley de los gases ideales: PV = nRT, donde P es presión, V es volumen, n es cantidad de gas (moles), R es la constante de los gases (0.0821 L·atm/(mol·K)) y T es temperatura en kelvin.',
    'Leyes de los gases: Ley de Boyle (P₁V₁ = P₂V₂ a temperatura constante), Ley de Charles (V₁/T₁ = V₂/T₂ a presión constante) y Ley de Gay-Lussac (P₁/T₁ = P₂/T₂ a volumen constante).',
    'La temperatura debe expresarse en kelvin: K = °C + 273.',
  ],
  keyConcepts: [
    { term: 'Termoquímica', definition: 'Rama que estudia el calor intercambiado en las reacciones químicas.' },
    { term: 'Reacción exotérmica', definition: 'Reacción que libera calor (ΔH < 0).' },
    { term: 'Reacción endotérmica', definition: 'Reacción que absorbe calor (ΔH > 0).' },
    { term: 'Entalpía (H)', definition: 'Medida de la energía térmica de un sistema.' },
    { term: 'Ley de los gases ideales', definition: 'PV = nRT.' },
    { term: 'Ley de Boyle', definition: 'A temperatura constante, P₁V₁ = P₂V₂.' },
  ],
  workedExample: {
    statement: 'Un gas ocupa un volumen de 2 L a 1 atm. Si la presión aumenta a 2 atm (temperatura constante), ¿cuál es el nuevo volumen?',
    steps: [
      'Usamos la Ley de Boyle: P₁V₁ = P₂V₂.',
      '1 atm × 2 L = 2 atm × V₂.',
      'V₂ = (1 × 2) / 2 = 1 L.',
    ],
    result: 'El nuevo volumen es 1 L (a mayor presión, menor volumen).',
  },
  summary: [
    'Termoquímica: calor en reacciones químicas.',
    'Exotérmica: libera calor (ΔH < 0).',
    'Endotérmica: absorbe calor (ΔH > 0).',
    'Gases ideales: PV = nRT.',
    'Ley de Boyle: P₁V₁ = P₂V₂.',
    'Temperatura en kelvin: K = °C + 273.',
  ],
  questionIds: ['nat-l9-q1', 'nat-l9-q2', 'nat-l9-q3', 'nat-l9-q4', 'nat-l9-q5', 'nat-l9-q6', 'nat-l9-q7', 'nat-l9-q8'],
  reviewTips: [
    'Diferencia exotérmica (libera calor) de endotérmica (absorbe calor).',
    'Recuerda convertir la temperatura a kelvin antes de usar las leyes de los gases.',
  ],
};

