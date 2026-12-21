<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción

      .row.justify-content-center.mb-4
        .col-lg-8.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          .cajon.cajon.C01.color-secundario.px-4.py-3.mb-4
            p.mb-0 La cosecha representa una etapa fundamental en la producción agrícola, ya que de su adecuada planificación y ejecución dependen la calidad del producto recolectado, el aprovechamiento de los recursos y la reducción de pérdidas. Para obtener resultados satisfactorios, es necesario reconocer las características del cultivo, determinar el momento oportuno de recolección y seleccionar los métodos, la maquinaria y los equipos adecuados para cada labor.
          p En este componente formativo se desarrollan los conocimientos relacionados con la planeación y ejecución de la cosecha mecanizada, considerando los criterios técnicos, las herramientas de agricultura de precisión y las condiciones particulares de los cultivos. También se aborda la importancia de configurar y operar correctamente los equipos, gestionar el producto cosechado y aplicar medidas de seguridad y manejo ambiental durante las actividades.
        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/intro/img-01.png', alt='')

      .row.justify-content-center.align-items-stretch.mb-4.g-3
        .col-lg-1.d-none.d-lg-flex.align-items-center.justify-content-center
          figure.recurso-valores-icono
            img(src='@/assets/curso/temas/intro/img-02.svg', alt='')

        .col-lg-11.col-12
          .recurso-valores-texto2
            p.mb-0(data-aos="fade-down") Asimismo, se estudian los criterios para supervisar y evaluar el proceso de cosecha, identificar y cuantificar pérdidas, reconocer fallas y establecer acciones correctivas. Finalmente, se consideran el análisis de resultados, la elaboración de informes y la implementación de acciones de mejora que contribuyan a optimizar las labores de cosecha, favorecer el aprovechamiento de la producción y promover prácticas agrícolas eficientes y sostenibles.
      
      p.mb-4 Para complementar la comprensión de los temas abordados, se recomienda acceder al siguiente video.
      
      .row.justify-content-center.align-items-center           
        .col-lg-12
          figure
            .video
              iframe(width="560" height="315" src="https://www.youtube.com/embed/ZgzAIyCtscw" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
