<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.tema7-rv.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 7
        h1 Evaluación y supervisión de la cosecha mecanizada

      .row.justify-content-center
        .col-12
          .recurso-presupuesto.recurso-presupuesto--codificacion.recurso-presupuesto--suelo-t1
            .row.g-0.align-items-stretch
              .col-lg-7.col-12.recurso-presupuesto__contenido.order-lg-2
                p.mb-0 La evaluación y supervisión de la cosecha mecanizada comprende las actividades de seguimiento y análisis que permiten determinar si la recolección se desarrolla de acuerdo con los parámetros técnicos establecidos. Este proceso facilita la verificación del funcionamiento de la maquinaria, la calidad del producto, el rendimiento obtenido y las pérdidas que pueden presentarse durante las labores.
                
                .row.g-2
                  .col-auto
                    img.recurso-presupuesto__icono(src='@/assets/curso/temas/t7/img-02.svg', alt='')
                  .col
                    p.mb-0 Asimismo, permite identificar fallas o desviaciones en la operación, analizar sus posibles causas y establecer medidas correctivas para mejorar el desempeño de los equipos y aprovechar adecuadamente la producción agrícola.

              .col-lg-5.col-12.recurso-presupuesto__imagen.order-lg-1
                img(src='@/assets/curso/temas/t7/img-01.png', alt='')

      Separador

      #t_7_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 7.1 Parámetros de evaluación de la cosecha

      p.mb-4 La evaluación de la cosecha mecanizada requiere establecer parámetros que permitan comprobar el cumplimiento de las condiciones técnicas de recolección. Estos indicadores proporcionan información sobre el desempeño de la maquinaria, la eficiencia de las operaciones y las características del producto obtenido. A continuación, se describen los parámetros principales que se pueden aplicar en la evaluación:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 17.
            span Principales parámetros de evaluación

          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(style="width: 24%" scope="col") Parámetro
                  th(style="width: 76%" scope="col") Descripción
              tbody
                tr
                  td Capacidad de trabajo
                  td Superficie o cantidad de producto que la maquinaria puede recolectar durante un periodo determinado.
                tr
                  td Rendimiento del cultivo
                  td Cantidad de producto obtenido por unidad de superficie, generalmente expresada en kg/ha o t/ha.
                tr
                  td Velocidad de operación
                  td Velocidad de desplazamiento de la maquinaria durante la recolección.
                tr
                  td Pérdidas de cosecha
                  td Cantidad de producto que queda en el terreno o se pierde durante las operaciones de recolección y procesamiento.
                tr
                  td Calidad del producto
                  td Condiciones físicas y comerciales del producto recolectado, como integridad, limpieza, humedad y uniformidad.
                tr
                  td Eficiencia de la maquinaria
                  td Capacidad del equipo para realizar la cosecha de acuerdo con las condiciones de trabajo y los ajustes establecidos.
                tr
                  td Tiempo de operación
                  td Tiempo empleado en las actividades de recolección, incluidos los periodos de trabajo y las interrupciones.                 

      .row.justify-content-center.align-items-stretch.mb-4
        .col-lg-1.col-md-2.d-none.d-md-flex.align-items-center
          figure.mb-0.w-100(data-aos="fade-right")
            img(src='@/assets/curso/temas/t7/img-03.svg', alt='')

        .col-lg-11.col-md-10.col-12
          .recurso-valores-texto.d-flex.align-items-center
            p.mb-0(data-aos="fade-down") El análisis de estos parámetros permite comparar los resultados obtenidos con los valores y criterios técnicos establecidos, identificar desviaciones y determinar si es necesario realizar ajustes en la maquinaria o en los procedimientos de recolección.

      p.mb-0 De esta manera, la evaluación proporciona información para supervisar el proceso, reducir pérdidas y mejorar la eficiencia de las labores de cosecha.

      Separador

      #t_7_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 7.2 Calidad y rendimiento de la cosecha

      p La calidad y el rendimiento son indicadores fundamentales para evaluar los resultados de la cosecha mecanizada. La calidad se relaciona con las características físicas, fisiológicas y comerciales del producto recolectado, mientras que el rendimiento expresa la cantidad de producción obtenida por unidad de superficie.
      p.mb-4 La calidad del producto cosechado depende de las condiciones del cultivo, el momento de recolección y el funcionamiento de la maquinaria. Para evaluarla se consideran los siguientes criterios:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 18.
            span Calidad de la cosecha

          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(style="width: 24%" scope="col") Criterio
                  th(style="width: 76%" scope="col") Descripción
              tbody
                tr
                  td Integridad física
                  td Conservación del producto, evitando golpes, cortes, rupturas o daños.
                tr
                  td Limpieza
                  td Ausencia de tierra, residuos vegetales y otros materiales extraños.
                tr
                  td Humedad
                  td Contenido de agua adecuado según el destino y las condiciones de conservación del producto.
                tr
                  td Uniformidad
                  td Similitud en tamaño, forma y estado de madurez.
                tr
                  td Condición sanitaria
                  td Ausencia de daños ocasionados por plagas, enfermedades o contaminación.

      p.mb-4 Una recolección adecuada debe conservar las características del producto y evitar daños que afecten su comercialización, almacenamiento o procesamiento.

      .tarjeta.c01.rounded-0.p-3.p-md-4.mb-4(data-aos="flip-up")
        .row.align-items-center
          .col-lg-9.col-12
            p.mb-4 El rendimiento corresponde a la cantidad de producto recolectado en una superficie determinada. Este indicador permite evaluar la productividad del cultivo y analizar la eficiencia de las operaciones de cosecha.

            p.mb-2 Se calcula mediante la siguiente relación:

            .bg-white.rounded-3.shadow-sm.p-3.p-md-4.mb-4.d-flex.flex-wrap.align-items-center.justify-content-center.gap-2.text-center.fw-bold.fs-4(role="math" aria-label="Rendimiento en toneladas por hectárea igual a producción total en toneladas dividida entre superficie cosechada en hectáreas")
              span Rendimiento (t/ha) =
              .d-inline-flex.flex-column
                span.border-bottom.border-2.border-dark.px-2.pb-1 Producción total (t)
                span.px-2.pt-1 Superficie cosechada (ha)

            p.mb-0 Por ejemplo, si se recolectan 42 toneladas de grano en un área de 6 hectáreas, el rendimiento es de 7 toneladas por hectárea (7 t/ha).

          .col-lg-3.d-none.d-lg-block
            figure.mb-0
              img.w-100(src='@/assets/curso/temas/t7/img-04.png', alt='')

      .row.justify-content-center.align-items-center.mb-3
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Entre los principales factores que influyen en la calidad y el rendimiento se encuentran:

      .tarjeta--container.row.mb-4.tema2-cinco-referentes
        .col-md.tarjeta.color-primario.verde-oscuro.p-4
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t7/img-05.svg', alt='')
          p.text-center.mb-0 #[b Estado de madurez y condiciones del cultivo.]

        .col-md.tarjeta.color-primario.verde.p-4
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t7/img-06.svg', alt='')
          p.text-center.mb-0 #[b Calibración y ajustes de la maquinaria.]

        .col-md.tarjeta.color-acento-botones.cafe.p-4
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t7/img-07.svg', alt='')
          p.text-center.mb-0 #[b Velocidad de operación durante la recolección.]

        .col-md.tarjeta.color-acento-contenido.naranja.p-4
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t7/img-08.svg', alt='')
          p.text-center.mb-0 #[b Condiciones del terreno y del ambiente.]

        .col-md.tarjeta.color-acento-contenido.rosa.p-4
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t7/img-09.svg', alt='')
          p.text-center.mb-0 #[b Pérdidas y daños ocasionados durante la cosecha.]

      p.mb-0 En conclusión, la evaluación de la calidad y el rendimiento permite determinar los resultados de la cosecha mecanizada, identificar oportunidades de mejora y orientar decisiones para optimizar la productividad agrícola.

      Separador

      #t_7_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 7.3 Identificación y cuantificación de pérdidas

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-5.d-none.d-lg-block
          figure.mb-0(data-aos="fade-right")
            img(src='@/assets/curso/temas/t7/img-10.png', alt='')

        .col-lg-7.col-12
          .cajon.C02.color-primario.px-4.py-3.mb-3
            p.mb-0(data-aos="fade-down") Las pérdidas de cosecha corresponden a la cantidad de producto agrícola que no se recolecta o que se pierde durante las operaciones de corte, alimentación, trilla, separación, limpieza y almacenamiento en la maquinaria. Estas pérdidas pueden afectar el rendimiento, reducir el aprovechamiento de la producción y generar disminuciones económicas.

          p.mb-4 Su identificación y cuantificación permiten reconocer las causas, evaluar el desempeño de los equipos y establecer ajustes para mejorar la eficiencia de la cosecha mecanizada.

          p.mb-0 Las pérdidas pueden presentarse en diferentes momentos de la recolección, según el tipo de cultivo y la maquinaria utilizada:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 19.
            span Tipos de pérdidas durante la cosecha

          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(style="width: 24%" scope="col") Tipo de pérdida
                  th(style="width: 76%" scope="col") Características
              tbody
                tr
                  td Pérdidas naturales o precosecha
                  td Producto que cae o permanece en el terreno antes de iniciar la recolección, debido a la madurez, condiciones ambientales o características del cultivo.
                tr
                  td Pérdidas por plataforma de corte
                  td Granos, frutos o partes de la planta que quedan en el terreno durante el corte o desprendimiento. 
                tr
                  td Pérdidas por alimentación
                  td Producto que se desprende o queda fuera de los mecanismos de conducción de la maquinaria.
                tr
                  td Pérdidas por trilla
                  td Granos que permanecen unidos a las espigas, vainas o estructuras vegetales después del proceso de trilla.
                tr
                  td Pérdidas por separación y limpieza
                  td Producto que sale junto con los residuos vegetales o es expulsado durante la limpieza.
                tr
                  td Pérdidas por manejo y descarga
                  td Producto que se derrama durante el transporte, almacenamiento o descarga de la maquinaria.

      p.mb-4 La cuantificación consiste en determinar la cantidad de producto que se pierde durante la cosecha. Para ello, se pueden utilizar métodos de muestreo en campo, recolección de los residuos y medición del producto que queda en el terreno.

      .row.justify-content-center.align-items-center.mb-3
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Entre las actividades generales se encuentran:

      .BG06.BG06-cols6.BG06--labores-t4.px-md-5.p-lg-0.p-4.mb-4
        .row.justify-content-center.align-items-end.my-0.BG06-row
          .col-lg-4.col-md-8.col-sm-6.mb-md-4.mb-sm-4.desktop
            figure(data-aos="zoom-in")
              img(src='@/assets/curso/temas/t7/img-11.png', alt='')

          .col-lg-8
            SlyderF.custom.color-acento-botones(columnas="col-lg-4 col-xl-4")
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src='@/assets/curso/temas/t7/img-12.svg', alt='')
                p.text-center Seleccionar puntos representativos del lote.

              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src='@/assets/curso/temas/t7/img-13.svg', alt='')
                p.text-center Delimitar áreas de muestreo según el cultivo y el método utilizado.

              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src='@/assets/curso/temas/t7/img-14.svg', alt='')
                p.text-center Recoger el producto que permanece en el terreno después del paso de la maquinaria.

              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src='@/assets/curso/temas/t7/img-15.svg', alt='')
                p.text-center Separar y pesar el material correspondiente al producto aprovechable.

              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src='@/assets/curso/temas/t7/img-16.svg', alt='')
                p.text-center Registrar los resultados y calcular las pérdidas por unidad de superficie.

      p Los resultados pueden expresarse en kilogramos por hectárea (kg/ha) o como porcentaje de la producción potencial, según el método de evaluación.
      p.mb-4 La identificación de las causas permite establecer qué condiciones están afectando el proceso de recolección. Entre las más frecuentes se encuentran:

      .row.g-0.align-items-stretch.mb-4
        .col-lg-6.col-12.tarjeta.c01.rounded-0.d-flex.align-items-center.p-4
          ul.lista-ul--color.mb-0(data-aos="fade-down")
            li
              i.fas.fa-seedling
              p.mb-0 Ajustes inadecuados de los mecanismos de corte, trilla o separación.

            li
              i.fas.fa-seedling
              p.mb-0 Velocidad de avance excesiva o inadecuada.

            li
              i.fas.fa-seedling
              p.mb-0 Estado de madurez y humedad del producto.

            li
              i.fas.fa-seedling
              p.mb-0 Desgaste o deterioro de los componentes de la máquina.

            li
              i.fas.fa-seedling
              p.mb-0 Condiciones del terreno y distribución del cultivo.

            li
              i.fas.fa-seedling
              p.mb-0 Errores durante la operación y supervisión del equipo.

        .col-lg-6.d-none.d-lg-flex.align-items-center
          figure.mb-0.w-100
            img.w-100(src='@/assets/curso/temas/t7/img-17.svg', alt='')

      p.mb-0 La cuantificación permite determinar la magnitud del producto no aprovechado, identificar los mecanismos que generan mayores pérdidas y establecer ajustes en la maquinaria o en los procedimientos de recolección. De esta manera, contribuye a mejorar el rendimiento, reducir desperdicios y optimizar el aprovechamiento de la producción agrícola.

      Separador

            Separador

      #t_7_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 7.4 Fallas durante la cosecha y procedimientos correctivos

      .row.justify-content-center.mb-4
        .col-12
          .recurso-presupuesto.recurso-presupuesto--codificacion.recurso-presupuesto--suelo-t1
            .row.g-0.align-items-stretch
              .col-lg-7.col-12.recurso-presupuesto__contenido
                p Durante la cosecha mecanizada pueden presentarse fallas que afectan el funcionamiento de la maquinaria, la calidad del producto y la eficiencia de las labores. Estas situaciones pueden estar relacionadas con una configuración inadecuada de los equipos, el desgaste de sus componentes, las condiciones del cultivo o las características del terreno.

                .row.g-2
                  .col-auto
                    img.recurso-presupuesto__icono(src='@/assets/curso/temas/t7/img-19.svg', alt='')
                  .col
                    p.mb-0 La identificación oportuna de las fallas permite establecer sus posibles causas y aplicar procedimientos correctivos para evitar daños mayores, reducir las pérdidas de producto y mantener la continuidad de las actividades de cosecha.

              .col-lg-5.col-12.recurso-presupuesto__imagen
                img(src='@/assets/curso/temas/t7/img-18.png', alt='')

      p.mb-4 Entre las fallas que pueden presentarse durante la operación de la maquinaria agrícola se encuentran las siguientes:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 20.
            span Fallas frecuentes durante la cosecha

          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(style="width: 17%" scope="col") Falla identificada
                  th(style="width: 41%" scope="col") Posibles causas
                  th(style="width: 42%" scope="col") Procedimiento correctivo
              tbody
                tr
                  td Corte irregular del cultivo
                  td Altura de corte inadecuada, cuchillas desgastadas o velocidad de avance incorrecta.
                  td Revisar el estado de las cuchillas, ajustar la altura de corte y verificar la velocidad de operación.
                tr
                  td Pérdida de producto en la plataforma de corte
                  td Ajuste inadecuado de los mecanismos de recolección o velocidad incorrecta de los componentes.
                  td Inspeccionar la plataforma y ajustar sus mecanismos de acuerdo con las características del cultivo y las indicaciones del fabricante.
                tr
                  td Granos sin trillar
                  td Velocidad inadecuada del cilindro o rotor, o separación incorrecta entre sus componentes.
                  td Revisar y ajustar el sistema de trilla según el tipo de cultivo y las especificaciones técnicas del equipo.
                tr
                  td Granos partidos o dañados
                  td Exceso de velocidad en el sistema de trilla o configuración inadecuada de sus componentes.
                  td Verificar los parámetros de operación y realizar los ajustes correspondientes para reducir el daño del producto.
                tr
                  td Producto con impurezas
                  td Abertura inadecuada de las zarandas o flujo de aire insuficiente o excesivo.
                  td Revisar el sistema de limpieza y ajustar las zarandas y el ventilador según las condiciones del producto.
                tr
                  td Obstrucciones en los mecanismos de alimentación
                  td Acumulación de material vegetal, exceso de alimentación o humedad elevada del cultivo.
                  td Detener la maquinaria, aplicar el procedimiento de seguridad indicado por el fabricante y retirar el material acumulado.
                tr
                  td Ruidos, vibraciones o calentamiento anormal
                  td Componentes desgastados, piezas sueltas, falta de lubricación o problemas en los sistemas de transmisión.
                  td Suspender la operación, inspeccionar el equipo y solicitar mantenimiento cuando sea necesario.

      p.mb-4 La atención de las fallas requiere seguir un procedimiento que permita identificar el problema y aplicar las medidas correctivas sin poner en riesgo al operador ni ocasionar daños adicionales en la maquinaria, como se presenta a continuación:

      .row.justify-content-center.align-items-center.mb-4.slyder-etapas-bg(data-aos="flip-up")
        SlyderF.color-acento-botones(columnas="col-md-6 col-xl-4")
          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t7/img-20.svg' alt='')
            h4.text-center Identificar la falla
            p.text-center Reconocer los cambios en el funcionamiento del equipo, las pérdidas de producto, los ruidos, las vibraciones o las alertas de los sistemas electrónicos.

          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t7/img-21.svg' alt='')
            h4.text-center Detener la maquinaria
            p.text-center Suspender la operación cuando la falla pueda comprometer la seguridad o afectar el funcionamiento del equipo.

          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t7/img-22.svg' alt='')
            h4.text-center Identificar la posible causa
            p.text-center Revisar los componentes relacionados con la falla y consultar los indicadores o mensajes del sistema de control.

          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t7/img-23.svg' alt='')
            h4.text-center Consultar las instrucciones técnicas
            p.text-center Utilizar el manual del fabricante para determinar las acciones de revisión, ajuste o mantenimiento correspondientes.

          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t7/img-24.svg' alt='')
            h4.text-center Aplicar la acción correctiva
            p.text-center Realizar los ajustes, limpieza, reparación o sustitución de componentes, según el tipo de falla y las competencias del personal encargado.

          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t7/img-25.svg' alt='')
            h4.text-center Comprobar el funcionamiento
            p.text-center Efectuar una prueba controlada para verificar que la falla haya sido corregida y que el equipo opere adecuadamente.

          .tarjeta.tarjeta--C02.p-4.h-100
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t7/img-26.svg' alt='')
            h4.text-center Registrar la intervención
            p.text-center Documentar la falla, sus posibles causas, las acciones realizadas y los resultados obtenidos.

      p.mb-4 La atención oportuna de las fallas contribuye a mantener la maquinaria en condiciones adecuadas de funcionamiento, reducir las pérdidas de cosecha y conservar la calidad del producto recolectado. Además, permite prevenir daños en los equipos, disminuir los tiempos de inactividad y mejorar la eficiencia de las operaciones.

      .row.justify-content-center.mb-0
        .col-12
          .cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") Es importante tener en cuenta que las inspecciones, limpiezas y ajustes deben realizarse con la maquinaria detenida y siguiendo las medidas de seguridad establecidas por el fabricante. Las reparaciones que requieran conocimientos especializados deben ser realizadas por personal competente.

</template>

<script>
export default {
  name: 'Tema7',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
