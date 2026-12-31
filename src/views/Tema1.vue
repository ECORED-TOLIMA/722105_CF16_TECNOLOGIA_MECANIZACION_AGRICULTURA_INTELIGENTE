<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.tema1-rv.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 1
        h1 Fenología y características de los cultivos para la cosecha

      p.mb-4 La cosecha agrícola requiere conocer las etapas de desarrollo de los cultivos y los cambios que experimentan sus productos durante el crecimiento y la maduración. Estos procesos permiten determinar el momento adecuado para la recolección, seleccionar los métodos de cosecha y establecer las condiciones de manejo que contribuyan a conservar la calidad del producto.

      .bloque-texto-g.color-primario.tema1-bloque-intro.p-3.p-sm-4.p-md-5(data-aos="flip-down")
        .bloque-texto-g__img.img-bg-01
        .bloque-texto-g__texto.p-4
          p.mb-0(data-aos="fade-down") La fenología y la fisiología vegetal proporcionan información sobre el comportamiento de los cultivos, sus ciclos de desarrollo y los cambios que ocurren en sus órganos productivos. A partir de estos conocimientos, es posible reconocer las características del producto agrícola, identificar los índices de madurez y establecer criterios técnicos para planear la cosecha.

      Separador

      #t_1_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 1.1 Fenología y fisiología de los cultivos
      
      p.mb-4 La fenología es la rama de la ciencia que estudia los cambios y acontecimientos que ocurren durante el ciclo de vida de las plantas, así como su relación con las condiciones ambientales. Estos acontecimientos, conocidos como fases fenológicas, permiten identificar el estado de desarrollo de un cultivo y establecer el momento en que requiere determinadas labores agrícolas.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Entre las principales fases fenológicas se encuentran:

      .row.justify-content-center.align-items-center.mb-4.slyder-etapas-bg(data-aos="flip-up")
        SlyderF.color-acento-botones(columnas="col-lg-6 col-xl-4")
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-02.svg' alt='')
            h4.text-center Germinación
            p.text-center Comienza con la activación de la semilla y el desarrollo de la raíz y el brote inicial.

          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-03.svg' alt='')
            h4.text-center Emergencia
            p.text-center Corresponde a la aparición de la plántula sobre la superficie del suelo.

          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-04.svg' alt='')
            h4.text-center Crecimiento vegetativo
            p.text-center Se desarrollan las raíces, los tallos y las hojas, estructuras que favorecen la absorción de agua y nutrientes y la captación de luz.

          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-05.svg' alt='')
            h4.text-center Floración
            p.text-center Aparecen las flores y se desarrollan los procesos reproductivos de la planta.

          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-06.svg' alt='')
            h4.text-center Fructificación
            p.text-center Ocurre la formación y el crecimiento de los frutos o estructuras destinadas a la producción.

          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-07.svg' alt='')
            h4.text-center Maduración
            p.text-center El producto experimenta cambios físicos, químicos y fisiológicos que determinan sus características de calidad y aptitud para la cosecha.

          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-08.svg' alt='')
            h4.text-center Senescencia
            p.text-center Corresponde al proceso de envejecimiento natural de los tejidos vegetales, que puede incluir pérdida de actividad metabólica, amarillamiento y caída de hojas.

      .row.justify-content-center.mb-4
        .col.col-lg-10.col-12
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") Las fases fenológicas varían según la especie, la variedad y las condiciones ambientales. Por ejemplo, en los cereales se identifican etapas como germinación, macollamiento, encañado, espigamiento y maduración del grano; mientras que en cultivos frutales se consideran la brotación, floración, cuajado, crecimiento y maduración del fruto.

      p.mb-4 La fisiología vegetal estudia el funcionamiento de las plantas y los procesos que permiten su crecimiento, desarrollo y reproducción. Comprender estos procesos facilita reconocer los cambios que experimentan los cultivos y su influencia en la formación y calidad de los productos agrícolas.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Entre los principales procesos fisiológicos se encuentran:

      .row.justify-content-center.cursor-pointer.mt-4(data-aos="fade-down")
        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .indicador--hover(v-if="mostrarIndicador")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t1/img-09.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Fotosíntesis
              p.mt-3.mb-0 Proceso mediante el cual las plantas utilizan la energía de la luz para transformar agua y dióxido de carbono en compuestos orgánicos, liberando oxígeno.

        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t1/img-10.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Respiración
              p.mt-3.mb-0 Proceso por el cual las células vegetales obtienen energía a partir de los compuestos orgánicos.

        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t1/img-11.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Transpiración
              p.mt-3.mb-0 Pérdida de agua en forma de vapor, principalmente a través de los estomas de las hojas.

      .row.justify-content-center.cursor-pointer.mt-4.mb-4(data-aos="fade-down")
        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .indicador--hover(v-if="mostrarIndicador")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t1/img-12.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Absorción y transporte de nutrientes
              p.mt-3.mb-0 Incorporación de agua y minerales por las raíces y su distribución hacia los diferentes órganos de la planta.

        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t1/img-13.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Floración y reproducción
              p.mt-3.mb-0 Procesos que permiten la formación de flores, la polinización, la fecundación y el desarrollo de semillas y frutos.

        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t1/img-14.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Maduración
              p.mt-3.mb-0 Conjunto de transformaciones que modifican las características del producto agrícola, como el color, el tamaño, la textura, el contenido de azúcares y la composición química.

      p.mb-4 Estos procesos están relacionados con factores ambientales como la temperatura, la disponibilidad de agua, la radiación solar, la humedad y las características del suelo. Su interacción influye en la duración del ciclo del cultivo, el desarrollo del producto y el momento adecuado para realizar la cosecha.

      .recurso-suelos-arenosos.recurso-suelos-arenosos--fenologia-t1.mb-4
        .row.g-3.align-items-stretch

          .col-xl-3.d-none.d-xl-flex
            .recurso-suelos-arenosos__imagen
              figure.mb-0
                img(src='@/assets/curso/temas/t1/img-15v2.svg', alt='')

          .col-xl-9.col-12.d-flex.flex-column
            p El conocimiento de las fases fenológicas y los procesos fisiológicos permite:

            .recurso-suelos-arenosos__contenido
              ul.lista-ul--color.recurso-suelos-arenosos__lista(data-aos="fade-down")
                li
                  i.fas.fa-seedling
                  p.mb-0 Identificar el estado de desarrollo del cultivo.
                li
                  i.fas.fa-seedling
                  p.mb-0 Establecer periodos aproximados de cosecha.
                li
                  i.fas.fa-seedling
                  p.mb-0 Reconocer cambios asociados con la maduración del producto.
                li
                  i.fas.fa-seedling
                  p.mb-0 Determinar las condiciones apropiadas para la recolección.
                li
                  i.fas.fa-seedling
                  p.mb-0 Seleccionar los métodos y equipos de cosecha según las características del cultivo.
                li
                  i.fas.fa-seedling
                  p.mb-0 Reducir pérdidas ocasionadas por una recolección anticipada o tardía.

      p.mb-0 Por tanto, la identificación de las etapas de desarrollo y la comprensión del funcionamiento de las plantas constituyen elementos fundamentales para planear y ejecutar las labores de cosecha con criterios técnicos.

      Separador

      #t_1_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 1.2 Ciclo vegetativo y características del producto agrícola

      .row.justify-content-center.mb-4
        .col-12
          .recurso-funciones-mantenimiento
            figure.recurso-funciones-mantenimiento__imagen
              img(src='@/assets/curso/temas/t1/img-16.png', alt='')

            .recurso-funciones-mantenimiento__texto
              p.mb-0 El ciclo vegetativo corresponde al periodo de desarrollo de la planta desde la germinación o establecimiento hasta la madurez, de acuerdo con las características de cada especie y su sistema de producción. Durante este periodo se presentan cambios en el crecimiento, la formación de estructuras vegetales y el desarrollo de los órganos aprovechados comercialmente.

      p.mb-4 La duración del ciclo depende de factores genéticos y ambientales, como la variedad, la temperatura, la disponibilidad de agua, la radiación solar, la fertilidad del suelo y las prácticas de manejo agrícola.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") De acuerdo con su duración, los cultivos pueden clasificarse en:

      .row.justify-content-center.mb-4(data-aos="flip-down")
        .col-xl-4.col-lg-8.mb-4.mb-xl-5
          .crd.crd--grayGrad
            .bottomCircle.mb-5
              figure
                img(src="@/assets/curso/temas/t1/img-17.svg", alt="").img80.m-auto
            h4.text-center Anuales
            p.text-center Completan su ciclo de vida en un periodo inferior o igual a un año. Algunos ejemplos son el maíz, el arroz, el fríjol y el trigo.
        .col-xl-4.col-lg-8.mb-4.mb-xl-5
          .crd.crd--grayGrad
            .bottomCircle.mb-5
              figure
                img(src="@/assets/curso/temas/t1/img-18.svg", alt="").img80.m-auto
            h4.text-center Bienales
            p.text-center Desarrollan su ciclo de vida en dos temporadas o periodos de crecimiento. Algunos ejemplos son la zanahoria, la remolacha y la cebolla, dependiendo de las condiciones de producción y del propósito del cultivo.
        .col-xl-4.col-lg-8.mb-4.mb-xl-5
          .crd.crd--grayGrad
            .bottomCircle.mb-5
              figure
                img(src="@/assets/curso/temas/t1/img-19.svg", alt="").img80.m-auto
            h4.text-center Perennes
            p.text-center Viven durante varios años y pueden producir en diferentes ciclos. Algunos ejemplos son el café, el cacao, los cítricos y el aguacate.

      p.mb-4 Es importante considerar que el ciclo del cultivo no siempre coincide con el periodo de aprovechamiento comercial. En algunas especies se recolectan hojas, tallos, raíces, frutos, semillas o flores en etapas específicas de su desarrollo.

      .row.justify-content-center.align-items-stretch.mb-4.g-3
        .col-lg-1.d-none.d-lg-flex.align-items-center.justify-content-center
          figure.recurso-valores-icono
            img(src='@/assets/curso/temas/t1/img-20.svg', alt='')

        .col-lg-11.col-12
          .recurso-valores-texto
            p.mb-0(data-aos="fade-down") Las características del producto agrícola son las propiedades físicas, químicas, fisiológicas y comerciales que determinan su calidad, aprovechamiento y condiciones de recolección. Estas propiedades varían según el tipo de cultivo, la variedad y el grado de desarrollo o madurez.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Entre las principales características se encuentran:

      .BG06.BG06-cols6.px-md-5.p-lg-0.p-4.mb-4
        .row.justify-content-center.align-items-end.my-0.BG06-row
          .col-lg-4.col-md-8.col-sm-6.mb-md-4.mb-sm-4.desktop
            figure(data-aos="zoom-in")
              img(src="@/assets/curso/temas/t1/img-21.png", alt="alt")
          .col-lg-8 
            SlyderF.custom.color-acento-botones(columnas="col-lg-6 col-xl-6")
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t1/img-22.svg", alt="")
                h4.text-center Tamaño y forma
                p.text-center Dimensiones y configuración del producto, que pueden influir en la selección de los sistemas de recolección y manipulación.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t1/img-23.svg", alt="")
                h4.text-center Color
                p.text-center Tonalidad externa o interna que puede indicar cambios asociados con la maduración.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t1/img-24.svg", alt="")
                h4.text-center Textura y firmeza
                p.text-center Resistencia del producto a la presión y a la manipulación, aspectos importantes para evitar daños durante la cosecha.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t1/img-25.svg", alt="")
                h4.text-center Contenido de humedad
                p.text-center Proporción de agua presente en el producto, especialmente relevante en granos y semillas para determinar condiciones de recolección y almacenamiento.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t1/img-26.svg", alt="")
                h4.text-center Composición química
                p.text-center Contenido de azúcares, almidones, aceites, proteínas, ácidos y otros componentes que influyen en la calidad y el aprovechamiento.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t1/img-27.svg", alt="")
                h4.text-center Integridad física
                p.text-center Condición del producto en cuanto a golpes, cortes, fisuras, deformaciones o daños ocasionados por plagas y enfermedades.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t1/img-28.svg", alt="")
                h4.text-center Uniformidad
                p.text-center Grado de semejanza entre los productos de un mismo lote en aspectos como tamaño, forma, color y madurez.

      p.mb-4 Las características del producto también determinan los requerimientos de manipulación y los ajustes necesarios en la maquinaria de cosecha. Por ejemplo, los frutos blandos requieren sistemas de recolección y transporte que reduzcan los golpes y la compresión, mientras que los granos deben recolectarse considerando su contenido de humedad y las condiciones de trilla.

      .row.justify-content-center.mb-4
        .col.col-lg-12.col-12
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") La identificación del ciclo de desarrollo permite establecer periodos de recolección y anticipar los requerimientos de maquinaria, mano de obra, transporte y acopio. Sin embargo, la fecha de cosecha no debe determinarse únicamente por el número de días transcurridos desde la siembra, sino por el estado real del cultivo y las características del producto.

      p.mb-0 Por esta razón, es necesario complementar el seguimiento del ciclo con la evaluación de los índices de madurez y las condiciones específicas de cada cultivo.
      
      Separador

      #t_1_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 1.3 Índices y criterios de madurez
      
      .row.justify-content-center.mb-4
        .col-12
          .recurso-presupuesto.recurso-presupuesto--codificacion.recurso-presupuesto--suelo-t1
            .row.g-0.align-items-stretch
              .col-lg-7.col-12.recurso-presupuesto__contenido.order-lg-2
                p.mb-0 La madurez es el estado de desarrollo en el que un producto agrícola alcanza determinadas características físicas, químicas y fisiológicas. Su identificación permite establecer si el producto se encuentra en condiciones apropiadas para ser recolectado, de acuerdo con su destino comercial, consumo, procesamiento o almacenamiento.
                .row.g-2
                  .col-auto
                    img.recurso-presupuesto__icono(src='@/assets/curso/temas/t1/img-30.svg', alt='')
                  .col
                    p.mb-0 No todos los productos agrícolas se cosechan en el mismo estado de madurez. Algunos se recolectan antes de alcanzar la madurez fisiológica, mientras que otros requieren completar su desarrollo en la planta. Por esta razón, es necesario reconocer los diferentes tipos de madurez.

              .col-lg-5.col-12.recurso-presupuesto__imagen.order-lg-1
                img(src='@/assets/curso/temas/t1/img-29.png', alt='')

      .row.justify-content-center.mb-4.g-3.tema2-tarjetas-suelo(data-aos="flip-down")
        .col-xl-3.col-md-6.col-12.mb-3.mb-xl-0
          .crd.crd--grayGrad
            .bottomCircle
              figure
                img.img80.m-auto(src="@/assets/curso/temas/t1/img-31.svg", alt="")
            h4.text-center Madurez fisiológica
            p Etapa en la que el producto ha completado su desarrollo biológico y alcanza la capacidad de continuar determinados procesos de maduración, según la especie.

        .col-xl-3.col-md-6.col-12.mb-3.mb-xl-0
          .crd.crd--grayGrad
            .bottomCircle
              figure
                img.img80.m-auto(src="@/assets/curso/temas/t1/img-32.svg", alt="")
            h4.text-center Madurez comercial
            p Estado en el que el producto reúne las características requeridas para su comercialización, considerando su tamaño, apariencia, calidad y destino.

        .col-xl-3.col-md-6.col-12.mb-3.mb-xl-0
          .crd.crd--grayGrad
            .bottomCircle
              figure
                img.img80.m-auto(src="@/assets/curso/temas/t1/img-33.svg", alt="")
            h4.text-center Madurez de consumo
            p Condición en la que el producto presenta características adecuadas para ser consumido, como sabor, aroma, textura y color.

        .col-xl-3.col-md-6.col-12.mb-3.mb-xl-0
          .crd.crd--grayGrad
            .bottomCircle
              figure
                img.img80.m-auto(src="@/assets/curso/temas/t1/img-34.svg", alt="")
            h4.text-center Madurez de cosecha
            p Estado en el que el producto debe recolectarse para cumplir con los requisitos de calidad, conservación, transporte y aprovechamiento.

      p.mb-4 Los índices de madurez son indicadores que permiten determinar el estado de desarrollo de un producto agrícola y establecer el momento oportuno para su recolección. Pueden ser físicos, químicos, fisiológicos o relacionados con el tiempo de desarrollo. Entre los principales índices se encuentran:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 1.
            span Índices de madurez
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Índice
                  th(data-aos="fade-down") Descripción
                  th(data-aos="fade-down") Ejemplo de aplicación
              tbody
                tr
                  td(data-aos="fade-down") Color
                  td(data-aos="fade-down") Cambios en la tonalidad externa o interna del producto.
                  td(data-aos="fade-down") Coloración de frutos como tomate, banano y mango.
                tr
                  td(data-aos="fade-down") Tamaño y forma
                  td(data-aos="fade-down") Dimensiones y desarrollo alcanzado por el producto.
                  td(data-aos="fade-down") Diámetro de frutos y tamaño de raíces.
                tr
                  td(data-aos="fade-down") Firmeza
                  td(data-aos="fade-down") Resistencia del producto a la presión.
                  td(data-aos="fade-down") Evaluación de la firmeza de frutas.
                tr
                  td(data-aos="fade-down") Contenido de humedad
                  td(data-aos="fade-down") Proporción de agua presente en el producto.
                  td(data-aos="fade-down") Determinación de humedad en granos de maíz y arroz.
                tr
                  td(data-aos="fade-down") Contenido de sólidos solubles
                  td(data-aos="fade-down") Concentración de sustancias solubles, principalmente azúcares, expresada generalmente en grados Brix.
                  td(data-aos="fade-down") Evaluación de la madurez de frutas.
                tr
                  td(data-aos="fade-down") Acidez
                  td(data-aos="fade-down") Concentración de ácidos presentes en el producto.
                  td(data-aos="fade-down") Evaluación de frutos cítricos.
                tr
                  td(data-aos="fade-down") Tiempo de desarrollo
                  td(data-aos="fade-down") Periodo transcurrido desde la floración, formación del fruto o siembra, según el cultivo.
                  td(data-aos="fade-down") Determinación del periodo de cosecha de algunos cereales y frutas.
                tr
                  td(data-aos="fade-down") Facilidad de desprendimiento
                  td(data-aos="fade-down") Resistencia del producto a separarse de la planta.
                  td(data-aos="fade-down") Recolección de frutos como café y algunos frutales.

      p.mb-4 La determinación del momento de cosecha requiere integrar diferentes indicadores y condiciones de producción. Entre los principales criterios se encuentran:

      .row.justify-content-center.cursor-pointer.mt-4(data-aos="fade-down")
        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .indicador--hover(v-if="mostrarIndicador")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t1/img-35.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Especie y variedad
              p.mt-3.mb-0 Cada cultivo presenta características particulares de desarrollo y maduración.

        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t1/img-36.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Destino del producto
              p.mt-3.mb-0 El momento de recolección puede variar si el producto se destina al consumo fresco, procesamiento industrial, almacenamiento o producción de semillas.

        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t1/img-37.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Condiciones ambientales
              p.mt-3.mb-0 La temperatura, la humedad y las precipitaciones pueden modificar la velocidad de maduración y las condiciones de recolección.

      .row.justify-content-center.cursor-pointer.mt-4.mb-4(data-aos="fade-down")
        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .indicador--hover(v-if="mostrarIndicador")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t1/img-38.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Uniformidad del cultivo
              p.mt-3.mb-0 Permite establecer si la maduración ocurre de manera simultánea o escalonada y determinar la conveniencia de una o varias pasadas de cosecha.

        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t1/img-39.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Requerimientos de la maquinaria
              p.mt-3.mb-0 Las condiciones del producto y del cultivo deben ser compatibles con el sistema de recolección disponible.

        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t1/img-40.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Calidad y conservación
              p.mt-3.mb-0 Se deben considerar las condiciones necesarias para reducir daños físicos, pérdidas y deterioro durante la manipulación y el almacenamiento.

      p.mb-4 En la cosecha mecanizada, la determinación del momento de recolección es especialmente importante porque las máquinas trabajan bajo parámetros de operación establecidos y requieren condiciones adecuadas del cultivo para obtener resultados satisfactorios.

      .row.justify-content-center.g-0.mb-4.recurso-manual-equipo.recurso-manual-equipo--ejemplo-t1
        .col-xl-4.d-none.d-xl-flex.recurso-manual-equipo__col-imagen
          figure.recurso-manual-equipo__imagen.mb-0
            img(src='@/assets/curso/temas/t1/img-41.svg', alt='')

        .col-xl-6.col-12.recurso-manual-equipo__col-contenido
          .recurso-manual-equipo__cajon
            p Por ejemplo, en los cereales se evalúa el contenido de humedad del grano, la madurez de las espigas y las condiciones del cultivo para configurar los sistemas de corte y trilla. En los cultivos frutales, se consideran características como el color, el tamaño, la firmeza y la facilidad de desprendimiento para seleccionar el método de recolección y reducir los daños al producto.

      p La aplicación adecuada de estos criterios contribuye a programar la cosecha, seleccionar los equipos, ajustar los parámetros de operación y reducir las pérdidas durante la recolección.
      p.mb-4 En conclusión, el conocimiento de la fenología, la fisiología, el ciclo de desarrollo y los índices de madurez permite determinar las condiciones apropiadas para cosechar cada cultivo. Estos elementos constituyen la base técnica para planear las labores de recolección y seleccionar los métodos y equipos que favorezcan la calidad y el aprovechamiento de la producción agrícola.
    
  </template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
