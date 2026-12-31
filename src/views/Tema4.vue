<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.tema4-rv.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 4
        h1 Agricultura de precisión aplicada a la cosecha

      .bloque-texto-g.color-primario.tema4-bloque-intro.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-down")
        .bloque-texto-g__img.img-bg-04
        .bloque-texto-g__texto.p-4
          p.mb-0(data-aos="fade-down") La agricultura de precisión integra tecnologías digitales, sensores y sistemas de posicionamiento satelital para recopilar, procesar y analizar información sobre las condiciones del cultivo y las labores agrícolas. Durante la cosecha, estas herramientas permiten registrar datos relacionados con la ubicación, el rendimiento y las características del producto recolectado.

      p.mb-0 Su aplicación facilita el seguimiento de las operaciones, la identificación de diferencias en la productividad de los lotes y la generación de información útil para planear futuras actividades agrícolas. Para ello, se utilizan sensores, sistemas de posicionamiento GNSS, monitores de rendimiento y programas informáticos especializados.

      Separador

      #t_4_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 4.1 Sensores y sistemas de posicionamiento GNSS

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-1.col-md-2.d-none.d-md-block
          figure.mb-0(data-aos="fade-right")
            img(src='@/assets/curso/temas/t4/img-02.svg', alt='')

        .col-lg-11.col-md-10.col-12
          .cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") Los sensores y los sistemas de posicionamiento satelital son herramientas fundamentales de la agricultura de precisión, porque permiten obtener información sobre las condiciones del cultivo, el funcionamiento de la maquinaria y la ubicación de las actividades realizadas durante la cosecha.

      p.mb-4 Los sensores son dispositivos que detectan y registran variables físicas o condiciones del entorno, transformándolas en información que puede ser interpretada por los sistemas electrónicos de la maquinaria. Entre los principales se encuentran:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 9.
            span Sensores utilizados en la cosecha

          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(style="width: 25%") Tipo de sensor
                  th(style="width: 75%") Función y aplicación
              tbody
                tr
                  td Sensor de rendimiento
                  td Registra la cantidad de producto recolectado durante la operación.
                tr
                  td Sensor de humedad
                  td Determina el contenido de humedad del grano cosechado.
                tr
                  td Sensor de flujo de grano
                  td Mide la cantidad de grano que circula por los mecanismos de la cosechadora.
                tr
                  td Sensor de velocidad
                  td Registra la velocidad de desplazamiento de la maquinaria.
                tr
                  td Sensor de posición o altura
                  td Permite identificar la ubicación o controlar la posición de determinados componentes del equipo.

      p.mb-4 El GNSS (#[em global navigation satellite system]) es un sistema global de navegación por satélite que permite determinar la ubicación geográfica de un equipo o dispositivo mediante señales satelitales. Entre los sistemas que forman parte de esta tecnología se encuentran GPS, Galileo, GLONASS y BeiDou.

      .recurso-suelos-arenosos2.mb-4(data-aos="flip-up")
        .row.g-3.align-items-stretch
          p.mb-0.text-center En las labores de cosecha, el GNSS permite:

          .col-xl-7.col-lg-7.col-12.d-flex
            .recurso-suelos-arenosos__contenido
              ul.lista-ul--color.recurso-suelos-arenosos__lista(data-aos="fade-down")
                li
                  i.fas.fa-seedling
                  p.mb-0 Registrar la ubicación de la maquinaria durante el recorrido por el lote.

                li
                  i.fas.fa-seedling
                  p.mb-0 Relacionar los datos de rendimiento con coordenadas geográficas.

                li
                  i.fas.fa-seedling
                  p.mb-0 Identificar sectores con diferencias en la productividad.

                li
                  i.fas.fa-seedling
                  p.mb-0 Guiar recorridos y facilitar el seguimiento de las labores.

                li
                  i.fas.fa-seedling
                  p.mb-0 Generar información georreferenciada para elaborar mapas de rendimiento.

          .col-xl-5.col-lg-5.d-none.d-lg-flex.align-items-center
            figure.mb-0.w-100(data-aos="fade-left")
              img.w-100(src='@/assets/curso/temas/t4/img-03.svg', alt='')

      .row.justify-content-center.align-items-center.mb-0
        .col-lg-4.col-md-6.d-none.d-lg-block
          figure.mb-0(data-aos="fade-right")
            img(src='@/assets/curso/temas/t4/img-04.png', alt='')

        .col-lg-8.col-12
          p.mb-3 La combinación de sensores y sistemas GNSS permite registrar información durante el desplazamiento de la cosechadora. Por ejemplo, mientras el sensor de rendimiento mide la cantidad de grano recolectado, el sistema GNSS registra la ubicación geográfica correspondiente.

          .cajon.C02.color-primario.px-4.py-3.mb-3
            p.mb-0(data-aos="fade-down") Esta integración permite relacionar los datos obtenidos con diferentes sectores del terreno y disponer de información para analizar el comportamiento productivo del cultivo.

          p.mb-0 En consecuencia, estas tecnologías contribuyen al seguimiento de la cosecha, la identificación de variaciones en el rendimiento y la planificación de futuras labores agrícolas.
      
      Separador

      #t_4_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 4.2 Configuración de equipos y #[em software]

      p La configuración de los equipos y programas informáticos utilizados en la agricultura de precisión permite adaptar sus funciones a las condiciones del cultivo y a los requerimientos de la cosecha. Este proceso facilita la captura, el procesamiento y el almacenamiento de información para realizar un seguimiento adecuado de las labores agrícolas.
      p.mb-4 Los equipos de agricultura de precisión deben configurarse de acuerdo con las características de la maquinaria, los sensores instalados y las condiciones de operación. Entre los principales aspectos se encuentran:

      .row.justify-content-center.align-items-center.mb-4.slyder-etapas-bg(data-aos="flip-up")
        SlyderF.color-acento-botones(columnas="col-md-6 col-xl-4")
          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t4/img-05.svg' alt='')
            h4.text-center Identificación del equipo
            p.text-center Registrar el tipo de maquinaria, sus características y los dispositivos tecnológicos incorporados.

          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t4/img-06.svg' alt='')
            h4.text-center Configuración de sensores
            p.text-center Verificar que los sensores estén conectados y configurados para registrar correctamente variables como rendimiento, humedad y flujo de grano.

          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t4/img-07.svg' alt='')
            h4.text-center Configuración del GNSS
            p.text-center Establecer el sistema de posicionamiento y comprobar la recepción de señales satelitales para registrar la ubicación de la maquinaria.

          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t4/img-08.svg' alt='')
            h4.text-center Definición de parámetros de trabajo
            p.text-center Introducir información relacionada con el cultivo, el lote y las unidades de medida requeridas.

          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t4/img-09.svg' alt='')
            h4.text-center Verificación de funcionamiento
            p.text-center Comprobar que los dispositivos recopilen y transmitan la información correctamente.

      p.mb-4 El #[em software] permite recibir, organizar, procesar y analizar los datos obtenidos mediante los sensores y sistemas de posicionamiento. Estas herramientas facilitan la gestión de la información generada durante la cosecha. Entre sus principales funciones se encuentran:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 10.
            span #[em Software] utilizado en agricultura de precisión

          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(style="width: 25%") Función
                  th(style="width: 75%") Descripción
              tbody
                tr
                  td Gestión de información
                  td Permite registrar datos del cultivo, los lotes y las actividades agrícolas.
                tr
                  td Procesamiento de datos
                  td Organiza la información recopilada por los sensores y los equipos.
                tr
                  td Georreferenciación
                  td Relaciona los datos de la cosecha con su ubicación geográfica.
                tr
                  td Análisis de rendimiento
                  td Facilita la evaluación de la productividad en diferentes sectores del terreno.
                tr
                  td Generación de mapas
                  td Permite representar espacialmente los resultados de la cosecha.
                tr
                  td Almacenamiento y exportación
                  td Facilita guardar y compartir los archivos generados durante las operaciones.

      p.mb-0 Una configuración correcta permite que los equipos y el #[em software] trabajen de manera coordinada, reduce errores en la captura de información y facilita el análisis de los resultados. Por ello, antes de iniciar la cosecha es necesario comprobar la conexión de los dispositivos, la configuración de los parámetros y la correspondencia entre los datos registrados y el lote de trabajo.

      Separador

      #t_4_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 4.3 Monitores de rendimiento y recolección de datos

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col-12
          figure.mb-0
            img.w-100(src='@/assets/curso/temas/t4/img-10.png', alt='')

          .recurso-tiempo__nota
            p.mb-0(data-aos="fade-down") Los monitores de rendimiento son dispositivos electrónicos utilizados en maquinaria agrícola, especialmente en cosechadoras combinadas, para medir y registrar información relacionada con la cantidad de producto recolectado durante la cosecha. Estos sistemas integran sensores, equipos de posicionamiento satelital y una unidad de procesamiento que permite asociar los datos de producción con la ubicación geográfica del terreno.

      p La información recopilada permite conocer las variaciones del rendimiento dentro de un lote, identificar zonas con diferentes niveles de productividad y disponer de registros técnicos para evaluar los resultados de la cosecha y apoyar la toma de decisiones en futuros ciclos de producción.
      p.mb-4 Un monitor de rendimiento integra diferentes dispositivos que permiten medir, procesar y almacenar información durante la operación de la maquinaria. Entre sus principales componentes se encuentran:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 11.
            span Componentes de un monitor de rendimiento

          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(style="width: 25%") Componente
                  th(style="width: 75%") Función
              tbody
                tr
                  td Sensor de flujo de grano
                  td Mide la cantidad de grano que ingresa al sistema de almacenamiento de la cosechadora durante la recolección.
                tr
                  td Sensor de humedad
                  td Determina el contenido de humedad del grano recolectado, dato importante para interpretar el rendimiento y evaluar las condiciones del producto.
                tr
                  td Sensor de velocidad
                  td Registra la velocidad de desplazamiento de la máquina para apoyar el cálculo del rendimiento por unidad de superficie.
                tr
                  td Receptor GNSS
                  td Registra la ubicación geográfica de la maquinaria y permite asociar los datos de producción con puntos específicos del lote.
                tr
                  td Consola o monitor
                  td Recibe, procesa y presenta la información recopilada por los sensores. También permite consultar y almacenar los registros de la operación. 

      p.mb-4 Los componentes pueden variar según el fabricante, el modelo de la cosechadora y el nivel tecnológico del sistema instalado.

      .row.justify-content-center.align-items-stretch.mb-4
        .col-lg-1.col-md-2.d-none.d-md-flex.align-items-center
          figure.mb-0.w-100(data-aos="fade-right")
            img(src='@/assets/curso/temas/t4/img-11.svg', alt='')

        .col-lg-11.col-md-10.col-12
          .recurso-valores-texto.d-flex.align-items-center
            p.mb-0(data-aos="fade-down") Durante la operación, los sensores registran información de manera continua o a intervalos definidos por el sistema. Estos datos se relacionan con la ubicación geográfica de la máquina para determinar cómo varía la producción en diferentes sectores del terreno.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") De manera general, la recolección de datos comprende las siguientes actividades:

      .row.justify-content-center.mb-3
        .col.col-lg-6.col-12.order-lg-1.order-2
          LineaTiempoD.color-acento-botones.especial.mb-4
            .row(numero="1" titulo="Registro de la ubicación")
              .col-12.mb-0
                p.mb-0 El receptor GNSS determina la posición de la cosechadora durante su desplazamiento por el lote.

            .row(numero="2" titulo="Medición del flujo de producto")
              .col-12.mb-0
                p.mb-0 El sensor correspondiente registra la cantidad de grano que ingresa al sistema de almacenamiento.

            .row(numero="3" titulo="Medición de humedad")
              .col-12.mb-0
                p.mb-0 El sensor registra el contenido de humedad del producto recolectado.

            .row(numero="4" titulo="Registro de la operación")
              .col-12.mb-0
                p.mb-0 El sistema integra los datos de producción, humedad, velocidad y ubicación geográfica.

            .row(numero="5" titulo="Procesamiento y almacenamiento")
              .col-12.mb-0
                p.mb-0 El monitor procesa y guarda la información para su consulta y análisis posterior.

        .col.col-lg-6.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure(data-aos="fade-left")
            img(src='@/assets/curso/temas/t4/img-12.png', alt='')

      p.mb-4 Los registros generados por el monitor de rendimiento proporcionan información que permite analizar el comportamiento productivo del cultivo. Entre los datos que pueden obtenerse se encuentran:

      .tarjeta--container.row.mb-4.tema2-cinco-referentes
        .col-md.tarjeta.color-primario.verde-oscuro.p-4
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t4/img-13.svg', alt='')
          h4.text-center Rendimiento del cultivo
          p.text-center Cantidad de producto recolectado por unidad de superficie, generalmente expresada en toneladas por hectárea (t/ha) o kilogramos por hectárea (kg/ha).

        .col-md.tarjeta.color-primario.verde.p-4
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t4/img-14.svg', alt='')
          h4.text-center Contenido de humedad
          p.text-center Puede afectar la humedad del porcentaje de agua presente en el producto recolectado.

        .col-md.tarjeta.color-acento-botones.cafe.p-4
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t4/img-15.svg', alt='')
          h4.text-center Ubicación geográfica
          p.text-center Coordenadas que permiten identificar el sector del lote donde se obtuvo cada registro.

        .col-md.tarjeta.color-acento-contenido.naranja.p-4
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t4/img-16.svg', alt='')
          h4.text-center Variabilidad del rendimiento
          p.text-center Diferencias en la productividad entre las distintas zonas del terreno.

        .col-md.tarjeta.color-acento-contenido.rosa.p-4
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t4/img-17.svg', alt='')
          h4.text-center Superficie cosechada
          p.text-center Extensión del área recorrida y recolectada por la maquinaria.

      .row.justify-content-center.align-items-center.mb-0
        .col-lg-5.col-md-6.d-none.d-lg-block
          figure.mb-0(data-aos="fade-right")
            img(src='@/assets/curso/temas/t4/img-18.png', alt='')

        .col-lg-7.col-12
          p.mb-3 El análisis de esta información facilita la identificación de zonas de mayor o menor productividad, la comparación de resultados entre sectores del lote y la generación de registros para evaluar las labores agrícolas. También permite aportar información para la elaboración de mapas de rendimiento, tema que se desarrolla en el siguiente apartado.

          .cajon.C01.color-secundario.px-4.py-3.mb-3
            p.mb-0(data-aos="fade-down") La recolección de datos durante la cosecha permite evaluar el rendimiento del cultivo, identificar variaciones en la productividad y reconocer zonas que requieren un manejo diferenciado. Además, facilita la comparación entre ciclos agrícolas y proporciona información técnica para planear futuras labores y mejorar los procesos productivos.

          p.mb-0 En este sentido, los monitores de rendimiento contribuyen a la agricultura de precisión al convertir los registros de cosecha en información útil para la toma de decisiones.

      Separador

      #t_4_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 4.4 Mapas de rendimiento y archivos de trabajo

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col-12
          figure.mb-0
            img.w-100(src='@/assets/curso/temas/t4/img-19.png', alt='')

          .recurso-tiempo__nota
            p.mb-0(data-aos="fade-down") Los mapas de rendimiento son representaciones gráficas que permiten identificar la distribución de la producción agrícola en diferentes sectores de un lote. Se elaboran a partir de los datos registrados por los monitores de rendimiento y los sistemas de posicionamiento GNSS durante la cosecha. Esta información permite reconocer las zonas con mayor o menor productividad y analizar su comportamiento.

      p.mb-4 Para generar un mapa de rendimiento, los datos recopilados durante la cosecha se procesan mediante programas especializados de agricultura de precisión. De manera general, este procedimiento comprende:

      .BG06.BG06-cols6.px-md-5.p-lg-0.p-4.mb-4
        .row.justify-content-center.align-items-end.my-0.BG06-row
          .col-lg-4.col-md-8.col-sm-6.mb-md-4.mb-sm-4.desktop
            figure(data-aos="zoom-in")
              img(src='@/assets/curso/temas/t4/img-20.png', alt='')

          .col-lg-8
            SlyderF.custom.color-acento-botones(columnas="col-lg-6 col-xl-6")
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src='@/assets/curso/temas/t4/img-21.svg', alt='')
                h4.text-center Recolección de datos
                p.text-center Registro de la cantidad de producto cosechado, humedad y ubicación geográfica.

              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src='@/assets/curso/temas/t4/img-22.svg', alt='')
                h4.text-center Organización de la información
                p.text-center Revisión de los registros y corrección de posibles errores o datos inconsistentes.

              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src='@/assets/curso/temas/t4/img-23.svg', alt='')
                h4.text-center Procesamiento
                p.text-center Integración de los datos de rendimiento con las coordenadas geográficas.

              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src='@/assets/curso/temas/t4/img-24.svg', alt='')
                h4.text-center Generación del mapa
                p.text-center Representación de los resultados mediante colores o rangos que indican las diferencias de productividad en el lote.

              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src='@/assets/curso/temas/t4/img-25.svg', alt='')
                h4.text-center Análisis de resultados
                p.text-center Identificación de zonas con distintos niveles de rendimiento para orientar decisiones de manejo agrícola.

      p.mb-4 La interpretación de estos mapas facilita la identificación de variaciones en la producción y permite relacionarlas con factores como las condiciones del suelo, la disponibilidad de agua, el estado del cultivo y las prácticas de manejo.

      .row.justify-content-center.align-items-stretch.mb-4
        .col-lg-1.col-md-2.d-none.d-md-flex.align-items-center
          figure.mb-0.w-100(data-aos="fade-right")
            img(src='@/assets/curso/temas/t4/img-26.svg', alt='')

        .col-lg-11.col-md-10.col-12
          .recurso-valores-texto.d-flex.align-items-center
            p.mb-0(data-aos="fade-down") Los archivos de trabajo son documentos digitales que almacenan información relacionada con los lotes, las máquinas y las operaciones agrícolas. En las labores de cosecha, permiten conservar y transferir los registros generados por los equipos y los programas de agricultura de precisión.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Estos archivos pueden contener información como:
      
      .row.justify-content-center.align-items-stretch.mb-4.recurso-texturas-suelo
        .col-xl-7.col-lg-7.col-12
          .recurso-texturas-suelo__contenido.rounded-3(style="background-color: #F8EDD3")
            ol.lista-ol--cuadro.lista-ol--separador.recurso-texturas-suelo__lista
              li
                .lista-ol--cuadro__vineta
                  span 1
                span #[b Datos del lote:] identificación, ubicación, límites y superficie del terreno.

              li
                .lista-ol--cuadro__vineta
                  span 2
                span #[b Información del cultivo:] especie, variedad y ciclo de producción.

              li
                .lista-ol--cuadro__vineta
                  span 3
                span #[b Registros de cosecha:] fecha, rendimiento, humedad y ubicación de los datos.

              li
                .lista-ol--cuadro__vineta
                  span 4
                span #[b Información de la maquinaria:] equipo utilizado y parámetros de operación.

              li
                .lista-ol--cuadro__vineta
                  span 5
                span #[b Mapas y reportes:] resultados del rendimiento y registros de las actividades realizadas.

        .col-xl-5.col-lg-5.d-none.d-lg-flex.align-items-center
          figure.mb-0.w-100(data-aos="fade-left")
            img.w-100(src='@/assets/curso/temas/t4/img-27.svg', alt='')

      p.mb-4 Los archivos pueden almacenarse en dispositivos de memoria o transferirse entre equipos y programas compatibles, según las características del sistema utilizado.
      
      .row.justify-content-center.align-items-center.mb-0
        .col-lg-6.col-md-6.d-none.d-lg-block
          figure.mb-0(data-aos="fade-right")
            img(src='@/assets/curso/temas/t4/img-28.png', alt='')

        .col-lg-6.col-12
          .cajon.C02.color-primario.px-4.py-3.mb-4
            p.mb-0(data-aos="fade-down") Los mapas de rendimiento y los archivos de trabajo permiten conservar información georreferenciada de las actividades de cosecha, comparar resultados entre lotes o ciclos productivos e identificar sectores que requieren atención. Además, facilitan el seguimiento de las operaciones y proporcionan información técnica para planear futuras labores y mejorar el manejo del cultivo.

          p.mb-0 Por tanto, estas herramientas contribuyen al aprovechamiento de los datos obtenidos mediante la agricultura de precisión y respaldan la toma de decisiones orientadas a optimizar la productividad agrícola.
      
</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
