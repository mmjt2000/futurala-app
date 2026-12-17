import type { Lesson } from '../../../types';

export const socialesL6: Lesson = {
  id: 'soc-l6',
  subjectId: 'ciencias-sociales',
  grade: '4to',
  order: 6,
  title: 'Economía y recursos de la República Dominicana',
  objective: 'Conocer los principales sectores económicos y los recursos naturales y productivos de la República Dominicana.',
  explanation: [
    'La economía dominicana se divide en tres sectores: primario (agricultura, ganadería, pesca, minería), secundario (industria, manufactura) y terciario (servicios, turismo, comercio).',
    'La agricultura produce caña de azúcar, arroz, café, cacao, tabaco y frutas.',
    'El turismo es una de las principales fuentes de divisas del país, especialmente en zonas como Punta Cana, Puerto Plata y Samaná.',
    'Las remesas que envían los dominicanos en el exterior son una fuente importante de ingresos.',
    'La República Dominicana tiene recursos minerales como oro, plata, níquel y bauxita.',
    'Las zonas francas industriales generan empleo y exportaciones.',
    'El comercio y los servicios financieros también son parte del sector terciario.',
  ],
  keyConcepts: [
    { term: 'Sector primario', definition: 'Actividades que extraen recursos naturales (agricultura, minería).' },
    { term: 'Sector secundario', definition: 'Actividades que transforman materias primas (industria).' },
    { term: 'Sector terciario', definition: 'Actividades de servicios (turismo, comercio, banca).' },
    { term: 'Remesas', definition: 'Dinero que envían los dominicanos residentes en el exterior.' },
    { term: 'Zonas francas', definition: 'Áreas industriales con incentivos fiscales para la exportación.' },
  ],
  workedExample: {
    statement: '¿Por qué el turismo es importante para la economía dominicana?',
    steps: [
      'El turismo genera divisas (moneda extranjera).',
      'Crea empleos directos e indirectos.',
      'Impulsa sectores como transporte, hotelería y comercio.',
    ],
    result: 'Porque genera divisas, empleos y dinamiza otros sectores económicos.',
  },
  summary: [
    'Tres sectores: primario, secundario, terciario.',
    'Agricultura: caña, arroz, café, cacao.',
    'Turismo: principal fuente de divisas.',
    'Remesas: ingresos del exterior.',
    'Minería: oro, plata, níquel, bauxita.',
  ],
  questionIds: ['soc-l6-q1', 'soc-l6-q2', 'soc-l6-q3', 'soc-l6-q4', 'soc-l6-q5'],
  reviewTips: [
    'Clasifica actividades económicas en sectores.',
    'Identifica productos agrícolas de tu región.',
  ],
};
