export default {
  global: {
    Name: 'Cosecha mecanizada y de precisión de cultivos agrícolas',
    Description:
      'El componente formativo aborda la planeación, ejecución y supervisión de la cosecha de cultivos agrícolas mediante el uso de maquinaria, equipos y herramientas de agricultura de precisión. Asimismo, contempla los criterios técnicos para determinar el momento adecuado de recolección, el manejo del producto cosechado, la evaluación del rendimiento y las pérdidas, la identificación de fallas y la implementación de acciones de mejora, considerando la seguridad y la sostenibilidad de los procesos agrícolas.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.svg',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.svg',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Fenología y características de los cultivos para la cosecha',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Fenología y fisiología de los cultivos',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Ciclo vegetativo y características del producto agrícola',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Índices y criterios de madurez',
            hash: 't_1_3',
          },
        ],
      },

      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Planeación y diagnóstico de la cosecha',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Diagnóstico del cultivo y del área de cosecha',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Métodos y técnicas de diagnóstico',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Criterios técnicos para planear la cosecha',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Tipos de cosecha',
            hash: 't_2_4',
          },
          {
            numero: '2.5',
            titulo: 'Métodos y sistemas de cosecha',
            hash: 't_2_5',
          },
          {
            numero: '2.6',
            titulo:
              'Criterios para seleccionar el tipo y el sistema de cosecha',
            hash: 't_2_6',
          },
          {
            numero: '2.7',
            titulo: 'Muestreo del cultivo',
            hash: 't_2_7',
          },
          {
            numero: '2.8',
            titulo: 'Determinación del momento de cosecha',
            hash: 't_2_8',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Maquinaria y equipos para la cosecha agrícola',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Tipos y características de máquinas y equipos',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Sistemas y funcionamiento de los equipos de cosecha',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Calibración y ajustes de maquinaria',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Interpretación de manuales técnicos',
            hash: 't_3_4',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Agricultura de precisión aplicada a la cosecha',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Sensores y sistemas de posicionamiento GNSS',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Configuración de equipos y software',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Monitores de rendimiento y recolección de datos',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Mapas de rendimiento y archivos de trabajo',
            hash: 't_4_4',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Ejecución de la cosecha mecanizada',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Operación de maquinaria y equipos',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Procedimientos y criterios técnicos de recolección',
            hash: 't_5_2',
          },
          {
            numero: '5.3',
            titulo: 'Acopio y manejo del producto cosechado',
            hash: 't_5_3',
          },
          {
            numero: '5.4',
            titulo: 'Manejo ambiental y disposición de residuos de cosecha',
            hash: 't_5_4',
          },
        ],
      },
      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo: 'Seguridad y salud en el trabajo durante la cosecha',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo: 'Normativa de seguridad y salud en el trabajo',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo: 'Identificación de riesgos y medidas preventivas',
            hash: 't_6_2',
          },
          {
            numero: '6.3',
            titulo: 'Elementos de protección personal',
            hash: 't_6_3',
          },
        ],
      },
      {
        nombreRuta: 'tema7',
        numero: '7',
        titulo: 'Evaluación y supervisión de la cosecha mecanizada',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '7.1',
            titulo: 'Parámetros de evaluación de la cosecha',
            hash: 't_7_1',
          },
          {
            numero: '7.2',
            titulo: 'Calidad y rendimiento de la cosecha',
            hash: 't_7_2',
          },
          {
            numero: '7.3',
            titulo: 'Identificación y cuantificación de pérdidas',
            hash: 't_7_3',
          },
          {
            numero: '7.4',
            titulo: 'Fallas durante la cosecha y procedimientos correctivos',
            hash: 't_7_4',
          },
        ],
      },
      {
        nombreRuta: 'tema8',
        numero: '8',
        titulo: 'Acciones de mejora en el proceso de cosecha',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '8.1',
            titulo: 'Elaboración de informes de cosecha',
            hash: 't_8_1',
          },
          {
            numero: '8.2',
            titulo:
              'Análisis de resultados e identificación de oportunidades de mejora',
            hash: 't_8_2',
          },
          {
            numero: '8.3',
            titulo: 'Acciones y ciclos de mejora',
            hash: 't_8_3',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/722105_CF16_CFA.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Acopio',
      significado:
        'actividad de recepción, recolección y almacenamiento temporal de los productos agrícolas después de la cosecha, procurando conservar su calidad y evitar pérdidas.',
    },
    {
      termino: 'Agricultura de precisión',
      significado:
        'enfoque de gestión agrícola que utiliza tecnologías digitales, sensores y sistemas de posicionamiento para recopilar y analizar información y optimizar las labores del cultivo.',
    },
    {
      termino: 'Calibración',
      significado:
        'procedimiento mediante el cual se verifican y establecen los parámetros de funcionamiento de una máquina o equipo, de acuerdo con las especificaciones técnicas.',
    },
    {
      termino: 'Cosecha mecanizada',
      significado:
        'recolección de productos agrícolas mediante maquinaria especializada que realiza una o varias operaciones, como corte, extracción, trilla, separación y limpieza.',
    },
    {
      termino: 'Fenología',
      significado:
        'estudio de las etapas y cambios que experimentan las plantas durante su ciclo de desarrollo, en relación con las condiciones ambientales.',
    },
    {
      termino: 'GNSS (Sistema Global de Navegación por Satélite)',
      significado:
        'sistema que utiliza señales de satélites para determinar la ubicación geográfica de equipos, vehículos y otros elementos en la superficie terrestre.',
    },
    {
      termino: 'Índice de madurez',
      significado:
        'parámetro o conjunto de características físicas, químicas y fisiológicas que permiten determinar el grado de desarrollo de un producto agrícola y establecer el momento adecuado para su cosecha.',
    },
    {
      termino: 'Monitor de rendimiento',
      significado:
        'dispositivo instalado en determinadas máquinas cosechadoras que registra información sobre la cantidad de producto recolectado y, mediante su integración con sistemas de posicionamiento, su ubicación en el lote.',
    },
    {
      termino: 'Muestreo',
      significado:
        'procedimiento de selección y evaluación de una parte representativa del cultivo para obtener información sobre su estado, madurez, características y rendimiento.',
    },
    {
      termino: 'PHVA',
      significado:
        'ciclo de mejora continua compuesto por cuatro etapas: planear, hacer, verificar y actuar, utilizado para organizar, evaluar y optimizar los procesos.',
    },
    {
      termino: 'Rendimiento agrícola',
      significado:
        'cantidad de producto obtenido en una superficie determinada, generalmente expresada en kilogramos por hectárea (kg/ha) o toneladas por hectárea (t/ha).',
    },
    {
      termino: 'Sensor',
      significado:
        'dispositivo que detecta y registra variables físicas o condiciones del entorno, como humedad, velocidad, flujo de producto y rendimiento, para proporcionar información durante las labores agrícolas.',
    },
    {
      termino: 'Sistema de cosecha',
      significado:
        'forma en que se organizan y ejecutan las operaciones de recolección, de acuerdo con las características del cultivo y los procedimientos establecidos.',
    },
    {
      termino: 'Trilla',
      significado:
        'operación que permite separar los granos de las espigas, vainas u otras estructuras vegetales mediante mecanismos de impacto, fricción o compresión.',
    },
  ],
  referencias: [
    {
      referencia:
        'Adamchuk, V. I., Dobermann, A., & Ping, J. (2012). Listening to the story told by yield maps. University of Nebraska–Lincoln Extension.',
      link: 'https://extensionpubs.unl.edu/publication/ec704/listening-to-the-story-told-by-yield-maps',
    },
    {
      referencia:
        'Bumgarner, N. R., & Kleinhenz, M. D. (2012). Using °Brix as an indicator of vegetable quality: A summary of the measurement method. The Ohio State University Extension.',
      link: 'https://bpb-us-w2.wpmucdn.com/u.osu.edu/dist/9/24091/files/2015/10/HYG_1652_12_0-1g7o5lq.pdf',
    },
    {
      referencia:
        'Casady, W., Pfost, D., Ellis, C., & Shannon, K. (s. f.). Precision agriculture: Yield monitors. University of Missouri.',
    },
    {
      referencia:
        'Congreso de la República de Colombia. (2012). Ley 1562 de 2012.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=48365',
    },
    {
      referencia:
        'Deming, W. E. (1986). Out of the crisis. Massachusetts Institute of Technology, Center for Advanced Engineering Study.',
    },
    {
      referencia:
        'Franzen, D. W., Casey, F. X. M., & Derby, N. (2023). Site-specific farming: Yield mapping and use of yield map data (SF1176-3). North Dakota State University.',
    },
    {
      referencia:
        'Ministerio de Trabajo y Seguridad Social. (1979). Resolución 2400 de 1979.',
      link: 'https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=53565',
    },
    {
      referencia: 'Ministerio del Trabajo. (2019). Resolución 0312 de 2019.',
      link: 'https://www.mintrabajo.gov.co/documents/20147/59995826/Resolucion+0312-2019-+Estandares+minimos+del+Sistema+de+la+Seguridad+y+Salud.pdf',
    },
    {
      referencia:
        'Organización de las Naciones Unidas para la Alimentación y la Agricultura. (s. f.). Cosecha. Mecanización agrícola sostenible.',
    },
    {
      referencia:
        'Presidencia de la Republica de Colombia. (2015). Decreto 1072 de 2015.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=72173',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Diana Rocío Possos Beltrán',
          cargo: 'Responsable de línea de producción ',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Álvaro Puentes Molina',
          cargo: 'Instructor técnico',
          centro: 'Centro Agropecuario La Granja - Regional Tolima',
        },
        {
          nombre: 'Viviana Esperanza Herrera Quiñonez',
          cargo: 'Evaluadora instruccional',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Jose Yobani Penagos Mora',
          cargo: 'Diseñador de contenidos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Francisco José Vásquez Suárez',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Gilberto Junior Rodríguez Rodríguez',
          cargo: 'Animador y productor multimedia',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Jorge Eduardo Rueda Peña',
          cargo: 'Evaluador de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Javier Mauricio Oviedo',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
