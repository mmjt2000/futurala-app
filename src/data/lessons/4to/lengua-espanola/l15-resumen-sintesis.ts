import type { Lesson } from '../../../types';

export const lenL15: Lesson = {
  id: 'len-l15',
  subjectId: 'lengua-espanola',
  grade: '4to',
  order: 15,
  title: 'El resumen y la síntesis de textos',
  objective: 'Elaborar resúmenes y síntesis de textos, identificando las ideas principales y usando un lenguaje claro y conciso.',
  explanation: [
    'El resumen es un texto breve que recoge las ideas principales de otro texto, sin opiniones ni añadidos.',
    'La síntesis es un texto que integra las ideas principales de varios textos o fuentes.',
    'Pasos para resumir: leer atentamente, subrayar ideas principales, eliminar detalles, redactar con tus propias palabras.',
    'Un buen resumen debe ser breve (aproximadamente 1/4 del texto original), claro y fiel al original.',
    'No se deben incluir opiniones personales ni ejemplos que no estén en el texto.',
    'Se pueden usar conectores como "en resumen", "en conclusión", "el texto trata de".',
    'La síntesis requiere comparar y contrastar ideas de varias fuentes.',
  ],
  keyConcepts: [
    { term: 'Resumen', definition: 'Texto breve con las ideas principales de otro texto.' },
    { term: 'Síntesis', definition: 'Texto que integra ideas principales de varias fuentes.' },
    { term: 'Idea principal', definition: 'Mensaje central del texto.' },
    { term: 'Paráfrasis', definition: 'Expresar con palabras propias lo que dice otro texto.' },
    { term: 'Concisión', definition: 'Expresar mucho con pocas palabras.' },
  ],
  workedExample: {
    statement: 'Resume en una oración: "La lectura diaria mejora el vocabulario, desarrolla la imaginación y amplía los conocimientos."',
    steps: [
      'La idea principal es que la lectura diaria tiene múltiples beneficios.',
      'Redactamos con palabras propias y de forma breve.',
    ],
    result: '"La lectura diaria aporta beneficios al vocabulario, la imaginación y los conocimientos."',
  },
  summary: [
    'Resumen: ideas principales de un texto.',
    'Síntesis: integra ideas de varias fuentes.',
    'Pasos: leer, subrayar, eliminar detalles, redactar.',
    'Breve, claro y fiel al original.',
    'Sin opiniones personales.',
  ],
  questionIds: ['len-l15-q1', 'len-l15-q2', 'len-l15-q3', 'len-l15-q4', 'len-l15-q5'],
  reviewTips: [
    'Practica resumiendo párrafos cortos.',
    'Compara un resumen y una síntesis de un mismo tema.',
  ],
};