import type { Lesson } from '../types';
import { lenL1 } from './4to/lengua-espanola/l1-comprension';
import { mateL1 } from './4to/matematica/l1-numeros';
import { socialesL1 } from './4to/ciencias-sociales/l1-historia-rd';
import { cienciasL1 } from './4to/ciencias-naturaleza/l1-celula';
import { lenL2 } from './4to/lengua-espanola/l2-gramatica';
import { mateL2 } from './4to/matematica/l2-geometria';
import { socialesL2 } from './4to/ciencias-sociales/l2-geografia-rd';
import { cienciasL2 } from './4to/ciencias-naturaleza/l2-materia-energia';
import { lenL3 } from './4to/lengua-espanola/l3-ortografia';
import { lenL4 } from './4to/lengua-espanola/l4-textos';
import { mateL3 } from './4to/matematica/l3-ecuaciones';
import { mateL4 } from './4to/matematica/l4-proporcionalidad';
import { socialesL3 } from './4to/ciencias-sociales/l3-edad-media-moderna';
import { socialesL4 } from './4to/ciencias-sociales/l4-democracia';
import { cienciasL3 } from './4to/ciencias-naturaleza/l3-biologia-celula';
import { cienciasL4 } from './4to/ciencias-naturaleza/l4-quimica-atomos';
import { mateL5 } from './4to/matematica/l5-estadistica';
import { mateL6 } from './4to/matematica/l6-funciones-patrones';
import { mateL7 } from './4to/matematica/l7-numeros-enteros';
import { mateL8 } from './4to/matematica/l8-trigonometria';
import { mateL9 } from './4to/matematica/l9-geometria-analitica';
import { cienciasL5 } from './4to/ciencias-naturaleza/l5-sistemas-cuerpo';
import { cienciasL6 } from './4to/ciencias-naturaleza/l6-ecosistemas';
import { cienciasL7 } from './4to/ciencias-naturaleza/l7-fuerza-movimiento';
import { cienciasL8 } from './4to/ciencias-naturaleza/l8-quimica-organica';
import { cienciasL9 } from './4to/ciencias-naturaleza/l9-termoquimica-gases';
import { socialesL5 } from './4to/ciencias-sociales/l5-independencia';
import { socialesL6 } from './4to/ciencias-sociales/l6-economia-rd';
import { socialesL7 } from './4to/ciencias-sociales/l7-geografia-mundial';
import { socialesL8 } from './4to/ciencias-sociales/l8-historia-siglo-xx';
import { socialesL9 } from './4to/ciencias-sociales/l9-era-trujillo';
import { lenL5 } from './4to/lengua-espanola/l5-figuras-literarias';
import { lenL6 } from './4to/lengua-espanola/l6-redaccion';
import { lenL7 } from './4to/lengua-espanola/l7-literatura';
import { lenL8 } from './4to/lengua-espanola/l8-generos-textuales';
import { lenL9 } from './4to/lengua-espanola/l9-poesia-novela';
import { mateL10 } from './4to/matematica/l10-sistemas-ecuaciones';
import { cienciasL10 } from './4to/ciencias-naturaleza/l10-genetica';
import { socialesL10 } from './4to/ciencias-sociales/l10-guerra-abril-balaguer';
import { lenL10 } from './4to/lengua-espanola/l10-teatro-discurso';
import { mateL11 } from './4to/matematica/l11-ecuaciones-cuadraticas';
import { cienciasL11 } from './4to/ciencias-naturaleza/l11-evolucion';
import { socialesL11 } from './4to/ciencias-sociales/l11-geografia-humana';
import { lenL11 } from './4to/lengua-espanola/l11-discurso-agradecimiento';
import { mateL12 } from './4to/matematica/l12-numeros-complejos';
import { cienciasL12 } from './4to/ciencias-naturaleza/l12-biomoleculas';
import { socialesL12 } from './4to/ciencias-sociales/l12-identidad-cultural';
import { lenL12 } from './4to/lengua-espanola/l12-carta-formal';
import { mateL13 } from './4to/matematica/l13-medidas-dispersion';
import { cienciasL13 } from './4to/ciencias-naturaleza/l13-endocrino-nervioso';
import { socialesL13 } from './4to/ciencias-sociales/l13-derechos-humanos';
import { lenL13 } from './4to/lengua-espanola/l13-argumentacion';
import { mateL14 } from './4to/matematica/l14-exponenciales-logaritmos';
import { cienciasL14 } from './4to/ciencias-naturaleza/l14-optica';
import { socialesL14 } from './4to/ciencias-sociales/l14-globalizacion';
import { lenL14 } from './4to/lengua-espanola/l14-novela-cuento';
import { mateL15 } from './4to/matematica/l15-probabilidad-compuestos';
import { cienciasL15 } from './4to/ciencias-naturaleza/l15-inmunologico';
import { socialesL15 } from './4to/ciencias-sociales/l15-revolucion-industrial';
import { lenL15 } from './4to/lengua-espanola/l15-resumen-sintesis';

export const ALL_LESSONS: Lesson[] = [
  lenL1, lenL2, lenL3, lenL4, lenL5, lenL6, lenL7, lenL8, lenL9, lenL10, lenL11, lenL12, lenL13, lenL14,
  mateL1, mateL2, mateL3, mateL4, mateL5, mateL6, mateL7, mateL8, mateL9, mateL10,  mateL11, mateL12, mateL13, mateL14,
  socialesL1, socialesL2, socialesL3, socialesL4, socialesL5, socialesL6, socialesL7, socialesL8, socialesL9, socialesL10, socialesL11, socialesL12, socialesL13, socialesL14,
  cienciasL1, cienciasL2, cienciasL3, cienciasL4, cienciasL5, cienciasL6, cienciasL7, cienciasL8, cienciasL9, cienciasL10, cienciasL11, cienciasL12, cienciasL13, cienciasL14, 
  mateL15,
  cienciasL15,
  socialesL15,
  lenL15,
  
];

export function getLessonsBySubject(subjectId: string, grade?: string): Lesson[] {
  return ALL_LESSONS
    .filter((l) => l.subjectId === subjectId && (!grade || l.grade === grade))
    .sort((a, b) => a.order - b.order);
}

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}








