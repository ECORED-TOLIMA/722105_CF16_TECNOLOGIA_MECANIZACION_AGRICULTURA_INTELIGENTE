<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
  </template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Microcontroladores y sensores',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> evaluar la comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha agrícola, considerando el uso de maquinaria, herramientas de agricultura de precisión, medidas de seguridad y prácticas de manejo ambiental.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO.',
      preguntas: [
        {
          id: 1,
          texto: '¿Qué estudia la fenología de los cultivos?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Los cambios y etapas del desarrollo de las plantas.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'La composición química de los fertilizantes.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El funcionamiento de los sistemas de riego.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La clasificación de la maquinaria agrícola.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 2,
          texto:
            '¿Cuál de las siguientes características permite determinar el grado de madurez de algunos frutos mediante la concentración de sólidos solubles?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La firmeza.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Los grados Brix.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'La uniformidad del cultivo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La humedad del suelo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 3,
          texto:
            '¿Cuál es la finalidad principal del diagnóstico del cultivo y del área de cosecha?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Determinar únicamente el precio de venta.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Establecer la variedad de fertilizante que se utilizará.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Identificar las condiciones del cultivo, el terreno y los recursos disponibles.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Definir el destino comercial sin evaluar el producto.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 4,
          texto: '¿Qué caracteriza principalmente a la cosecha semimecanizada?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Utiliza exclusivamente maquinaria especializada.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Se realiza únicamente con herramientas manuales.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'No requiere intervención de trabajadores.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Combina labores manuales con equipos de apoyo.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 5,
          texto:
            '¿Cuál es un ejemplo de método de cosecha utilizado para separar los granos de las espigas o vainas?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Trilla.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Acopio.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Georreferenciación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Clasificación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 6,
          texto:
            '¿Qué aspecto debe considerarse al seleccionar el tipo y sistema de cosecha?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La disponibilidad de personal para las labores de recolección.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Las características del cultivo y del producto.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Las condiciones de almacenamiento y comercialización del producto.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La disponibilidad de maquinaria y equipos en la unidad productiva.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 7,
          texto:
            '¿Qué tipo de muestreo selecciona unidades de manera que todas tengan una oportunidad de ser elegidas sin seguir un patrón fijo?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Muestreo sistemático.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Muestreo estratificado.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Muestreo aleatorio.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Muestreo dirigido exclusivamente a las mejores plantas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 8,
          texto: '¿Cuál es la función principal de una cosechadora combinada?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Realizar únicamente el transporte del producto.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Aplicar fertilizantes durante el desarrollo del cultivo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Realizar exclusivamente el corte de las plantas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Integrar corte, alimentación, trilla, separación y limpieza.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 9,
          texto:
            '¿Qué diferencia existe entre calibrar y ajustar una máquina de cosecha?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La calibración verifica parámetros y el ajuste modifica su configuración.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'La calibración limpia el equipo y el ajuste lo transporta.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Ambos procedimientos consisten únicamente en cambiar piezas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El ajuste se realiza solamente al finalizar la cosecha.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 10,
          texto:
            '¿Cuál es la utilidad principal de los manuales técnicos de la maquinaria agrícola?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Establecer los precios de comercialización del cultivo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Registrar exclusivamente la producción del lote.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Consultar instrucciones de operación, calibración, mantenimiento y seguridad.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Reemplazar la capacitación del operador.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 11,
          texto:
            '¿Qué función cumple un sistema GNSS durante la cosecha de precisión?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Medir directamente la humedad del grano.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Registrar la ubicación geográfica de la maquinaria.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Separar los granos de los residuos vegetales.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Controlar la temperatura del producto almacenado.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 12,
          texto:
            '¿Qué información permite obtener un monitor de rendimiento durante la cosecha?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La composición genética de las plantas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La cantidad de fertilizante absorbido por cada planta.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La edad exacta de cada planta.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La cantidad de producto recolectado y su ubicación en el lote.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 13,
          texto: '¿Qué representan los mapas de rendimiento?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La distribución de la producción en diferentes zonas del lote.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'La variación de las características físicas del suelo en diferentes zonas del lote.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La distribución espacial de los niveles de humedad del suelo durante el desarrollo del cultivo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La ubicación de los equipos y las rutas de desplazamiento de la maquinaria agrícola.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 14,
          texto:
            '¿Qué debe hacerse antes de intervenir una obstrucción en los mecanismos de una cosechadora?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Aumentar la velocidad del motor.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Retirar el material mientras los mecanismos siguen en movimiento.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Detener la maquinaria y seguir el procedimiento de seguridad del fabricante.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Continuar la cosecha hasta terminar el lote.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 15,
          texto:
            '¿Cuál es una práctica adecuada para el acopio y manejo del producto cosechado?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Mezclar productos de diferentes condiciones sin clasificarlos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Manipular cuidadosamente el producto y utilizar recipientes adecuados.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Almacenar todos los productos bajo las mismas condiciones.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Dejar el producto expuesto a la humedad y a la contaminación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 16,
          texto:
            '¿Qué práctica contribuye al manejo ambiental de los residuos orgánicos de cosecha?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Incorporarlos al suelo sin evaluar su estado fitosanitario ni las condiciones del terreno.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Almacenarlos en montones a cielo abierto durante periodos prolongados.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Distribuirlos sobre el terreno sin considerar las necesidades del cultivo ni su descomposición.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Aprovecharlos como cobertura del suelo o para elaborar <em>compost.</em>',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 17,
          texto:
            '¿Cuál de los siguientes elementos de protección personal ayuda a disminuir la exposición al ruido de la maquinaria?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Protectores auditivos.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Guantes de protección.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Botas de seguridad.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Gafas de seguridad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 18,
          texto:
            '¿Cuál es un parámetro utilizado para evaluar el rendimiento agrícola de un cultivo?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El porcentaje de producto que cumple con los estándares de calidad comercial.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El tiempo empleado en realizar las labores de recolección.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La cantidad de producto recolectado por unidad de superficie.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'La cantidad de insumos utilizados durante el ciclo del cultivo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 19,
          texto:
            '¿Cuál es el propósito de cuantificar las pérdidas durante la cosecha?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Determinar únicamente el costo de la maquinaria.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Identificar la cantidad de producto perdido y reconocer sus posibles causas.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Establecer el nombre comercial del cultivo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Reemplazar la evaluación de calidad del producto.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 20,
          texto:
            'En el ciclo PHVA, ¿qué etapa consiste en comparar los resultados obtenidos con los objetivos establecidos?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Planear.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Hacer.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Actuar.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Verificar.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una adecuada comprensión de los conceptos, criterios técnicos y procedimientos relacionados con la planeación, ejecución, supervisión y mejora de la cosecha mecanizada y de precisión.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
    parrafo: {
      tema: 'Comprendiendo el diseño de presupuestos y estrategias de ahorro',
      titulo: 'Completar frases',
      introduccion:
        '<b> Objetivo:</b> identificar conceptos clave relacionados con el presupuesto personal, la cultura del ahorro y la planificación financiera.',
      instruccion:
        'Complete correctamente los enunciados con la palabra que falta según los contenidos estudiados en el componente formativo.',
      imagen: '@/assets/actividad/imagen1.png',
      barajarPreguntas: true,
      textos: [
        {
          id: 1,
          texto:
            'El [respuesta] personal es una herramienta que permite proyectar ingresos y egresos para mantener la estabilidad económica.',
          respuesta: 'presupuesto',
        },
        {
          id: 2,
          texto:
            'La constancia en el cumplimiento del presupuesto refleja un alto nivel de [respuesta] financiera.',
          respuesta: 'disciplina',
        },
        {
          id: 3,
          texto:
            'Ahorrar no es lo que sobra, sino lo que se [respuesta] guardar antes de gastar.',
          respuesta: 'planifica',
        },
        {
          id: 4,
          texto:
            'Un gasto innecesario que puede eliminarse sin afectar la calidad de vida básica se denomina gasto [respuesta].',
          respuesta: 'discrecional',
        },
        {
          id: 5,
          texto:
            'La cultura del ahorro promueve el uso responsable de los [respuesta] disponibles.',
          respuesta: 'recursos',
        },
        {
          id: 6,
          texto:
            'El estado de [respuesta] personales permite analizar la relación entre ingresos y egresos en un periodo determinado.',
          respuesta: 'resultados',
        },
        {
          id: 7,
          texto:
            'Cuando los ingresos son mayores que los egresos se generan una [respuesta] que puede destinarse al ahorro.',
          respuesta: 'utilidad',
        },
        {
          id: 8,
          texto:
            'Uno de los beneficios de ejecutar un presupuesto es la reducción del [respuesta] financiero.',
          respuesta: 'estrés',
        },
        {
          id: 9,
          texto:
            'Evitar gastos impulsivos y mantener límites presupuestales refleja [respuesta] financiera.',
          respuesta: 'disciplina',
        },
        {
          id: 10,
          texto:
            'Contar con un fondo de [respuesta] permite enfrentar gastos inesperados sin afectar el presupuesto.',
          respuesta: 'emergencia',
        },
      ],
    },
  }),
}
</script>
