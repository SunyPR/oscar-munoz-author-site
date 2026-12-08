export const SITE = {
  author: 'Óscar Muñoz',
  title: 'Óscar Muñoz — Escritor, articulista y promotor cultural',
  description:
    'Archivo centralizado de ensayos, crónicas musicales, narrativa y columnas de opinión de Óscar Muñoz en Soma (Yucatán Cultura) y La Jornada Maya. Talleres, conferencias y colaboraciones.',
  location: 'Mérida, Yucatán',
  contactEmail: 'oscarmunozglez@gmail.com',
  isPlaceholderEmail: false,
  publications: [
    {
      name: 'Soma · Yucatán Cultura',
      url: 'https://yucatancultura.com/author/oscar-munoz/',
      description: 'Ficción, narrativa breve, crónicas musicales, melomanía y ensayos culturales.',
    },
    {
      name: 'La Jornada Maya · Opinión',
      url: 'https://www.lajornadamaya.mx/opinion',
      description: 'Columnas sobre lectura, educación, arte, Filey, historia e inteligencia artificial.',
    },
  ],
  awards: [
    {
      year: '1983',
      title: 'Premio Nacional de Literatura para Niños Antoniorrobles',
      institution: 'International Board on Books for Young People, Sección México',
    },
    {
      year: '1980',
      title: '1.er lugar · Concurso de Cuento Brevísimo',
      institution: 'Revista El Cuento',
    },
    {
      year: 'Destacado',
      title: 'Reconocimiento del Banco del Libro de Venezuela',
      institution: 'Por su obra infantil y juvenil (La cola de las lagartijas / La culebra ratonera)',
    },
  ],
  education: [
    'Lengua y Literatura Españolas en la Escuela Normal Superior de México.',
    'Cursos de lingüística, análisis literario y redacción con catedráticos de El Colegio de México.',
    'Talleres de literatura infantil impartidos por el escritor Felipe Garrido.',
  ],
  culturalWork: [
    'Colaborador habitual en La Jornada Maya (Opinión) y Revista Soma (Yucatán Cultura).',
    'Colaborador de la sección Artes y letras de Diario de Yucatán (2007–2008), con reseñas sobre artes visuales y exposiciones del Macay.',
    'Colaborador de Algarabía para niños desde la edición 29 hasta la 35.',
    'Proyectos de fomento a la lectura y las letras con la Secretaría de la Cultura y las Artes de Yucatán (SEDECULTA).',
    'Propuestas interactivas de divulgación literaria y prehispánica para infancias en torno al Popol Vuh y los códices.',
    'Cobertura cultural y participación en torno a la Feria Internacional de la Lectura Yucatán (Filey).',
  ],
  inquiries: [
    {
      id: 'taller',
      label: 'Taller literario o de lectura',
      short: 'Talleres',
      description: 'Talleres de creación narrativa, lectura crítica o literatura infantil para escuelas, ferias y centros culturales.',
      subject: 'Solicitud de taller con Óscar Muñoz',
      body: 'Hola, Óscar:\n\nTe escribo para invitarte a impartir un taller.\n\n- Institución o proyecto:\n- Ciudad / modalidad (presencial o en línea):\n- Fechas tentativas:\n- Público objetivo:\n\nQuedo atento a tu respuesta.',
    },
    {
      id: 'conferencia',
      label: 'Conferencia, charla o mesa',
      short: 'Conferencias',
      description: 'Charlas sobre lectura, cultura contemporánea, educación, literatura e inteligencia artificial, o música y narrativa.',
      subject: 'Invitación a conferencia o charla — Óscar Muñoz',
      body: 'Hola, Óscar:\n\nNos gustaría invitarte a participar en una charla o conferencia.\n\n- Evento o institución:\n- Tema de interés:\n- Fecha y sede:\n\nSerá un gusto conversar los detalles.',
    },
    {
      id: 'colaboracion',
      label: 'Colaboración editorial',
      short: 'Colaboraciones',
      description: 'Prólogos, artículos por encargo, jurados literarios o proyectos culturales.',
      subject: 'Propuesta de colaboración editorial — Óscar Muñoz',
      body: 'Hola, Óscar:\n\nMe pongo en contacto contigo por una colaboración editorial.\n\n- Medio o proyecto:\n- Propuesta:\n- Plazo estimado:\n\nSaludos cordiales.',
    },
    {
      id: 'entrevista',
      label: 'Entrevista o semblanza',
      short: 'Entrevista',
      description: 'Entrevistas para prensa escrita, radio, pódcast, revistas digitales o medios culturales.',
      subject: 'Solicitud de entrevista — Óscar Muñoz',
      body: 'Hola, Óscar:\n\nTe escribo para solicitar una entrevista.\n\n- Medio, programa o proyecto:\n- Formato (escrita, audio, video o presencial):\n- Tema principal:\n- Fecha o plazo sugerido:\n\nQuedo atento a tu respuesta.',
    },
  ],
  interviews: [
    {
      title: 'Así cuentan y juegan en el Sur y los Altos de Jalisco',
      outlet: 'Ciudad Olinka',
      interviewer: 'Adrián Montiel González',
      date: '2023-01-23',
      dateLabel: '23 de enero de 2023',
      url: 'https://ciudadolinka.com/2023/01/23/asi-cuentan-y-juegan-en-el-sur-y-los-altos-de-jalisco/',
      imageUrl: 'https://ciudadolinka.com/wp-content/uploads/2023/01/Portales-de-la-Plaza-de-Acatic-Jalisco.jpeg',
      imageAlt: 'Portales de la Plaza de Acatic, Jalisco',
      summary:
        'Conversación sobre su labor de recopilación de narrativa y lírica popular en las regiones Sur y Altos de Jalisco junto al programa editorial de Conafe —que dio origen a los libros Así cuentan y juegan en el Sur de Jalisco y Así cuentan y juegan en los Altos de Jalisco— y el rescate de la tradición oral.',
      quote:
        '“Habíamos identificado una región muy rica de esta narrativa y lírica en los Altos de Jalisco, una región cultural que, como la Huasteca, tiene una tradición que iba más allá de la frontera jalisciense y abarcaba a otros estados vecinos.”',
      topics: ['Tradición oral', 'Conafe', 'Literatura infantil'],
    },
  ],
} as const;
