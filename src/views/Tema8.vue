<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.tema8-rv.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 8
        h1 Acciones de mejora en el proceso de cosecha

      .row.justify-content-center.align-items-center.mb-0
        .col-lg-6.col-md-6.d-none.d-lg-block
          figure.mb-0(data-aos="fade-right")
            img(src='@/assets/curso/temas/t8/img-01.png', alt='')

        .col-lg-6.col-12
          .cajon.C02.color-primario.px-4.py-3.mb-3
            p.mb-0(data-aos="fade-down") Las acciones de mejora permiten optimizar las actividades de cosecha a partir de la evaluación de los resultados obtenidos durante la recolección. Para ello, es necesario analizar la información relacionada con el rendimiento, las pérdidas de producto, la calidad de la cosecha, el funcionamiento de la maquinaria y el cumplimiento de los procedimientos técnicos.

          p.mb-0 Este proceso facilita la identificación de dificultades y oportunidades de mejora, así como la definición de medidas orientadas a corregir las desviaciones y fortalecer el desempeño de las operaciones. Asimismo, requiere documentar los resultados mediante informes que permitan hacer seguimiento a las actividades y verificar la efectividad de las acciones implementadas.

      Separador

      #t_8_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 8.1 Elaboración de informes de cosecha

      .row.justify-content-center.mb-4
        .col-12
          .recurso-presupuesto.recurso-presupuesto--codificacion.recurso-presupuesto--suelo-t1
            .row.g-0.align-items-stretch
              .col-lg-7.col-12.recurso-presupuesto__contenido
                p Los informes de cosecha son documentos que recopilan y organizan la información obtenida durante las actividades de recolección. Su elaboración permite dejar constancia de las condiciones en las que se desarrolló el proceso, los recursos utilizados, los resultados alcanzados y las situaciones que afectaron las labores.

                .row.g-2
                  .col-auto
                    img.recurso-presupuesto__icono(src='@/assets/curso/temas/t8/img-03.svg', alt='')
                  .col
                    p.mb-0 Estos documentos constituyen una herramienta para el seguimiento de las operaciones agrícolas y proporcionan información útil para evaluar el desempeño de la maquinaria, el rendimiento del cultivo y las pérdidas registradas.

              .col-lg-5.col-12.recurso-presupuesto__imagen
                img(src='@/assets/curso/temas/t8/img-02.png', alt='')

      p.mb-4 La estructura del informe puede variar según el tipo de cultivo, el sistema de recolección y los requerimientos de la unidad productiva. Sin embargo, generalmente incluye los siguientes aspectos:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 21.
            span Información que debe contener un informe de cosecha

          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(style="width: 34%" scope="col") Información
                  th(style="width: 66%" scope="col") Descripción
              tbody
                tr
                  td Datos generales
                  td Nombre de la unidad productiva, identificación del lote, cultivo, variedad y fecha de cosecha.
                tr
                  td Condiciones del cultivo
                  td Estado de desarrollo, grado de madurez y condiciones generales del producto.
                tr
                  td Área cosechada
                  td Superficie intervenida durante las actividades de recolección.
                tr
                  td Recursos utilizados
                  td Maquinaria, equipos, herramientas y personal participante.
                tr
                  td Condiciones de operación
                  td Tiempo de trabajo, velocidad de operación y ajustes realizados a los equipos.
                tr
                  td Producción obtenida
                  td Cantidad de producto recolectado y rendimiento por unidad de superficie.
                tr
                  td Pérdidas de cosecha
                  td Cantidad de producto que quedó en el terreno o se perdió durante las operaciones.
                tr
                  td Calidad del producto
                  td Condiciones físicas, humedad, limpieza, uniformidad y posibles daños.
                tr
                  td Novedades y dificultades
                  td Fallas de maquinaria, interrupciones, condiciones ambientales u otras situaciones presentadas.
                tr
                  td Recomendaciones
                  td Acciones propuestas para corregir dificultades y mejorar futuras cosechas.

      p.mb-4 Para elaborar un informe de cosecha es necesario recopilar los registros generados durante las actividades, verificar la información y organizar los resultados de manera clara y coherente. Este proceso comprende:

      .row.justify-content-center.align-items-center.mb-4.slyder-etapas-bg(data-aos="flip-up")
        SlyderF.color-acento-botones(columnas="col-md-6 col-xl-4")
          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t8/img-04.svg' alt='')
            h4.text-center Recopilación de información
            p.text-center Reunir los registros de producción, rendimiento, pérdidas, calidad y funcionamiento de los equipos.

          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t8/img-05.svg' alt='')
            h4.text-center Verificación de datos
            p.text-center Comprobar que la información esté completa y corresponda al lote y periodo de cosecha.

          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t8/img-06.svg' alt='')
            h4.text-center Organización de resultado
            p.text-center Clasificar los datos y utilizar tablas, gráficos o registros fotográficos cuando sean pertinentes.

          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t8/img-07.svg' alt='')
            h4.text-center Descripción de novedades
            p.text-center Documentar las dificultades, fallas e interrupciones presentadas durante las labores.

          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t8/img-08.svg' alt='')
            h4.text-center Formulación de recomendaciones
            p.text-center Establecer propuestas de mejora a partir de los resultados obtenidos.

          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t8/img-09.svg' alt='')
            h4.text-center Presentación del informe
            p.text-center Organizar el documento con los datos generales, resultados, conclusiones y recomendaciones.

      p.mb-0 La elaboración de informes permite conservar información técnica de cada cosecha, facilitar la comparación entre periodos productivos y proporcionar elementos para la toma de decisiones en la unidad agrícola.

      Separador

      #t_8_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 8.2 Análisis de resultados e identificación de oportunidades de mejora

      p El análisis de resultados consiste en examinar la información recopilada durante la cosecha para determinar el nivel de cumplimiento de los parámetros técnicos y reconocer los aspectos que requieren ajustes. Este proceso permite relacionar los resultados obtenidos con las condiciones del cultivo, la operación de la maquinaria y los procedimientos aplicados.
      p.mb-4 Para evaluar el desempeño del proceso se pueden considerar los siguientes aspectos:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 22.
            span Análisis de los resultados de cosecha

          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(style="width: 34%" scope="col") Aspecto evaluado
                  th(style="width: 66%" scope="col") Análisis requerido
              tbody
                tr
                  td Rendimiento agrícola
                  td Comparar la producción obtenida con el rendimiento esperado o los registros de ciclos anteriores.
                tr
                  td Pérdidas de cosecha
                  td Identificar la cantidad de producto perdido y los mecanismos de la maquinaria donde se presentan las mayores pérdidas.
                tr
                  td Calidad del producto
                  td Determinar si el producto cumple con las características requeridas para su comercialización, almacenamiento o procesamiento.
                tr
                  td Funcionamiento de la maquinaria
                  td Evaluar el desempeño de los equipos, los ajustes realizados y las fallas presentadas.
                tr
                  td Tiempo de operación
                  td Analizar la duración de las actividades, las interrupciones y los tiempos improductivos.
                tr
                  td Uso de recursos
                  td Revisar el aprovechamiento de maquinaria, combustible, mano de obra y demás recursos utilizados.

      p.mb-4 A partir del análisis de los resultados se identifican situaciones que pueden optimizarse. Algunas oportunidades de mejora durante la cosecha son:

      .row.justify-content-center.align-items-stretch.mb-4.recurso-lista-muestreo
        .col-lg-4.col-md-6.d-none.d-lg-flex.align-items-center.justify-content-center
          figure.mb-0(data-aos="fade-right")
            img(src='@/assets/curso/temas/t8/img-10.png', alt='')

        .col-lg-8.col-12
          ol.lista-ol--cuadro.lista-ol--separador.recurso-lista-muestreo__cajon(data-aos="fade-left")
            li
              .lista-ol--cuadro__vineta
                span 1
              span Mejorar la planificación de los recorridos y los tiempos de operación.

            li
              .lista-ol--cuadro__vineta
                span 2
              span Fortalecer el mantenimiento preventivo de los equipos.

            li
              .lista-ol--cuadro__vineta
                span 3
              span Capacitar a los operadores en el manejo de maquinaria y herramientas de agricultura de precisión.

            li
              .lista-ol--cuadro__vineta
                span 4
              span Optimizar las actividades de acopio, manipulación y transporte del producto.

            li
              .lista-ol--cuadro__vineta
                span 5
              span Mejorar los procedimientos de registro y seguimiento de la información.

            li
              .lista-ol--cuadro__vineta
                span 6
              span Implementar prácticas que favorezcan el aprovechamiento de los residuos de cosecha.

      p No todas las situaciones identificadas requieren atención inmediata. Por esta razón, es necesario establecer prioridades considerando su impacto en la producción, la calidad del producto, la seguridad de los trabajadores, los costos y el funcionamiento de los equipos.
      p.mb-4 Esta priorización facilita la selección de las acciones que deben implementarse primero y permite orientar los recursos hacia los aspectos que requieren mayor atención.

      .row.justify-content-center.align-items-stretch.mb-0
        .col-lg-1.col-md-2.d-none.d-md-flex.align-items-center
          figure.mb-0.w-100(data-aos="fade-right")
            img(src='@/assets/curso/temas/t8/img-11.svg', alt='')

        .col-lg-11.col-md-10.col-12
          .recurso-valores-texto.d-flex.align-items-center
            p.mb-0(data-aos="fade-down") El análisis de resultados y la identificación de oportunidades de mejora constituyen la base para establecer acciones correctivas y preventivas que contribuyan al fortalecimiento del proceso de cosecha.
      
      Separador

      #t_8_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 8.3 Acciones y ciclos de mejora

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col-12
          figure.mb-0
            img.w-100(src='@/assets/curso/temas/t8/img-12.png', alt='')

          .recurso-tiempo__nota
            p.mb-0(data-aos="fade-down") Las acciones de mejora son medidas que se implementan para corregir fallas, reducir desviaciones y optimizar el desempeño de las actividades de cosecha. Se establecen a partir de los resultados de la supervisión y evaluación, considerando las causas de los problemas identificados y los objetivos que se pretenden alcanzar.

      p.mb-4 Las acciones pueden orientarse a corregir situaciones presentadas o prevenir su repetición. Entre ellas se encuentran:

      .row.justify-content-center.mb-4(data-aos="flip-down")
        .col-xl-4.col-lg-8.mb-4.mb-xl-5
          .crd.crd--grayGrad
            .bottomCircle.mb-5
              figure
                img(src="@/assets/curso/temas/t8/img-13.svg", alt="").img80.m-auto
            h4.text-center Acciones correctivas
            p.text-center Se aplican para eliminar las causas de una falla o situación no deseada que ya se presentó. Por ejemplo, ajustar el sistema de limpieza de una cosechadora cuando se identifican pérdidas de grano por una separación inadecuada.

        .col-xl-4.col-lg-8.mb-4.mb-xl-5
          .crd.crd--grayGrad
            .bottomCircle.mb-5
              figure
                img(src="@/assets/curso/temas/t8/img-14.svg", alt="").img80.m-auto
            h4.text-center Acciones preventivas
            p.text-center Se orientan a evitar situaciones que puedan afectar las actividades de cosecha. Por ejemplo, realizar inspecciones y mantenimiento de la maquinaria antes de iniciar la temporada de recolección.

        .col-xl-4.col-lg-8.mb-4.mb-xl-5
          .crd.crd--grayGrad
            .bottomCircle.mb-5
              figure
                img(src="@/assets/curso/temas/t8/img-15.svg", alt="").img80.m-auto
            h4.text-center Acciones de optimización
            p.text-center Buscan mejorar el desempeño de una actividad que ya se desarrolla adecuadamente. Por ejemplo, reorganizar los recorridos de las máquinas para reducir los tiempos de desplazamiento durante la cosecha.

      p.mb-4 El ciclo PHVA (planear, hacer, verificar y actuar) es una metodología que permite organizar la implementación y el seguimiento de las acciones de mejora. Su aplicación facilita la revisión permanente de los procedimientos y la incorporación de ajustes a partir de los resultados obtenidos, como se presenta a continuación:

      .row.justify-content-center.mb-4.figura-flujo-ajuste(data-aos="flip-up")
        .col-lg-10.col-12
          .titulo-sexto.color-acento-contenido
            h5 Figura 1.
            span Ciclo PHVA aplicado a la mejora continua del proceso de cosecha
        .col-10
          figure.desktop.mb-0
            img(src='@/assets/curso/temas/t8/figura-1-1.svg', alt='En la figura 1 se presenta un diagrama circular del ciclo PHVA aplicado al proceso de cosecha, que contiene sus cuatro etapas: planear las acciones de mejora, hacer o implementar las actividades definidas, verificar los resultados obtenidos y actuar mediante ajustes o medidas para fortalecer continuamente el proceso.')
        .col-10
          figure.movil.mb-0
            img(src='@/assets/curso/temas/t8/figura-1-2.svg', alt='En la figura 1 se presenta un diagrama circular del ciclo PHVA aplicado al proceso de cosecha, que contiene sus cuatro etapas: planear las acciones de mejora, hacer o implementar las actividades definidas, verificar los resultados obtenidos y actuar mediante ajustes o medidas para fortalecer continuamente el proceso.')

      .row.justify-content-center.recurso-intro-sin-img-console.mb-4
        .col.col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t8/img-16.png', alt='')
        .col.col-lg-7.col-12.order-lg-2.order-2
          .row.mb-0
            p.mb-4 La implementación de una acción de mejora requiere seguimiento para determinar su efectividad. Para ello, se deben establecer indicadores, responsables y periodos de evaluación que permitan comparar los resultados antes y después de su aplicación.
            .cajon.cajon.C02.color-primario.px-4.py-4.mb-4
              p.mb-0 Por ejemplo, si se identifica un nivel elevado de pérdidas de grano durante la cosecha, se puede ajustar el sistema de trilla y limpieza de la maquinaria. Posteriormente, se cuantifican nuevamente las pérdidas y se comparan los resultados para determinar si el ajuste fue efectivo.
            p La aplicación del ciclo de mejora continua permite fortalecer los procedimientos, optimizar el uso de los recursos, reducir las pérdidas y mejorar la calidad y el rendimiento de la cosecha.

</template>

<script>
export default {
  name: 'Tema8',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
