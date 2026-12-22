<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.tema2-rv.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 2
        h1 Planeación y diagnóstico de la cosecha
      
      .bloque-texto-g.color-primario.tema2-bloque-intro.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-down")
        .bloque-texto-g__img.img-bg-02
        .bloque-texto-g__texto.p-4
          p.mb-0(data-aos="fade-down") La planeación y el diagnóstico de la cosecha son procesos fundamentales para organizar las actividades de recolección y garantizar el aprovechamiento adecuado de la producción agrícola. Antes de iniciar esta labor, es necesario identificar las condiciones del cultivo y del área destinada a la cosecha, considerando aspectos como el estado de desarrollo de las plantas, el grado de madurez del producto, la extensión del terreno y las condiciones ambientales.

      .row.justify-content-center.mb-4
        .col.col-lg-12.col-12
          .cajon.cajon.C02.color-primario.px-4.py-3
            p.mb-0(data-aos="fade-down") El diagnóstico permite recopilar y analizar información sobre el estado del cultivo, reconocer posibles dificultades y establecer las condiciones en las que se realizará la recolección. A partir de estos resultados, se definen los métodos y sistemas de cosecha, los recursos humanos y tecnológicos, la maquinaria requerida y los criterios técnicos para organizar las actividades.
      
      p.mb-0 Asimismo, la planeación contempla la selección de técnicas de muestreo y la evaluación de los índices de madurez, con el propósito de determinar el momento oportuno de cosecha. Estos procedimientos contribuyen a reducir pérdidas, conservar la calidad del producto y optimizar el uso de los recursos disponibles.

      Separador

      #t_2_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.1 Diagnóstico del cultivo y del área de cosecha

      p El diagnóstico del cultivo y del área de cosecha consiste en recopilar y analizar información sobre las condiciones de las plantas, el producto agrícola y el terreno donde se realizará la recolección. Este proceso permite establecer el estado de desarrollo del cultivo, identificar las condiciones que pueden favorecer o dificultar las labores y determinar los recursos necesarios para ejecutar la cosecha.
      p.mb-4 La evaluación debe considerar tanto las características del cultivo como las condiciones físicas y operativas del terreno. Entre los principales aspectos que se deben tener en cuenta se encuentran:

      .row.align-items-center.mb-4(data-aos="zoom-in")
        .col-auto.pe-0(style="z-index:2")
          figure
            img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t2/icono.svg' alt='')
        .col-lg-auto.col-9.titulo01.tema2-titulo-repuestos
          .p-1
            h3.mb-0.ms-3 Estado de desarrollo del cultivo

      .row.justify-content-center.mb-3
        .col-lg-6.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          LineaTiempoD.color-acento-botones.especial.mb-4
            .row(numero="1" titulo="Etapa fenológica")
              .col-12.mb-0
                p.mb-0 identificación de la fase de desarrollo en la que se encuentra el cultivo, como floración, fructificación o maduración.
            .row(numero="2" titulo="Grado de madurez")
              .col-12.mb-0
                p.mb-0 Determinación de las condiciones del producto mediante índices como color, tamaño, firmeza, humedad y contenido de sólidos solubles, según la especie. 
            .row(numero="3" titulo="Sanidad del cultivo")
              .col-12.mb-0
                p.mb-0 Identificación de la presencia de plagas, enfermedades, daños o alteraciones que puedan afectar la calidad del producto.
            .row(numero="4" titulo="Uniformidad")
              .col-12.mb-0
                p.mb-0 Evaluación de las diferencias en el crecimiento y la maduración de las plantas, para establecer si la cosecha puede realizarse de manera simultánea o requiere varias intervenciones.
            .row(numero="5" titulo="Rendimiento esperado")
              .col-12.mb-0
                p.mb-0 Estimación de la cantidad de producto que se proyecta recolectar, de acuerdo con las condiciones y características del cultivo.
        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t2/img-02.png', alt='')

      .row.align-items-center.mb-4(data-aos="zoom-in")
        .col-auto.pe-0(style="z-index:2")
          figure
            img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t2/icono.svg' alt='')
        .col-lg-auto.col-9.titulo01.tema2-titulo-repuestos
          .p-1
            h3.mb-0.ms-3 Condiciones del área de cosecha

      .BG06.BG06-cols6.px-md-5.p-lg-0.p-4.mb-4
        .row.justify-content-center.align-items-end.my-0.BG06-row
          .col-lg-4.col-md-8.col-sm-6.mb-md-4.mb-sm-4.desktop
            figure(data-aos="zoom-in")
              img(src="@/assets/curso/temas/t2/img-03.png", alt="alt")
          .col-lg-8 
            SlyderF.custom.color-acento-botones(columnas="col-lg-6 col-xl-6")
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-04.svg", alt="")
                h4.text-center Extensión y distribución del terreno
                p.text-center Identificación del área cultivada, la disposición de los surcos y la organización de las parcelas.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-05.svg", alt="")
                h4.text-center Topografía
                p.text-center Reconocimiento de pendientes, desniveles y características del relieve que puedan influir en el desplazamiento y la operación de la maquinaria.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-06.svg", alt="")
                h4.text-center Condiciones del suelo
                p.text-center Evaluación de la humedad, compactación, textura y capacidad de soporte del terreno para el tránsito de los equipos.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-07.svg", alt="")
                h4.text-center Accesibilidad
                p.text-center Identificación de caminos, entradas, salidas y vías internas que faciliten el desplazamiento de maquinaria, personal y medios de transporte.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-08.svg", alt="")
                h4.text-center Condiciones ambientales
                p.text-center Revisión de la temperatura, las precipitaciones, la humedad y otros factores climáticos que puedan afectar el desarrollo de la cosecha.

      .row.align-items-center.mb-4(data-aos="zoom-in")
        .col-auto.pe-0(style="z-index:2")
          figure
            img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t2/icono.svg' alt='')
        .col-lg-auto.col-9.titulo01.tema2-titulo-repuestos
          .p-1
            h3.mb-0.ms-3 Disponibilidad de recursos e infraestructura
      
      .row.justify-content-center.g-0.mb-4.recurso-manual-equipo.recurso-manual-equipo--cosechadora-t2
        .col-xl-7.col-12.recurso-manual-equipo__col-contenido
          .recurso-manual-equipo__cajon
            ul.lista-ul--color.recurso-manual-equipo__lista(data-aos="fade-down")
              li
                i.fas.fa-seedling
                p.mb-0 Maquinaria, equipos y herramientas para la cosecha.
              li
                i.fas.fa-seedling
                p.mb-0 Personal requerido para las actividades de operación y apoyo.
              li
                i.fas.fa-seedling
                p.mb-0 Espacios destinados al acopio temporal del producto.
              li
                i.fas.fa-seedling
                p.mb-0 Medios de transporte para trasladar la producción.
              li
                i.fas.fa-seedling
                p.mb-0 Infraestructura para el almacenamiento y la conservación, cuando se requiera.
        
        .col-xl-5.d-none.d-xl-flex.recurso-manual-equipo__col-imagen
          figure.recurso-manual-equipo__imagen.mb-0
            img(src='@/assets/curso/temas/t2/img-09.svg', alt='')
      
      .row.align-items-center.mb-4(data-aos="zoom-in")
        .col-auto.pe-0(style="z-index:2")
          figure
            img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t2/icono.svg' alt='')
        .col-lg-auto.col-9.titulo01.tema2-titulo-repuestos
          .p-1
            h3.mb-0.ms-3 Importancia del diagnóstico para la cosecha

      .row.justify-content-center.g-0.mb-4.recurso-manual-equipo.recurso-manual-equipo--alternativo-t2
        .col-xl-5.d-none.d-xl-flex.recurso-manual-equipo__col-imagen
          figure.recurso-manual-equipo__imagen.mb-0
            img(src='@/assets/curso/temas/t2/img-10.svg', alt='')

        .col-xl-7.col-12.recurso-manual-equipo__col-contenido
          .recurso-manual-equipo__cajon
            ul.lista-ul--color.recurso-manual-equipo__lista(data-aos="fade-down")
              li
                i.fas.fa-seedling
                p.mb-0 Establecer la viabilidad de realizar una cosecha manual, mecanizada o combinada.
              li
                i.fas.fa-seedling
                p.mb-0 Identificar las necesidades de maquinaria y equipos.
              li
                i.fas.fa-seedling
                p.mb-0 Determinar las rutas de desplazamiento y los accesos al área cultivada.
              li
                i.fas.fa-seedling
                p.mb-0 Estimar los recursos humanos y logísticos necesarios.
              li
                i.fas.fa-seedling
                p.mb-0 Prever dificultades que puedan generar pérdidas o afectar la calidad del producto.
              li
                i.fas.fa-seedling
                p.mb-0 Organizar las actividades de recolección de acuerdo con las condiciones del cultivo.

      p.mb-0 En consecuencia, el diagnóstico constituye una herramienta para tomar decisiones técnicas antes de iniciar la cosecha. Su aplicación favorece la organización de las labores, el aprovechamiento de los recursos y la reducción de riesgos y pérdidas durante la recolección.

      Separador

      #t_2_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.2 Métodos y técnicas de diagnóstico

      p.mb-4 El diagnóstico del cultivo y del área de cosecha requiere la aplicación de métodos y técnicas que permitan recopilar información, evaluar las condiciones de producción e identificar los factores que pueden influir en las actividades de recolección. Estos procedimientos facilitan la toma de decisiones sobre el momento de cosecha, la selección de maquinaria y equipos, la organización de las labores y el aprovechamiento de la producción.

      .row.justify-content-center.align-items-stretch.mb-4.g-3
        .col-lg-1.d-none.d-lg-flex.align-items-center.justify-content-center
          figure.recurso-valores-icono
            img(src='@/assets/curso/temas/t2/img-11.svg', alt='')

        .col-lg-11.col-12
          .recurso-valores-texto
            p.mb-0(data-aos="fade-down") Los métodos de diagnóstico corresponden a los procedimientos utilizados para obtener y analizar información del cultivo y del terreno. Las técnicas, por su parte, son las herramientas y actividades específicas que permiten recopilar los datos necesarios para realizar dicha evaluación.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Entre los métodos utilizados en el diagnóstico agrícola se encuentran:

      SlyderB.tema2-slyder.mb-4(:datos="datosSlyder2")

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Para aplicar los métodos anteriores se utilizan diferentes técnicas, entre las que se destacan:

      LineaTiempoE.linea-tiempo-e--cf16.mt-4.mb-4
        .row(titulo="1")
          .col-12
            .row.align-items-start
              .col-auto
                figure
                  img(src="@/assets/curso/temas/t2/img-17.svg" style="width: 129px")
              .col-lg-9
                p
                  h4 Recorridos de campo
                p.mb-0 Permiten examinar el cultivo en diferentes sectores del terreno e identificar variaciones en su desarrollo, madurez y estado sanitario.
        .row(titulo="2")
          .col-12
            .row.align-items-start
              .col-auto
                figure
                  img(src="@/assets/curso/temas/t2/img-18.svg" style="width: 129px")
              .col-lg-9
                p
                  h4 Observación de características físicas
                p.mb-0 Consiste en evaluar aspectos como color, tamaño, forma, firmeza, uniformidad y presencia de daños en el producto agrícola.
        .row(titulo="3")
          .col-12
            .row.align-items-start
              .col-auto
                figure
                  img(src="@/assets/curso/temas/t2/img-19.svg" style="width: 129px")
              .col-lg-9
                p
                  h4 Medición de variables
                p.mb-0 Comprende la toma de datos relacionados con altura de las plantas, humedad del suelo o del producto, temperatura y otras características relevantes para la cosecha.
        .row(titulo="4")
          .col-12
            .row.align-items-start
              .col-auto
                figure
                  img(src="@/assets/curso/temas/t2/img-20.svg" style="width: 129px")
              .col-lg-9
                p
                  h4 Pruebas de madurez
                p.mb-0 Permiten determinar el estado de desarrollo del producto mediante indicadores específicos para cada cultivo, como coloración, firmeza, contenido de humedad o sólidos solubles.
        .row(titulo="5")
          .col-12
            .row.align-items-start
              .col-auto
                figure
                  img(src="@/assets/curso/temas/t2/img-21.svg" style="width: 129px")
              .col-lg-9
                p
                  h4 Registro fotográfico y georreferenciación
                p.mb-0 Facilita documentar las condiciones del cultivo y asociar la información recopilada con ubicaciones específicas dentro del terreno.
        .row(titulo="6")
          .col-12
            .row.align-items-start
              .col-auto
                figure
                  img(src="@/assets/curso/temas/t2/img-22.svg" style="width: 129px")
              .col-lg-9
                p
                  h4 Uso de instrumentos y dispositivos
                p.mb-0 Incluye herramientas como cintas métricas, balanzas, medidores de humedad, refractómetros y sensores, según las variables que se requiera evaluar.

      p.mb-4 La información recopilada puede organizarse en diferentes categorías para facilitar su interpretación:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 2.
            span Categorías para el análisis del diagnóstico
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Categoría
                  th(data-aos="fade-down") Aspectos por evaluar
              tbody
                tr
                  td(data-aos="fade-down") Agronómica
                  td(data-aos="fade-down") Estado fenológico, madurez, uniformidad, vigor y sanidad del cultivo.
                tr
                  td(data-aos="fade-down") Física
                  td(data-aos="fade-down") Características del terreno, topografía, humedad y condiciones del suelo.
                tr
                  td(data-aos="fade-down") Productiva
                  td(data-aos="fade-down") Rendimiento esperado, cantidad y calidad del producto.
                tr
                  td(data-aos="fade-down") Operativa
                  td(data-aos="fade-down") Accesibilidad, disponibilidad de maquinaria, equipos y personal.
                tr
                  td(data-aos="fade-down") Ambiental
                  td(data-aos="fade-down") Temperatura, precipitaciones, humedad y condiciones climáticas.

      p.mb-4 Una vez recopilada la información, es necesario organizarla y analizarla para identificar las condiciones que pueden afectar la cosecha. Este proceso comprende:

      .row.justify-content-center.mb-3
        .col-lg-6.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          LineaTiempoD.color-acento-botones.especial.mb-4
            .row(numero="1" titulo="Organización de los datos")
              .col-12.mb-0
                p.mb-0 Clasificación de la información obtenida mediante recorridos, mediciones, muestreos y registros.
            .row(numero="2" titulo="Identificación de variaciones")
              .col-12.mb-0
                p.mb-0 Reconocimiento de diferencias en el desarrollo, la madurez y las condiciones del cultivo entre los sectores del terreno.
            .row(numero="3" titulo="Comparación con parámetros técnicos")
              .col-12.mb-0
                p.mb-0 Contraste de los resultados con los índices de madurez, criterios de calidad y requerimientos propios del cultivo.
            .row(numero="4" titulo="Identificación de necesidades")
              .col-12.mb-0
                p.mb-0 Determinación de los recursos, equipos, ajustes y actividades requeridos para realizar la cosecha.
            .row(numero="5" titulo="Formulación de conclusiones")
              .col-12.mb-0
                p.mb-0 Establecimiento de las condiciones del cultivo y del área, como base para la planeación de la recolección.
        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t2/img-23.png', alt='')

      p.mb-4 Los resultados del diagnóstico permiten definir las actividades que se deben desarrollar antes y durante la recolección. Por ejemplo, si el cultivo presenta diferencias en el grado de madurez entre sectores, puede ser necesario programar varias pasadas de cosecha. Si el terreno presenta pendientes o condiciones de humedad que dificultan el tránsito, se deben considerar los ajustes operativos y la selección de maquinaria apropiada.

      .row.justify-content-center.align-items-stretch.mb-4.g-3
        .col-lg-1.d-none.d-lg-flex.align-items-center.justify-content-center
          figure.recurso-valores-icono
            img(src='@/assets/curso/temas/t2/img-24.svg', alt='')

        .col-lg-11.col-12
          .recurso-valores-texto
            p.mb-0(data-aos="fade-down") De igual manera, cuando se identifican variaciones en el rendimiento esperado o en la calidad del producto, es posible establecer medidas para organizar el personal, los equipos de recolección, el transporte y las actividades de acopio.

      p.mb-0 En consecuencia, la aplicación adecuada de métodos y técnicas de diagnóstico permite obtener información confiable para planear la cosecha, reducir la incertidumbre en la toma de decisiones y favorecer el aprovechamiento de los recursos disponibles.

      Separador

      #t_2_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.3 Criterios técnicos para planear la cosecha

      p.mb-4 La planeación de la cosecha requiere considerar diferentes criterios técnicos que permitan establecer cuándo, cómo y con qué recursos se realizará la recolección. Estos criterios se determinan a partir de las características del cultivo, las condiciones del terreno, el destino del producto y los requerimientos de las actividades de cosecha.

      .row.justify-content-center.recurso-intro-sin-img-console.recurso-imagen-cosecha.mb-4
        .col-lg-5.col-12.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-flex
          figure.mb-0
            img(src='@/assets/curso/temas/t2/img-25.png', alt='')

        .col-lg-7.col-12.order-lg-2.order-2
          p.mb-4 Una adecuada planificación permite organizar las labores, seleccionar los métodos y equipos apropiados, estimar los recursos necesarios y establecer medidas para conservar la calidad del producto y reducir las pérdidas durante la recolección.

          .cajon.cajon.C01.color-secundario.px-4.py-4.mb-4
            p.mb-0 Cada #[b especie y variedad] presenta características particulares relacionadas con su ciclo de desarrollo, comportamiento de maduración, estructura de la planta y características del producto agrícola. Estas condiciones influyen en la selección del método de cosecha, el tipo de maquinaria y los procedimientos de recolección.

          .recurso-tiempo__nota
            p.mb-0 Por ejemplo, la cosecha de cereales requiere equipos que permitan cortar, separar y recolectar los granos, mientras que algunos cultivos hortofrutícolas necesitan sistemas que reduzcan los impactos y eviten daños en los productos.

      p.mb-4 El #[b grado de madurez] es uno de los criterios principales para establecer el momento de cosecha. Su determinación se realiza mediante indicadores específicos para cada cultivo, entre ellos:

      .recurso-suelos-arenosos.recurso-suelos-arenosos--conservacion.mb-4
        .row.g-3.align-items-stretch.justify-content-center
          .col-xl-6.col-12.d-flex
            .recurso-suelos-arenosos__contenido
              ul.lista-ul--color.recurso-suelos-arenosos__lista(data-aos="fade-down")
                li
                  i.fas.fa-seedling
                  p.mb-0 Coloración del producto.
                li
                  i.fas.fa-seedling
                  p.mb-0 Tamaño y forma.
                li
                  i.fas.fa-seedling
                  p.mb-0 Firmeza y textura.
                li
                  i.fas.fa-seedling
                  p.mb-0 Contenido de humedad.
                li
                  i.fas.fa-seedling
                  p.mb-0 Contenido de sólidos solubles.
                li
                  i.fas.fa-seedling
                  p.mb-0 Facilidad de desprendimiento.
                li
                  i.fas.fa-seedling
                  p.mb-0 Tiempo transcurrido desde la floración o formación del fruto.

          .col-xl-4.d-none.d-xl-flex
            .recurso-suelos-arenosos__imagen
              figure.mb-0
                img(src='@/assets/curso/temas/t2/img-26.svg', alt='')

      p La evaluación de estos indicadores permite determinar si el producto reúne las condiciones requeridas para su recolección, de acuerdo con su destino y las características de calidad esperadas.
      p.mb-4 El #[b uso final] de la producción influye en la planificación de la cosecha, debido a que cada destino establece condiciones particulares de recolección, selección y manejo. Entre los principales destinos se encuentran:

      .desktop
        .row.mb-4.tema2-tarjetas-labranza
          .col-6.col-md-3.mb-4.mb-xl-0
            .tarjeta.tarjeta-slide.arriba.tarjeta.c01(@mouseover="indicadorTarjetaSlide = false")
              .indicador--hover(v-if="indicadorTarjetaSlide")
              .tarjeta-slide__contenedor
                .tarjeta-slide__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/img-27.png')})`}")
                .tarjeta-slide__contenido.p-auto.p-xl-5
                  h4 Consumo fresco
                  p.mb-0 Requiere productos con buena apariencia, integridad física y características de madurez adecuadas para su comercialización

          .col-6.col-md-3.mb-4.mb-xl-0
            .tarjeta.tarjeta-slide.arriba.tarjeta.c01(@mouseover="indicadorTarjetaSlide = false")
              .indicador--hover(v-if="indicadorTarjetaSlide")
              .tarjeta-slide__contenedor
                .tarjeta-slide__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/img-28.png')})`}")
                .tarjeta-slide__contenido.p-auto.p-xl-5
                  h4 Procesamiento industrial
                  p.mb-0 Puede requerir condiciones específicas de tamaño, composición, humedad y madurez, según el producto que se va a elaborar.

          .col-6.col-md-3.mb-4.mb-xl-0
            .tarjeta.tarjeta-slide.arriba.tarjeta.c01(@mouseover="indicadorTarjetaSlide = false")
              .indicador--hover(v-if="indicadorTarjetaSlide")
              .tarjeta-slide__contenedor
                .tarjeta-slide__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/img-29.png')})`}")
                .tarjeta-slide__contenido.p-auto.p-xl-5
                  h4 Almacenamiento
                  p.mb-0 Exige considerar características que favorezcan la conservación y reduzcan el deterioro durante el periodo de almacenamiento.

          .col-6.col-md-3.mb-4.mb-xl-0
            .tarjeta.tarjeta-slide.arriba.tarjeta.c01(@mouseover="indicadorTarjetaSlide = false")
              .indicador--hover(v-if="indicadorTarjetaSlide")
              .tarjeta-slide__contenedor
                .tarjeta-slide__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/img-30.png')})`}")
                .tarjeta-slide__contenido.p-auto.p-xl-5
                  h4 Producción de semillas
                  p.mb-0 Requiere recolectar productos que hayan alcanzado el desarrollo y la madurez necesarios para conservar su capacidad de germinación, según la especie.

      p.mb-4 Las #[b condiciones ambientales] y físicas del área de cultivo pueden modificar la programación y ejecución de la cosecha. Por esta razón, es necesario considerar:

      .row.mb-4.recurso-caracteristicas-cortas
        .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0
          .tarjeta-avatar.recurso-caracteristicas-cortas__item
            img(src='@/assets/curso/temas/t2/img-31.svg' alt='')
            .tarjeta.color-primario
              .p-4
                h4.text-center Temperatura
                p.text-center.mb-0 Influye en los procesos de maduración y en la conservación del producto después de la recolección.

        .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0
          .tarjeta-avatar.recurso-caracteristicas-cortas__item
            img(src='@/assets/curso/temas/t2/img-32.svg' alt='')
            .tarjeta.color-primario
              .p-4
                h4.text-center Precipitaciones
                p.text-center.mb-0 Pueden dificultar el ingreso de maquinaria, afectar las condiciones del suelo y modificar la programación de las labores.
        .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0
          .tarjeta-avatar.recurso-caracteristicas-cortas__item
            img(src='@/assets/curso/temas/t2/img-33.svg' alt='')
            .tarjeta.color-primario
              .p-4
                h4.text-center Humedad
                p.text-center.mb-0  Influye en el estado del cultivo, el contenido de humedad del producto y las condiciones de almacenamiento.
      
      .row.mb-4.recurso-caracteristicas-cortas
        .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0
          .tarjeta-avatar.recurso-caracteristicas-cortas__item
            img(src='@/assets/curso/temas/t2/img-34.svg' alt='')
            .tarjeta.color-primario
              .p-4
                h4.text-center Viento
                p.text-center.mb-0 Puede afectar la estabilidad de las plantas y las condiciones de operación de algunos equipos.

        .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0
          .tarjeta-avatar.recurso-caracteristicas-cortas__item
            img(src='@/assets/curso/temas/t2/img-35.svg' alt='')
            .tarjeta.color-primario
              .p-4
                h4.text-center Topografía
                p.text-center.mb-0 Determina las condiciones de desplazamiento y operación de la maquinaria en el terreno.

        .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0
          .tarjeta-avatar.recurso-caracteristicas-cortas__item
            img(src='@/assets/curso/temas/t2/img-36.svg' alt='')
            .tarjeta.color-primario
              .p-4
                h4.text-center Condiciones del suelo
                p.text-center.mb-0 La humedad y la capacidad de soporte deben considerarse para evitar dificultades durante el tránsito de los equipos y posibles procesos de compactación.

      p.mb-4 La #[b uniformidad] se relaciona con el grado de semejanza entre las plantas en aspectos como crecimiento, desarrollo y maduración. Este criterio permite determinar si la cosecha puede realizarse en una sola intervención o si es necesario programar varias pasadas.

      .row.justify-content-center.mb-4
        .col.col-lg-12.col-12
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") Cuando existe una maduración homogénea, es posible organizar la recolección de manera más simultánea. Por el contrario, si se presentan diferencias importantes entre plantas o sectores del terreno, se requiere ajustar la programación para recolectar el producto en el momento adecuado y evitar pérdidas por maduración insuficiente o excesiva.

      p.mb-4 La selección de maquinaria debe responder a las características del cultivo, las condiciones del terreno y el volumen de producción esperado. Para ello, se deben considerar los siguientes aspectos:

      .row.justify-content-center.g-0.mb-4.recurso-texturas-suelo
        .col-xl-5.d-none.d-xl-block.recurso-texturas-suelo__col-imagen
          figure.recurso-texturas-suelo__imagen.mb-0
            img(src='@/assets/curso/temas/t2/img-37.png', alt='')
        .col-xl-7.col-12
          .recurso-texturas-suelo__contenido
            ol.lista-ol--cuadro.recurso-texturas-suelo__lista
              li
                .lista-ol--cuadro__vineta
                  span 1
                | Tipo de cultivo y características del producto.

              li
                .lista-ol--cuadro__vineta
                  span 2
                | Capacidad de trabajo y rendimiento operativo del equipo.

              li
                .lista-ol--cuadro__vineta
                  span 3
                | Compatibilidad de los sistemas de corte, recolección y separación con el cultivo.

              li
                .lista-ol--cuadro__vineta
                  span 4
                | Condiciones de acceso y desplazamiento en el terreno.

              li
                .lista-ol--cuadro__vineta
                  span 5
                | Disponibilidad de maquinaria y accesorios.

              li
                .lista-ol--cuadro__vineta
                  span 6
                | Necesidad de calibración y ajustes antes de iniciar la operación.

              li
                .lista-ol--cuadro__vineta
                  span 7
                | Requerimientos de mantenimiento y disponibilidad de repuestos.
      
      .row.justify-content-center.mb-4
        .col.col-lg-12.col-12
          .recurso-tiempo__nota.px-4.py-2
            p.text-center.mb-0(data-aos="fade-down") La selección adecuada de los equipos contribuye a mejorar la eficiencia de la recolección y reducir los daños mecánicos y las pérdidas de producto.

      p.mb-4 La planeación debe contemplar las condiciones necesarias para mantener la calidad del producto desde la recolección hasta su destino final. Para ello, se deben establecer criterios relacionados con:

      .BG06.BG06-cols6.BG06--labores-t4.px-md-5.p-lg-0.p-4.mb-4
        .row.justify-content-center.align-items-end.my-0.BG06-row
          .col-lg-4.col-md-8.col-sm-6.mb-md-4.mb-sm-4.desktop
            figure(data-aos="zoom-in")
              img(src="@/assets/curso/temas/t2/img-38.png", alt="alt")
          .col-lg-8 
            SlyderF.custom.color-acento-botones(columnas="col-lg-4 col-xl-4")
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-39.svg", alt="")
                p.text-center Reducción de golpes, cortes, fisuras y deformaciones.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-40.svg", alt="")
                p.text-center Prevención de contaminación durante la recolección.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-41.svg", alt="")
                p.text-center Control del contenido de humedad, cuando corresponda.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-42.svg", alt="")
                p.text-center Selección de recipientes y sistemas de transporte adecuados.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-43.svg", alt="")
                p.text-center Disponibilidad de espacios para el acopio temporal.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-44.svg", alt="")
                p.text-center Condiciones de almacenamiento y conservación.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-45.svg", alt="")
                p.text-center Tiempo entre la recolección y el traslado del producto.

      p.mb-4 La planificación también requiere establecer los recursos humanos, técnicos y logísticos necesarios para desarrollar la cosecha. Entre ellos se encuentran:

      .row.justify-content-center.mb-4
        .col-12
          .recurso-herramientas-muestreo
            .recurso-herramientas-muestreo__layout
              .col-xl-7.col-12
                .recurso-herramientas-muestreo__contenido
                  ul.lista-ul--color.recurso-herramientas-muestreo__lista(data-aos="fade-down")
                    li
                      i.fas.fa-seedling
                      p.mb-0 Personal encargado de operar y supervisar la maquinaria.
                    li
                      i.fas.fa-seedling
                      p.mb-0 Equipos, herramientas y elementos de protección personal.
                    li
                      i.fas.fa-seedling
                      p.mb-0 Combustible, insumos y recursos para el mantenimiento.
                    li
                      i.fas.fa-seedling
                      p.mb-0 Medios de transporte para movilizar el producto.
                    li
                      i.fas.fa-seedling
                      p.mb-0 Espacios y elementos para el acopio.
                    li
                      i.fas.fa-seedling
                      p.mb-0 Programación de actividades y distribución del tiempo de trabajo.
              .col-xl-5.d-none.d-xl-block.recurso-herramientas-muestreo__col-imagen
                figure.recurso-herramientas-muestreo__imagen.mb-0
                  img(src='@/assets/curso/temas/t2/img-46.svg', alt='')

      p.mb-4 La disponibilidad de estos recursos permite organizar las actividades y evitar interrupciones que puedan afectar la calidad y el rendimiento de la cosecha.
      
      .row.justify-content-center.recurso-intro-sin-img-console
        .col.col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t2/img-47.png', alt='')
        .col.col-lg-7.col-12.order-lg-2.order-2
          .row.mb-0
            p.mb-4 Los criterios técnicos deben analizarse de manera conjunta, ya que una decisión relacionada con el momento de recolección puede afectar la selección de maquinaria, la organización del personal y las condiciones de conservación del producto.
            .cajon.cajon.C02.color-primario.px-4.py-4.mb-4
              p.mb-0 Por ejemplo, en un cultivo de maíz destinado a la producción de grano seco, la planificación debe considerar el grado de madurez, el contenido de humedad del grano, la uniformidad del cultivo, las condiciones del terreno y la disponibilidad de una cosechadora compatible. También es necesario organizar el transporte y el almacenamiento para evitar el deterioro del producto.
            p De esta manera, la integración de los criterios técnicos permite establecer un plan de cosecha coherente con las características del cultivo y las condiciones de producción. Su aplicación favorece el aprovechamiento de los recursos, la eficiencia de las operaciones y la obtención de productos con las condiciones de calidad requeridas.

      Separador

      #t_2_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.4 Tipos de cosecha

      p.mb-4 La cosecha agrícola puede clasificarse de acuerdo con el grado de intervención humana y el nivel de mecanización utilizado durante las actividades de recolección. Esta clasificación permite reconocer las diferentes formas de realizar la labor, desde la intervención directa de los trabajadores hasta el empleo de maquinaria especializada.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-4.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Los principales tipos de cosecha son:

      .row.align-items-center.mb-4(data-aos="zoom-in")
        .col-auto.pe-0(style="z-index:2")
          figure
            img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t2/icono.svg' alt='')
        .col-lg-auto.col-9.titulo01.tema2-titulo-repuestos
          .p-1
            h3.mb-0.ms-3 Cosecha manual

      .row.justify-content-center.mb-4
        .col-lg-7.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          .cajon.cajon.C01.color-secundario.px-4.py-3.mb-4
            p.mb-0 Se realiza mediante la intervención directa de los trabajadores, quienes utilizan las manos y herramientas sencillas para cortar, desprender, extraer, recoger o seleccionar los productos agrícolas. Este tipo de cosecha permite realizar una manipulación cuidadosa y seleccionar individualmente los productos de acuerdo con su grado de madurez y características de calidad.
          p Se utiliza principalmente en cultivos que requieren una recolección selectiva o en los que las características del producto hacen necesaria una manipulación cuidadosa. Algunos ejemplos son el café, el tomate para consumo fresco, las frutas y determinadas hortalizas.
        .col-lg-5.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t2/img-48.png', alt='')
      
      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Entre las actividades que pueden realizarse manualmente se encuentran:

      .tarjeta--container.row.mb-4.tema2-cinco-referentes
        .col-md.tarjeta.color-primario.verde-oscuro.p-5
          .row.justify-content-center.mb-4
            .col-7
              figure
                img(src='@/assets/curso/temas/t2/img-49.svg', alt='')
          p.text-center #[b Corte de tallos, hojas, frutos y otras partes aprovechables de la planta.]

        .col-md.tarjeta.color-primario.verde.p-5
          .row.justify-content-center.mb-4
            .col-7
              figure
                img(src='@/assets/curso/temas/t2/img-50.svg', alt='')
          p.text-center #[b Recolección y desprendimiento de frutos.]

        .col-md.tarjeta.color-acento-botones.cafe.p-5
          .row.justify-content-center.mb-4
            .col-7
              figure
                img(src='@/assets/curso/temas/t2/img-51.svg', alt='')
          p.text-center #[b Extracción de raíces y tubérculos.]

        .col-md.tarjeta.color-acento-contenido.naranja.p-5
          .row.justify-content-center.mb-4
            .col-7
              figure
                img(src='@/assets/curso/temas/t2/img-52.svg', alt='')
          p.text-center #[b Selección de productos según su madurez, tamaño y calidad.]

        .col-md.tarjeta.color-acento-contenido.rosa.p-5
          .row.justify-content-center.mb-4
            .col-7
              figure
                img(src='@/assets/curso/temas/t2/img-53.svg', alt='')
          p.text-center #[b Recolección y disposición del producto en recipientes o contenedores.]

      .row.align-items-center.mb-4(data-aos="zoom-in")
        .col-auto.pe-0(style="z-index:2")
          figure
            img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t2/icono.svg' alt='')
        .col-lg-auto.col-9.titulo01.tema2-titulo-repuestos
          .p-1
            h3.mb-0.ms-3 Cosecha semimecanizada

      .row.justify-content-center.recurso-intro-sin-img-console.mb-4
        .col.col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t2/img-54.png', alt='')
        .col.col-lg-7.col-12.order-lg-2.order-2
          .row.mb-0
            p.mb-4 Combina la intervención manual de los trabajadores con el uso de maquinaria, equipos o dispositivos que facilitan determinadas operaciones de recolección. En este tipo de cosecha, algunas actividades se realizan manualmente, mientras que otras cuentan con apoyo mecánico para mejorar el desplazamiento, la manipulación o el transporte del producto.
            .cajon.cajon.C02.color-primario.px-4.py-4.mb-4
              p.mb-0 Por ejemplo, en algunos cultivos de frutas, los trabajadores realizan el desprendimiento manual de los productos y utilizan plataformas, bandas transportadoras o equipos auxiliares para facilitar su movilización. También puede emplearse maquinaria para apoyar el corte o la recolección, mientras el personal desarrolla actividades de selección y acondicionamiento.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Entre las actividades que pueden realizarse manualmente se encuentran:

      .row.justify-content-center.mb-4.g-3.tema2-tarjetas-suelo(data-aos="flip-down")
        .col-xl-3.col-md-6.col-12.mb-3.mb-xl-0
          .crd.crd--grayGrad
            .bottomCircle
              figure
                img.img80.m-auto(src="@/assets/curso/temas/t2/img-55.svg", alt="")
            p.text-center #[b Corte o desprendimiento manual del producto con apoyo de equipos.]

        .col-xl-3.col-md-6.col-12.mb-3.mb-xl-0
          .crd.crd--grayGrad
            .bottomCircle
              figure
                img.img80.m-auto(src="@/assets/curso/temas/t2/img-56.svg", alt="")
            p.text-center #[b Recolección manual y transporte mediante sistemas mecánicos.]

        .col-xl-3.col-md-6.col-12.mb-3.mb-xl-0
          .crd.crd--grayGrad
            .bottomCircle
              figure
                img.img80.m-auto(src="@/assets/curso/temas/t2/img-57.svg", alt="")
            p.text-center #[b Clasificación manual con apoyo de bandas transportadoras.]

        .col-xl-3.col-md-6.col-12.mb-3.mb-xl-0
          .crd.crd--grayGrad
            .bottomCircle
              figure
                img.img80.m-auto(src="@/assets/curso/temas/t2/img-58.svg", alt="")
            p.text-center #[b Uso de plataformas o equipos auxiliares para facilitar las labores de recolección.]

      .row.align-items-center.mb-4(data-aos="zoom-in")
        .col-auto.pe-0(style="z-index:2")
          figure
            img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t2/icono.svg' alt='')
        .col-lg-auto.col-9.titulo01.tema2-titulo-repuestos
          .p-1
            h3.mb-0.ms-3 Cosecha mecanizada

      .row.justify-content-center.mb-4
        .col-lg-6.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          .cajon.cajon.C01.color-secundario.px-4.py-3.mb-4
            p.mb-0 Utiliza máquinas y equipos especializados para realizar las operaciones de recolección de los productos agrícolas. Según el tipo de cultivo y la tecnología disponible, estos equipos pueden integrar actividades como corte, desprendimiento, alimentación, trilla, separación, limpieza y recolección.
          p Este tipo de cosecha se utiliza ampliamente en cultivos extensivos, como arroz, maíz, trigo y soya, en los que es posible emplear maquinaria diseñada para realizar las operaciones de manera continua o integrada.
        .col-lg-6.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t2/img-66.png', alt='')

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Entre los equipos utilizados se encuentran:
      
      .row.justify-content-center.mb-4.recurso-lista-muestreo
        .col-lg-10.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          ol.lista-ol--cuadro.lista-ol--separador.recurso-lista-muestreo__cajon
            li
              .lista-ol--cuadro__vineta
                span 1
              span #[b Cosechadoras combinadas:] realizan operaciones como corte, alimentación, trilla, separación y limpieza del grano.
            li
              .lista-ol--cuadro__vineta
                span 2
              span #[b Cosechadoras de forraje:] cortan y procesan material vegetal destinado a la alimentación animal.
            li
              .lista-ol--cuadro__vineta
                span 3
              span #[b Arrancadoras de tubérculos:] extraen productos como papa y otros cultivos subterráneos.
            li
              .lista-ol--cuadro__vineta
                span 4
              span #[b Cosechadoras de caña de azúcar:] realizan operaciones de corte y recolección de los tallos.
            li
              .lista-ol--cuadro__vineta
                span 5
              span #[b Equipos recolectores de frutas:] utilizan mecanismos especializados para desprender o recoger determinados productos agrícolas.

      .row.justify-content-center.mb-4
        .col.col-lg-10.col-12
          .cajon.cajon.C02.color-primario.px-4.py-3
            p.mb-0(data-aos="fade-down") La mecanización permite realizar las labores de recolección con mayor capacidad operativa y reducir la intervención manual en determinadas actividades. Sin embargo, requiere operadores capacitados y equipos correctamente configurados y mantenidos para evitar daños en los productos y pérdidas durante la cosecha.
      
      p.mb-4 A continuación, se presenta una comparación de los tipos de cosecha, teniendo en cuenta sus características principales y algunos ejemplos de aplicación:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 3.
            span Comparación de los tipos de cosecha
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Tipo de cosecha
                  th(data-aos="fade-down") Característica principal
                  th(data-aos="fade-down") Ejemplo de aplicación
              tbody
                tr
                  td(data-aos="fade-down") Manual
                  td(data-aos="fade-down") La recolección se realiza directamente por los trabajadores, con herramientas sencillas.
                  td(data-aos="fade-down") Recolección selectiva de café y frutas.
                tr
                  td(data-aos="fade-down") Semimecanizada
                  td(data-aos="fade-down") Combina actividades manuales con el apoyo de maquinaria y equipos.
                  td(data-aos="fade-down") Recolección manual de frutas con apoyo de plataformas o bandas transportadoras.
                tr
                  td(data-aos="fade-down") Mecanizada
                  td(data-aos="fade-down") Emplea maquinaria especializada para ejecutar una o varias operaciones de recolección.
                  td(data-aos="fade-down") Cosecha de arroz, maíz y trigo mediante equipos especializados.

      p.mb-0 En conclusión, los tipos de cosecha se diferencian por el grado de intervención humana y el apoyo de maquinaria y equipos durante la recolección. Cada uno representa una forma de organizar las labores agrícolas y constituye un elemento fundamental para comprender los métodos y sistemas de cosecha.
      
      Separador

      #t_2_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.5 Métodos y sistemas de cosecha

      .row.justify-content-center.mb-4
        .col-12
          .recurso-funciones-mantenimiento
            figure.recurso-funciones-mantenimiento__imagen
              img(src='@/assets/curso/temas/t2/img-59.png', alt='')

            .recurso-funciones-mantenimiento__texto
              p.mb-0 Los métodos y sistemas de cosecha corresponden a los procedimientos y formas de organización utilizados para recolectar los productos agrícolas. Su selección depende de las características del cultivo, el tipo de producto, el grado de madurez, las condiciones del terreno, los recursos disponibles y los requerimientos de calidad.

      p Los métodos determinan la manera en que el producto se desprende, corta o extrae de la planta o del suelo. Por su parte, los sistemas establecen cómo se organizan y ejecutan las operaciones de recolección, de acuerdo con las características del cultivo y las condiciones de producción.
      p.mb-4 Los métodos de cosecha se relacionan con la forma en que se realiza la separación o recolección del producto agrícola. Entre los más utilizados se encuentran:

      .row.justify-content-center.cursor-pointer.mt-4(data-aos="fade-down")
        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .indicador--hover(v-if="mostrarIndicador")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t2/img-60.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Corte
              p.mt-3.mb-0 Consiste en separar una parte de la planta mediante herramientas manuales o mecanismos de corte. Se utiliza en cultivos como caña de azúcar, cereales, pastos y hortalizas.

        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t2/img-61.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Desprendimiento
              p.mt-3.mb-0 Consiste en separar frutos u otras estructuras de la planta mediante movimientos manuales o mecanismos que facilitan su extracción. Se aplica en cultivos frutales y algunos sistemas de recolección de café.

        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t2/img-62.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Arranque o extracción
              p.mt-3.mb-0 Consiste en retirar del suelo las partes aprovechables de la planta, como raíces, tubérculos o bulbos. Se utiliza en cultivos de papa, zanahoria, cebolla y otros productos subterráneos.

      .row.justify-content-center.cursor-pointer.mt-4.mb-4(data-aos="fade-down")
        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t2/img-63.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Trilla
              p.mt-3.mb-0 Permite separar los granos de las espigas, vainas u otras estructuras vegetales mediante acciones mecánicas de impacto o fricción. Se emplea en cultivos como arroz, trigo y otros cereales.

        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t2/img-64.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Desgrane
              p.mt-3.mb-0 Consiste en separar los granos de la estructura que los contiene, como ocurre con el maíz. Puede realizarse manualmente o mediante equipos especializados.

        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t2/img-65.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Vibración o sacudida
              p.mt-3.mb-0 Utiliza movimientos mecánicos para desprender frutos de las ramas o de la planta. Se aplica en algunos cultivos frutales y sistemas mecanizados de recolección.

      p La selección del método depende de la estructura de la planta, la resistencia del producto al desprendimiento, su sensibilidad al daño y las condiciones de recolección.
      p.mb-4 Los sistemas de cosecha establecen la forma en que se organizan las operaciones para recolectar el producto. Entre las modalidades utilizadas se encuentran:

      SlyderB.tema2-slyder.mb-4(:datos="datosSlyder3")

      p La elección del sistema debe considerar la uniformidad del cultivo, el comportamiento del producto durante la maduración, la disponibilidad de maquinaria y mano de obra, y las condiciones de almacenamiento y transporte.
      p.mb-4 Los métodos y los sistemas se complementan durante la recolección. Mientras el método define cómo se separa el producto de la planta o del suelo, el sistema determina cómo se organizan las operaciones para realizar esa labor.

      .row.justify-content-center.recurso-intro-sin-img-console.recurso-cosecha-papa
        .col-lg-5.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure.mb-0
            img(src='@/assets/curso/temas/t2/img-70.png', alt='')


        .col-lg-7.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          .row.mb-0
            .recurso-tiempo__nota.mb-4
              p.mb-0 Por ejemplo, en un cultivo de papa puede utilizarse el método de extracción mediante una cosechadora especializada. La operación puede organizarse en una o varias etapas, dependiendo de las características del terreno, el equipo disponible y las condiciones de manejo del producto.
            p En un cultivo de café, por otra parte, puede aplicarse el desprendimiento manual o asistido, dentro de un sistema de cosecha selectiva que permite recolectar los frutos de acuerdo con su estado de madurez.
            .cajon.cajon.C01.color-secundario.px-4.py-4.mb-0
              p.mb-0 La adecuada selección de los métodos y sistemas contribuye a organizar las labores, aprovechar los recursos disponibles, conservar la calidad del producto y reducir las pérdidas durante la recolección.
        
      Separador

      #t_2_6.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.6 Criterios para seleccionar el tipo y el sistema de cosecha

      p La selección del tipo y del sistema de cosecha requiere analizar las características del cultivo, las condiciones del terreno, el estado de madurez del producto y los recursos disponibles. Esta decisión influye en la eficiencia de las labores, el aprovechamiento de la producción, la calidad del producto recolectado y la reducción de pérdidas.
      p.mb-4 Para realizar una selección adecuada, se deben considerar los siguientes criterios:

      .tarjeta.tarjeta--gris2.recurso-linea-pasos.p-4.mb-4
        LineaTiempoC.color-acento-contenido(text-small)
          .row.align-items-start(titulo="a.")
            .col-md-6.mb-4.mb-md-0
              figure
                img(src='@/assets/curso/temas/t2/img-71.png', alt='')
            .col-md-6
              h4 Características del cultivo y del producto
              p La especie, la variedad, la estructura de la planta y las características del producto determinan las condiciones de recolección. Por ejemplo, los cereales permiten utilizar cosechadoras combinadas, mientras que algunos frutos delicados requieren procedimientos de recolección cuidadosos para evitar daños físicos.
          
          .row.align-items-start(titulo="b.")
            .col-md-6.mb-4.mb-md-0
              figure
                img(src='@/assets/curso/temas/t2/img-72.png', alt='')
            .col-md-6
              h4 Grado y uniformidad de madurez
              p El estado de madurez permite establecer si el producto está listo para la recolección y si puede cosecharse en una sola intervención o requiere varias pasadas. Cuando la maduración es uniforme, puede ser viable una cosecha directa o mecanizada. Si los frutos maduran en diferentes momentos, puede ser necesario implementar un sistema de cosecha selectiva.
          .row.align-items-start(titulo="c.")
            .col-md-6.mb-4.mb-md-0
              figure
                img(src='@/assets/curso/temas/t2/img-73.png', alt='')
            .col-md-6
              h4 Extensión y condiciones del terreno
              p El tamaño del área, la pendiente, la topografía, la humedad y la capacidad de soporte del suelo influyen en la selección de la maquinaria y en la organización de las labores. Los terrenos amplios y con condiciones adecuadas de acceso pueden facilitar la mecanización, mientras que las áreas pequeñas, irregulares o con pendientes pronunciadas pueden requerir cosecha manual o semimecanizada.

          .row.align-items-start(titulo="d.")
            .col-md-6.mb-4.mb-md-0
              figure
                img(src='@/assets/curso/temas/t2/img-74.png', alt='')
            .col-md-6
              h4 Calidad y destino del producto
              p El uso previsto del producto influye en el método y el sistema de recolección. Los productos destinados al consumo fresco pueden requerir un manejo cuidadoso para conservar su apariencia e integridad. En cambio, algunos productos destinados a procesos industriales permiten utilizar equipos de mayor capacidad, siempre que se cumplan los requisitos de calidad establecidos.

          .row.align-items-start(titulo="e.")
            .col-md-6.mb-4.mb-md-0
              figure
                img(src='@/assets/curso/temas/t2/img-75.png', alt='')
            .col-md-6
              h4 Disponibilidad de maquinaria, equipos y mano de obra
              p La selección debe considerar la disponibilidad de cosechadoras, herramientas, equipos auxiliares, personal capacitado y recursos para el mantenimiento y la operación. También es necesario verificar que la maquinaria sea compatible con el cultivo y las condiciones del terreno.

          .row.align-items-start(titulo="f.")
            .col-md-6.mb-4.mb-md-0
              figure
                img(src='@/assets/curso/temas/t2/img-76.png', alt='')
            .col-md-6
              h4 Tiempo y capacidad operativa
              p El periodo disponible para realizar la cosecha, la cantidad de producto por recolectar y la capacidad de trabajo de los equipos permiten determinar el tipo y el sistema más conveniente. Una cosecha mecanizada puede facilitar la recolección en áreas extensas y en periodos limitados, mientras que la cosecha selectiva puede requerir varias intervenciones para recolectar productos que alcanzan la madurez en diferentes momentos.

          .row.align-items-start(titulo="g.")
            .col-md-6.mb-4.mb-md-0
              figure
                img(src='@/assets/curso/temas/t2/img-77.png', alt='')
            .col-md-6
              h4 Costos de operación
              p Se deben considerar los costos asociados con la contratación de personal, el uso de maquinaria, el combustible, el mantenimiento, el transporte y el almacenamiento. La alternativa seleccionada debe permitir un aprovechamiento adecuado de los recursos y responder a las condiciones económicas de la unidad productiva.

          .row.align-items-start(titulo="h.")
            .col-md-6.mb-4.mb-md-0
              figure
                img(src='@/assets/curso/temas/t2/img-78.png', alt='')
            .col-md-6
              h4 Seguridad y manejo ambiental
              p El tipo y el sistema de cosecha deben permitir la aplicación de medidas de seguridad y salud en el trabajo, así como el manejo adecuado de los residuos vegetales y demás materiales generados durante la recolección. También se deben considerar los posibles efectos de la maquinaria sobre el suelo y el entorno.

          .row.align-items-start(titulo="i.")
            .col-md-6.mb-4.mb-md-0
              figure
                img(src='@/assets/curso/temas/t2/img-79.png', alt='')
            .col-md-6
              h4 Integración de los criterios para la selección
              p Los criterios anteriores deben analizarse de manera conjunta, ya que la decisión no depende de un solo factor. Por ejemplo, en un cultivo de arroz establecido en un terreno amplio, uniforme y con condiciones adecuadas de acceso, puede seleccionarse una cosecha mecanizada y directa mediante una cosechadora combinada. En cambio, en un cultivo de café con frutos que presentan diferentes grados de madurez, puede ser más conveniente una cosecha manual y selectiva.

      p.mb-0 La selección adecuada del tipo y del sistema de cosecha permite organizar las actividades de recolección de acuerdo con las condiciones particulares del cultivo, optimizar los recursos disponibles, conservar la calidad del producto y reducir las pérdidas.

      Separador

      #t_2_7.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.7 Muestreo del cultivo

      .bloque-texto-g.color-primario.tema2-bloque-intro.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-down")
        .bloque-texto-g__img.img-bg-03
        .bloque-texto-g__texto.p-4
          p.mb-0(data-aos="fade-down") El muestreo del cultivo es un procedimiento que permite obtener información sobre las condiciones de desarrollo, el estado de madurez y las características del producto agrícola antes de iniciar la cosecha. Consiste en seleccionar y evaluar una cantidad representativa de plantas, frutos u otras partes del cultivo, con el propósito de conocer su comportamiento y establecer si reúne las condiciones requeridas para la recolección.

      p.mb-4 Este procedimiento facilita la identificación de diferencias en el desarrollo del cultivo, la estimación de la producción y la evaluación de parámetros relacionados con la calidad y la madurez del producto. Para obtener resultados confiables, es necesario definir los puntos de muestreo, seleccionar las unidades que se van a evaluar y aplicar criterios de medición adecuados.

      .recurso-suelos-arenosos2.recurso-suelos-arenosos--conservacion.mb-4
        .row.g-3.align-items-stretch
          p.mb-0.text-center El muestreo permite:
          .col-xl-8.col-12.d-flex
            .recurso-suelos-arenosos__contenido
              ul.lista-ul--color.recurso-suelos-arenosos__lista(data-aos="fade-down")
                li
                  i.fas.fa-seedling
                  p.mb-0 Determinar el grado de madurez del producto agrícola.
                li
                  i.fas.fa-seedling
                  p.mb-0 Identificar la uniformidad del cultivo y las diferencias entre plantas o sectores del terreno.
                li
                  i.fas.fa-seedling
                  p.mb-0 Evaluar características físicas y de calidad del producto.
                li
                  i.fas.fa-seedling
                  p.mb-0 Estimar el rendimiento y la cantidad de producto disponible para la cosecha.
                li
                  i.fas.fa-seedling
                  p.mb-0 Identificar condiciones que puedan afectar la recolección.
                li
                  i.fas.fa-seedling
                  p.mb-0 Obtener información para definir el momento y la organización de la cosecha.
          .col-xl-4.d-none.d-xl-flex
            .recurso-suelos-arenosos__imagen
              figure.mb-0
                img(src='@/assets/curso/temas/t2/img-81.svg', alt='')

      p.mb-4 La selección del tipo de muestreo depende de la extensión del cultivo, su distribución en el terreno y las características de las plantas o productos que se van a evaluar. Entre los procedimientos utilizados se encuentran:
      
      SlyderB.tema2-slyder.mb-4(:datos="datosSlyder4")

      p.mb-4 Las unidades de muestreo corresponden a los elementos del cultivo que se seleccionan para realizar la evaluación. Según la especie y el propósito del diagnóstico, pueden ser plantas completas, frutos, espigas, mazorcas, vainas, raíces, tubérculos o parcelas pequeñas. Para seleccionar las unidades se deben considerar aspectos como:
      
      .row.justify-content-center.g-0.mb-4.recurso-manual-equipo
        .col-xl-4.d-none.d-xl-flex.recurso-manual-equipo__col-imagen
          figure.recurso-manual-equipo__imagen.mb-0
            img(src='@/assets/curso/temas/t2/img-85.svg', alt='')

        .col-xl-6.col-12.recurso-manual-equipo__col-contenido
          .recurso-manual-equipo__cajon
            ul.lista-ul--color.recurso-manual-equipo__lista(data-aos="fade-down")
              li
                i.fas.fa-seedling
                p.mb-0 Extensión y distribución del cultivo.
              li
                i.fas.fa-seedling
                p.mb-0 Variedad y estado de desarrollo de las plantas.
              li
                i.fas.fa-seedling
                p.mb-0 Diferencias en las condiciones del terreno.
              li
                i.fas.fa-seedling
                p.mb-0 Uniformidad del crecimiento y de la maduración.
              li
                i.fas.fa-seedling
                p.mb-0 Características del producto que se requiere evaluar.

      p Es importante evitar que las muestras se concentren únicamente en los sectores de mejor desarrollo, ya que esto puede generar resultados que no representen las condiciones generales del cultivo.
      p.mb-4 El muestreo requiere una planificación que permita recopilar información de manera ordenada. Para ello, se pueden considerar las siguientes actividades:

      .row.justify-content-center.mb-4
        .col-12
          SlyderF.color-acento-botones(columnas="col-lg-6 col-xl-4")
            .tarjeta.tarjeta--C02.p-4
              .row.justify-content-center.mb-3
                .col-lg-6.col-sm-4.col-6
                  img(src='@/assets/curso/temas/t2/img-86.svg', alt='')
              h4.text-center Delimitar el área
              p.text-center.mb-0 Identificar la extensión del cultivo y reconocer los sectores que presentan condiciones similares o diferentes.

            .tarjeta.tarjeta--C02.p-4
              .row.justify-content-center.mb-3
                .col-lg-6.col-sm-4.col-6
                  img(src='@/assets/curso/temas/t2/img-87.svg', alt='')
              h4.text-center Definir el método de muestreo
              p.text-center.mb-0 Seleccionar el procedimiento más adecuado según la distribución del cultivo y el propósito de la evaluación.

            .tarjeta.tarjeta--C02.p-4
              .row.justify-content-center.mb-3
                .col-lg-6.col-sm-4.col-6
                  img(src='@/assets/curso/temas/t2/img-88.svg', alt='')
              h4.text-center Establecer los puntos de muestreo
              p.text-center.mb-0 Determinar los lugares donde se seleccionarán las plantas o productos que serán evaluados.

            .tarjeta.tarjeta--C02.p-4
              .row.justify-content-center.mb-3
                .col-lg-6.col-sm-4.col-6
                  img(src='@/assets/curso/temas/t2/img-89.svg', alt='')
              h4.text-center Recolectar las muestras
              p.text-center.mb-0 Seleccionar las unidades definidas y manipularlas cuidadosamente para evitar daños o alteraciones.

            .tarjeta.tarjeta--C02.p-4
              .row.justify-content-center.mb-3
                .col-lg-6.col-sm-4.col-6
                  img(src='@/assets/curso/temas/t2/img-90.svg', alt='')
              h4.text-center Realizar las mediciones
              p.text-center.mb-0 Evaluar las características establecidas, como tamaño, color, firmeza, peso, humedad o contenido de sólidos solubles, según el producto.

            .tarjeta.tarjeta--C02.p-4
              .row.justify-content-center.mb-3
                .col-lg-6.col-sm-4.col-6
                  img(src='@/assets/curso/temas/t2/img-91.svg', alt='')
              h4.text-center Registrar la información
              p.text-center.mb-0 Documentar los resultados, la ubicación de las muestras y las condiciones en las que se realizó la evaluación.

            .tarjeta.tarjeta--C02.p-4
              .row.justify-content-center.mb-3
                .col-lg-6.col-sm-4.col-6
                  img(src='@/assets/curso/temas/t2/img-92.svg', alt='')
              h4.text-center Analizar los resultados
              p.text-center.mb-0 Comparar los datos obtenidos para identificar el grado de madurez, la uniformidad y las condiciones del cultivo.

      p.mb-4 Los parámetros dependen del tipo de cultivo y de las características que determinan la calidad y el momento de recolección. Algunos de los más utilizados son:

      .row.justify-content-center.mb-4.recurso-lista-muestreo
        .col-12
          ol.lista-ol--cuadro.lista-ol--separador.recurso-lista-muestreo__cajon
            li
              .lista-ol--cuadro__vineta
                span 1
              p.mb-0 #[b Tamaño y forma:] permiten evaluar el desarrollo del producto y su correspondencia con las características esperadas.

            li
              .lista-ol--cuadro__vineta
                span 2
              p.mb-0 #[b Color:] facilita la identificación de cambios asociados con el proceso de maduración.

            li
              .lista-ol--cuadro__vineta
                span 3
              p.mb-0 #[b Firmeza y textura:] permiten establecer las condiciones físicas del producto y su resistencia al manejo.

            li
              .lista-ol--cuadro__vineta
                span 4
              p.mb-0 #[b Peso:] contribuye a estimar el desarrollo y el rendimiento de la producción.

            li
              .lista-ol--cuadro__vineta
                span 5
              p.mb-0 #[b Humedad:] es un parámetro importante en productos como los granos, debido a su relación con la recolección, el almacenamiento y la conservación.

            li
              .lista-ol--cuadro__vineta
                span 6
              p.mb-0 #[b Sólidos solubles:] expresados generalmente en grados Brix (°Brix), permiten evaluar la concentración de azúcares en productos como algunas frutas.

            li.mb-0
              .lista-ol--cuadro__vineta
                span 7
              p.mb-0 #[b Estado sanitario:] permite identificar daños, enfermedades, presencia de plagas o alteraciones que puedan afectar la calidad.

      p.mb-4 La información obtenida durante el muestreo debe organizarse en registros que faciliten su análisis y comparación. Estos pueden incluir la fecha de evaluación, la identificación del lote, la ubicación de los puntos de muestreo, la cantidad de unidades evaluadas y los resultados de las mediciones.

      .row.justify-content-center.g-3
        .col-xl-5.d-none.d-xl-block
          figure.mb-0
            img.img-fluid.w-100(src='@/assets/curso/temas/t2/img-93.png', alt='')

        .col-xl-7.col-12
          .cajon.cajon.C02.color-primario.px-4.py-3.mb-3
            p.mb-0 La interpretación de los datos permite reconocer si el cultivo presenta condiciones uniformes o diferencias entre sectores, establecer el comportamiento de la maduración y determinar si se requiere realizar nuevas evaluaciones antes de iniciar la recolección.

          .cajon.cajon.C01.color-secundario.px-4.py-3.mb-3
            p.mb-0 Por ejemplo, en un cultivo de tomate, el muestreo puede incluir la selección de frutos de diferentes plantas y sectores del terreno. Al evaluar su color, tamaño y firmeza, se obtiene información sobre el estado de madurez y la uniformidad del producto, lo que contribuye a establecer las condiciones para organizar la cosecha.

          p.mb-0 En consecuencia, el muestreo constituye una herramienta fundamental para tomar decisiones basadas en información del cultivo, reducir la incertidumbre y planificar la recolección de acuerdo con las condiciones reales de producción.

      Separador

      #t_2_8.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.8 Determinación del momento de cosecha

      .row.justify-content-center.mb-4
        .col-12
          .recurso-presupuesto.recurso-presupuesto--codificacion.recurso-presupuesto--suelo-t1
            .row.g-0.align-items-stretch
              .col-lg-7.col-12.recurso-presupuesto__contenido
                p La determinación del momento de cosecha consiste en establecer cuándo el cultivo y el producto agrícola han alcanzado las condiciones adecuadas para iniciar la recolección. Esta decisión requiere evaluar el estado de desarrollo de las plantas, los índices de madurez, las características físicas y de calidad del producto, así como las condiciones ambientales y los requerimientos del mercado o del proceso productivo.

                .row.g-2
                  .col-auto
                    img.recurso-presupuesto__icono(src='@/assets/curso/temas/t2/img-95.svg', alt='')
                  .col
                    p.mb-0 Una cosecha realizada antes de alcanzar la madurez adecuada puede afectar el tamaño, el desarrollo y la calidad del producto. Por otra parte, una recolección tardía puede ocasionar sobremaduración, deterioro, desprendimiento de frutos, pérdidas en campo o dificultades durante el almacenamiento y transporte. Por esta razón, es necesario integrar la información obtenida durante el diagnóstico y el muestreo del cultivo.

              .col-lg-5.col-12.recurso-presupuesto__imagen
                img(src='@/assets/curso/temas/t2/img-94.png', alt='')
      
      p Los índices de madurez son características físicas, químicas y fisiológicas que permiten establecer el grado de desarrollo del producto y determinar si reúne las condiciones para ser recolectado. Su selección depende de la especie, la variedad y el uso previsto de la producción.
      p.mb-4 Entre los principales índices se encuentran:
      
      .row.justify-content-center.mb-4
        .col.col-lg-4.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t2/img-96.png', alt='')
        .col.col-lg-8.col-12.order-lg-2.order-2
          AcordionA(tipo="b" clase-tarjeta="tarjeta tarjeta--C03")
            .row(titulo="Color")
              .col-12.mb-0.mb-md-0
                p.mb-0 Los cambios en la tonalidad de frutos, hojas o estructuras vegetales pueden indicar el avance de la maduración. Por ejemplo, en el tomate, el cambio de verde a tonalidades rojizas permite identificar diferentes estados de madurez.
            .row(titulo="Tamaño y forma")
              .col-12.mb-0.mb-md-0
                p.mb-0 Permiten establecer si el producto ha alcanzado el desarrollo esperado para su recolección.
            .row(titulo="Firmeza y textura")
              .col-12.mb-0.mb-md-0
                p.mb-0 Ayudan a determinar la consistencia del producto y su resistencia al manejo durante la cosecha, el transporte y el almacenamiento.
            .row(titulo="Contenido de humedad")
              .col-12.mb-0.mb-md-0
                p.mb-0 Es un parámetro importante en cultivos como arroz, maíz y trigo, debido a su relación con la recolección, la trilla y la conservación de los granos.
      
      .row.justify-content-center.mb-4
        .col-lg-8.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          AcordionA(tipo="b" clase-tarjeta="tarjeta tarjeta--C03")
            .row(titulo="Sólidos solubles")
              .col-12.mb-0.mb-md-0
                p.mb-0 Se expresan en grados Brix (°Brix) y permiten evaluar la concentración de azúcares en productos como frutas.
            .row(titulo="Acidez")
              .col-12.mb-0.mb-md-0
                p.mb-0 Permite evaluar cambios en la composición del producto y se utiliza como indicador de madurez en algunas frutas.
            .row(titulo="Facilidad de desprendimiento")
              .col-12.mb-0.mb-md-0
                p.mb-0 Corresponde a la facilidad con la que el fruto se separa de la planta y puede orientar la selección del momento de recolección.
            .row(titulo="Tiempo de desarrollo")
              .col-12.mb-0.mb-md-0
                p.mb-0 Considera el periodo transcurrido desde la siembra, floración o formación del fruto, según las características del cultivo.
        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t2/img-97.png', alt='')

      p La evaluación puede requerir uno o varios índices, ya que un solo parámetro no siempre permite determinar con precisión el momento de cosecha.
      p.mb-4 El momento de recolección también depende del uso que tendrá el producto agrícola. Las condiciones de madurez pueden variar según se destine al consumo fresco, al procesamiento industrial, al almacenamiento o a la producción de semillas.

      .desktop
        .row.mb-4.tema2-tarjetas-labranza
          .col-6.col-md-3.mb-4.mb-xl-0
            .tarjeta.tarjeta-slide.arriba.tarjeta.c01(@mouseover="indicadorTarjetaSlide = false")
              .indicador--hover(v-if="indicadorTarjetaSlide")
              .tarjeta-slide__contenedor
                .tarjeta-slide__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/img-98.png')})`}")
                .tarjeta-slide__contenido.p-auto.p-xl-5
                  h4 Consumo fresco
                  p.mb-0 Requiere considerar características como apariencia, tamaño, firmeza, sabor y condiciones de madurez que favorezcan la calidad y la conservación.

          .col-6.col-md-3.mb-4.mb-xl-0
            .tarjeta.tarjeta-slide.arriba.tarjeta.c01(@mouseover="indicadorTarjetaSlide = false")
              .indicador--hover(v-if="indicadorTarjetaSlide")
              .tarjeta-slide__contenedor
                .tarjeta-slide__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/img-99.png')})`}")
                .tarjeta-slide__contenido.p-auto.p-xl-5
                  h4 Procesamiento industrial
                  p.mb-0 Puede requerir parámetros específicos de composición, contenido de humedad, sólidos solubles o uniformidad, de acuerdo con el proceso al que se destine el producto.

          .col-6.col-md-3.mb-4.mb-xl-0
            .tarjeta.tarjeta-slide.arriba.tarjeta.c01(@mouseover="indicadorTarjetaSlide = false")
              .indicador--hover(v-if="indicadorTarjetaSlide")
              .tarjeta-slide__contenedor
                .tarjeta-slide__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/img-100.png')})`}")
                .tarjeta-slide__contenido.p-auto.p-xl-5
                  h4 Almacenamiento
                  p.mb-0 Se deben considerar las condiciones de madurez y resistencia del producto para reducir el deterioro durante su conservación y movilización.

          .col-6.col-md-3.mb-4.mb-xl-0
            .tarjeta.tarjeta-slide.arriba.tarjeta.c01(@mouseover="indicadorTarjetaSlide = false")
              .indicador--hover(v-if="indicadorTarjetaSlide")
              .tarjeta-slide__contenedor
                .tarjeta-slide__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/img-101.png')})`}")
                .tarjeta-slide__contenido.p-auto.p-xl-5
                  h4 Producción de semillas
                  p.mb-0 Requiere alcanzar condiciones de madurez fisiológica que permitan obtener semillas con características adecuadas para su posterior utilización.

      p.mb-4 Las condiciones ambientales pueden modificar el desarrollo del cultivo y acelerar o retrasar la maduración. Por esta razón, deben considerarse durante la planificación de la cosecha.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Entre los factores más relevantes se encuentran:

      .tarjeta--container.row.mb-4.tema2-cinco-referentes
        .col-md.tarjeta.color-primario.verde-oscuro.p-4
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t2/img-102.svg', alt='')
          h4.text-center Temperatura
          p Influye en la velocidad de desarrollo y maduración de las plantas y sus productos.

        .col-md.tarjeta.color-primario.verde.p-4
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t2/img-103.svg', alt='')
          h4.text-center Precipitación
          p  Puede afectar la humedad del cultivo y del suelo, así como las condiciones de acceso de la maquinaria.
        
        .col-md.tarjeta.color-acento-botones.cafe.p-4
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t2/img-104.svg', alt='')
          h4.text-center Humedad ambiental
          p Puede influir en la conservación del producto y en las condiciones para realizar las labores de recolección.

        .col-md.tarjeta.color-acento-contenido.naranja.p-4
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t2/img-105.svg', alt='')
          h4.text-center Radiación solar
          p Interviene en los procesos fisiológicos de las plantas y puede influir en el desarrollo y la maduración.

        .col-md.tarjeta.color-acento-contenido.rosa.p-4
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t2/img-106.svg', alt='')
          h4.text-center Viento
          p Puede dificultar algunas operaciones y ocasionar desprendimiento de frutos o daños en las plantas.

      p.mb-4 La evaluación de estos factores permite anticipar posibles dificultades y ajustar la programación de las actividades de cosecha.

      .row.justify-content-center.mb-4
        .col-12
          .recurso-presupuesto.recurso-presupuesto--codificacion.recurso-presupuesto--suelo-t1
            .row.g-0.align-items-stretch
              .col-lg-7.col-12.recurso-presupuesto__contenido.order-lg-2
                p.mb-0 La uniformidad del cultivo corresponde al grado de similitud en el desarrollo y la maduración de las plantas o productos dentro de un lote. Cuando la madurez es homogénea, puede ser posible programar una recolección en una sola intervención. En cambio, cuando existen diferencias entre plantas o sectores, puede requerirse una cosecha selectiva o varias pasadas.
                .row.g-2
                  .col-auto
                    img.recurso-presupuesto__icono(src='@/assets/curso/temas/t2/img-108.svg', alt='')
                  .col
                    p.mb-0 La programación debe considerar la extensión del área, la cantidad de producto disponible, la capacidad de los equipos, la disponibilidad de personal y los medios de transporte y almacenamiento. Estos aspectos permiten organizar las labores de acuerdo con las condiciones reales del cultivo.

              .col-lg-5.col-12.recurso-presupuesto__imagen.order-lg-1
                img(src='@/assets/curso/temas/t2/img-107.png', alt='')

      p.mb-4 Antes de iniciar la recolección, es necesario integrar la información obtenida durante el diagnóstico y el muestreo. Para ello, se recomienda:

      .row.justify-content-center.mb-4.recurso-lista-muestreo
        .col-xl-8.col-12
          ol.lista-ol--cuadro.lista-ol--separador.recurso-lista-muestreo__cajon
            li
              .lista-ol--cuadro__vineta
                span 1
              | Revisar los registros del cultivo y su estado de desarrollo.

            li
              .lista-ol--cuadro__vineta
                span 2
              | Evaluar los índices de madurez definidos para la especie y variedad.

            li
              .lista-ol--cuadro__vineta
                span 3
              | Comparar los resultados del muestreo con los parámetros técnicos requeridos.

            li
              .lista-ol--cuadro__vineta
                span 4
              | Verificar la uniformidad del producto en los diferentes sectores del lote.

            li
              .lista-ol--cuadro__vineta
                span 5
              | Considerar el destino de la producción y las condiciones de calidad exigidas.

            li
              .lista-ol--cuadro__vineta
                span 6
              | Evaluar las condiciones ambientales y de acceso al terreno.

            li.mb-0
              .lista-ol--cuadro__vineta
                span 7
              | Confirmar la disponibilidad de maquinaria, equipos, personal y recursos para realizar la recolección.

        .col-xl-4.d-none.d-xl-flex.align-items-center.justify-content-center
          figure.mb-0
            img.img-fluid(src='@/assets/curso/temas/t2/img-109.png', alt='')

      p.mb-4 Los criterios para establecer el momento de cosecha varían según el cultivo y el producto que se desea recolectar:

      .row.justify-content-center.mb-4(data-aos="flip-down")
        .col-xl-4.col-lg-8.mb-4.mb-xl-5
          .crd.crd--grayGrad
            .bottomCircle.mb-5
              figure
                img(src="@/assets/curso/temas/t2/img-110.svg", alt="").img80.m-auto
            h4.text-center Arroz
            p.text-center Se evalúa el estado de madurez de los granos, su humedad y la uniformidad del cultivo para establecer las condiciones adecuadas de recolección mecanizada.
        .col-xl-4.col-lg-8.mb-4.mb-xl-5
          .crd.crd--grayGrad
            .bottomCircle.mb-5
              figure
                img(src="@/assets/curso/temas/t2/img-111.svg", alt="").img80.m-auto
            h4.text-center Tomate
            p.text-center Se consideran el color, el tamaño, la firmeza y el destino comercial. Los frutos destinados al consumo fresco pueden recolectarse en diferentes estados de madurez, según las condiciones de comercialización y transporte.
        .col-xl-4.col-lg-8.mb-4.mb-xl-5
          .crd.crd--grayGrad
            .bottomCircle.mb-5
              figure
                img(src="@/assets/curso/temas/t2/img-112.svg", alt="").img80.m-auto
            h4.text-center Café
            p.text-center Se evalúa el color y el grado de madurez de las cerezas para priorizar la recolección de frutos maduros y reducir la presencia de frutos verdes o sobremaduros.

      p.mb-4 La determinación oportuna del momento de cosecha permite aprovechar adecuadamente la producción, conservar las características de calidad, organizar los recursos y reducir las pérdidas. Por ello, constituye una decisión técnica que debe sustentarse en la evaluación del cultivo y en las condiciones específicas de cada sistema productivo.
      
