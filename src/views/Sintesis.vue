<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    p El componente formativo aborda los fundamentos de la fenología y las características de los cultivos para determinar el momento oportuno de cosecha, así como la planeación y el diagnóstico de las labores de recolección mediante criterios técnicos, métodos de muestreo y selección de los sistemas de cosecha. Asimismo, desarrolla los conocimientos relacionados con los tipos, el funcionamiento, la calibración y la operación de maquinaria y equipos agrícolas, integrando herramientas de agricultura de precisión para la configuración de sensores, el registro de datos y el análisis de mapas de rendimiento. También comprende los procedimientos para ejecutar la cosecha mecanizada, el manejo y acopio del producto, la gestión ambiental y la aplicación de medidas de seguridad y salud en el trabajo. Finalmente, contempla la supervisión y evaluación del proceso, la identificación y cuantificación de pérdidas, la atención de fallas y la implementación de acciones de mejora continua orientadas a optimizar el rendimiento, conservar la calidad del producto y aprovechar eficientemente los recursos disponibles.

    .row.justify-content-center
      .col-lg-12.mb-5.bgs.p-4.brad
        figure
          img(src="@/assets/curso/sintesis.svg", alt="LLa síntesis presenta ocho ejes temáticos: fenología y características de los cultivos; planeación y diagnóstico de la cosecha; maquinaria y equipos agrícolas; agricultura de precisión; ejecución de la cosecha mecanizada; seguridad y salud en el trabajo; evaluación y supervisión del proceso; y acciones de mejora continua. Cada eje se relaciona con sus respectivos temas y subtemas, desde la planificación de la recolección hasta la evaluación de resultados y la optimización de las labores agrícolas.")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