</template>

<script>
import imgSlyder12 from '@/assets/curso/temas/t2/img-12.png'
import imgSlyder13 from '@/assets/curso/temas/t2/img-13.png'
import imgSlyder14 from '@/assets/curso/temas/t2/img-14.png'
import imgSlyder15 from '@/assets/curso/temas/t2/img-15.png'
import imgSlyder16 from '@/assets/curso/temas/t2/img-16.png'

import imgSlyder67 from '@/assets/curso/temas/t2/img-67.png'
import imgSlyder68 from '@/assets/curso/temas/t2/img-68.png'
import imgSlyder69 from '@/assets/curso/temas/t2/img-69.png'

import imgSlyder82 from '@/assets/curso/temas/t2/img-82.png'
import imgSlyder83 from '@/assets/curso/temas/t2/img-83.png'
import imgSlyder84 from '@/assets/curso/temas/t2/img-84.png'

export default {
  name: 'Tema2',

  data: () => ({
    indicadorTarjetaFlip: true,
    indicadorTarjetaSlide: true,
    mostrarIndicadorTarjetaAudio: true,

    slyderErroresKey: 0,
    slyderTecnicasKey: 0,

    datosSlyder4: [
      {
        titulo: 'Muestreo aleatorio',
        texto:
          'Las plantas o unidades de evaluación se seleccionan al azar dentro del área cultivada. Permite reducir la selección intencional de muestras y obtener información de diferentes sectores.',
        imagen: imgSlyder82,
      },
      {
        titulo: 'Muestreo sistemático',
        texto:
          'Las muestras se seleccionan siguiendo un patrón definido, por ejemplo, cada determinada distancia o número de plantas dentro de los surcos. Facilita la distribución ordenada de los puntos de evaluación.',
        imagen: imgSlyder83,
      },
      {
        titulo: 'Muestreo estratificado',
        texto:
          'El terreno se divide en sectores o áreas con características similares, como diferencias de pendiente, tipo de suelo, variedad o desarrollo del cultivo. Posteriormente, se toman muestras en cada sector para analizar sus condiciones particulares.',
        imagen: imgSlyder84,
      },
    ],

    datosSlyder2: [
      {
        titulo: 'Inspección directa en campo',
        texto:
          'Consiste en recorrer el área cultivada para identificar las condiciones de las plantas, el estado de desarrollo, la presencia de plagas y enfermedades, la madurez del producto y las características del terreno.',
        imagen: imgSlyder12,
      },
      {
        titulo: 'Muestreo del cultivo',
        texto:
          'Permite seleccionar una parte representativa de la población de plantas o productos agrícolas para evaluar sus características y obtener información sobre las condiciones generales del lote.',
        imagen: imgSlyder13,
      },
      {
        titulo: 'Análisis de registros de producción',
        texto:
          'Utiliza información histórica relacionada con fechas de siembra, variedades, rendimientos, aplicaciones, condiciones climáticas y resultados de cosechas anteriores.',
        imagen: imgSlyder14,
      },
      {
        titulo: 'Diagnóstico mediante herramientas tecnológicas',
        texto:
          'Emplea dispositivos, sensores, sistemas de posicionamiento y herramientas de agricultura de precisión para recopilar información sobre el cultivo y las condiciones del área.',
        imagen: imgSlyder15,
      },
      {
        titulo: 'Comparación de resultados',
        texto:
          'Consiste en contrastar los datos obtenidos con parámetros técnicos, registros históricos o criterios de calidad establecidos para identificar diferencias y posibles necesidades de intervención.',
        imagen: imgSlyder16,
      },
    ],

    datosSlyder3: [
      {
        titulo: 'Cosecha directa o de una etapa',
        texto:
          'Las operaciones principales de recolección se realizan en una sola intervención. Por ejemplo, una cosechadora combinada puede cortar, trillar, separar y limpiar los granos durante el mismo recorrido por el cultivo.',
        imagen: imgSlyder67,
      },
      {
        titulo: 'Cosecha en dos etapas',
        texto:
          'La recolección se desarrolla mediante dos intervenciones diferenciadas. En una primera etapa se realiza una operación, como el corte o la extracción del producto; posteriormente, se lleva a cabo otra actividad, como la recolección, el secado o la separación, según las características del cultivo.',
        imagen: imgSlyder68,
      },
      {
        titulo: 'Cosecha selectiva',
        texto:
          'El producto se recolecta en diferentes momentos, de acuerdo con su grado de madurez o las condiciones de calidad requeridas. Se utiliza especialmente en cultivos donde los frutos no alcanzan la madurez de manera uniforme, como algunos frutales y el café.',
        imagen: imgSlyder69,
      },
    ],
  }),

  mounted() {
    this.$nextTick(() => {
      this.slyderErroresKey += 1
      this.slyderTecnicasKey += 1
      this.$aosRefresh()
    })
  },

  activated() {
    this.$nextTick(() => {
      this.slyderErroresKey += 1
      this.slyderTecnicasKey += 1
      this.$aosRefresh()
    })
  },

  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
