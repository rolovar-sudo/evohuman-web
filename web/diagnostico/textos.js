// Preguntas y lecturas de los dos diagnósticos, en español. La versión en inglés está en ../en/diagnostico/textos.js, en el mismo orden.
// Los factores y las piezas toman su nombre y su evidencia de ../contenido.js (fac = nombre en PERSONA, org = clave f en ORGANIZACION).
// Una pieza puede traer su propia evidencia en dice, con la clave del estudio en REF.
const D = {
  ui: {
    inicio: 'EvoHuman, ir a la portada', atras: 'Atrás', de: 'de', nose: 'No sé o no aplica', otraVez: 'Responder otra vez', otro: { persona: 'Hacer el de mi organización', organizacion: 'Hacer el mío' },
    compartir: 'Copiar enlace para compartir', copiado: 'Enlace copiado', nocopia: 'Copia esta dirección: ', guardar: 'Guardar como PDF',
    evidencia: 'Qué dice la evidencia', probar: 'Prueba esta semana', conversar: 'Conversa en el trabajo', senal: 'Señal de que falla', pregunta: 'Lleva esta pregunta a la dirección', paso: 'Primer cambio posible', dato: 'Dato que conviene mirar',
    sinDato: 'Sin dato', nivel: 'Nivel', gente: 'Lo que vives', practica: 'Lo que hace la organización', tabla: 'Ver todas mis respuestas', continuar: 'Continuar'
  },
  boletin: {
    titulo: 'Sigue cómo se construye el modelo', texto: 'Un newsletter sobre organizational wellness. Solo enviamos tu correo, nunca tus respuestas.', correo: 'Tu correo', boton: 'Suscribirme',
    acepta: 'Al suscribirte aceptas recibir el newsletter de EvoHuman. Te enviaremos un correo para confirmar y puedes darte de baja cuando quieras.',
    revisa: 'Revisa tu correo.', enviando: 'Enviando…', listo: 'Listo. Te enviamos un correo: ábrelo y confirma tu suscripción.', error: 'No pudimos guardar tu suscripción. Intenta de nuevo.', previa: 'Vista previa: la suscripción funcionará cuando la página esté publicada.'
  },
  escala: ['Casi nunca', 'Pocas veces', 'A veces', 'Muchas veces', 'Casi siempre'],
  portada: {
    titulo: '¿Tu trabajo te gasta o te renueva?',
    texto: 'Dos diagnósticos breves, basados en el modelo EvoHuman. Uno mira cómo estás. El otro, cómo está diseñada tu organización.',
    persona: ['Cómo estoy', '15 preguntas, unos 3 minutos'], organizacion: ['Cómo está mi organización', '19 preguntas, unos 4 minutos'],
    privado: 'Tus respuestas no se envían a nadie. Se quedan en este navegador y se borran al cerrar la pestaña.'
  },
  persona: {
    marco: 'En las últimas dos semanas',
    grupos: { Cuerpo: 'Cuerpo', Mente: 'Mente', Vida: 'Vida' },
    factores: [
      { fac: 'Alimentación', p: 'Comí a mis horas y con calma.', yo: 'Elige una comida del día y hazla sentado, sin pantalla y sin prisa, cinco días seguidos.', tr: 'Que el tiempo de comida quede libre de reuniones para todo el equipo.' },
      { fac: 'Movimiento', p: 'Me moví lo suficiente para sentirme bien.', yo: 'Camina diez minutos después de una comida, cinco días esta semana.', tr: 'Que una de las reuniones fijas de la semana sea caminando, o más corta.' },
      { fac: 'Sueño', p: 'Dormí lo necesario y desperté con energía.', yo: 'Fija la hora de levantarte y respétala siete días, también el fin de semana. Deja el teléfono fuera del cuarto.', tr: 'Desde qué hora no se escribe ni se llama, y qué cuenta como urgencia real.' },
      { fac: 'Prevención', p: 'Atendí lo que mi salud me pedía, sin dejarlo para después.', yo: 'Agenda hoy la cita o el chequeo que llevas tiempo aplazando.', tr: 'Que los chequeos se puedan hacer dentro del horario, sin que nadie vea el resultado.' },
      { fac: 'Concentración', p: 'Tuve ratos largos para concentrarme sin interrupciones.', yo: 'Reserva 60 minutos al día para tu tarea más difícil, con los avisos apagados.', tr: 'Un bloque semanal sin reuniones ni chat para todo el equipo.' },
      { fac: 'Juego', p: 'Hice algo solo por gusto o por curiosidad.', yo: 'Dedica media hora a algo que te guste y en lo que no importe hacerlo bien.', tr: 'Un problema real del equipo con el que se pueda experimentar sin que fallar tenga costo.' },
      { fac: 'Descanso', p: 'Hice pausas de verdad durante el día.', yo: 'Haz dos pausas de diez minutos al día, lejos de la pantalla o del puesto.', tr: 'Que las reuniones duren 25 o 50 minutos para que exista una pausa entre una y otra.' },
      { fac: 'Tiempo interior', p: 'Tuve un rato tranquilo para pensar en cómo estoy.', yo: 'Antes de dormir, escribe tres líneas: qué sentí hoy, qué me preocupa, qué agradezco.', tr: 'Cerrar cada proyecto con una conversación sobre cómo lo vivió la gente.' },
      { fac: 'Estrés', p: 'Sentí que podía manejar las tensiones que aparecieron.', yo: 'Anota lo que más te tensa y sepáralo en dos: lo que puedes decidir tú y lo que necesitas pedir. Pide una de esas cosas.', tr: 'Qué se aplaza o se quita, si todo no cabe. Lleva la lista ya ordenada.' },
      { fac: 'Conexión', p: 'Conté con alguien con quien hablar de lo que me importa.', yo: 'Llama a una persona con la que hace tiempo no hablas. Que sea voz, no mensaje.', tr: 'Un rato del equipo sin agenda, para conocerse.' },
      { fac: 'Propósito', p: 'Sentí que lo que hago le sirve a alguien.', yo: 'Pregúntale a alguien que recibe tu trabajo para qué le sirve.', tr: 'Conocer a un cliente o a un usuario final de lo que hace tu equipo.' },
      { fac: 'Finanzas', p: 'Pude ocuparme de mis cosas sin que el dinero me preocupara.', yo: 'Escribe en una hoja lo que entra, lo que sale y lo que debes. Verlo completo es el primer paso.', tr: 'Horarios y pagos previsibles, y si existe orientación financiera que no venda productos.' }
    ],
    motor: [
      { n: 'Demanda', p: 'Lo que me pidió mi trabajo cupo en mi jornada.', baja: 'Tu trabajo te pide más de lo que cabe.', alta: 'Lo que te piden cabe en tu jornada.', media: 'A veces te piden más de lo que cabe.' },
      { n: 'Recursos', p: 'Tuve la claridad, el apoyo y las herramientas para hacerlo bien.', baja: 'Te falta claridad, apoyo o herramientas.', alta: 'Tienes con qué hacerlo bien.', media: 'A veces te falta con qué hacerlo bien.' },
      { n: 'Recuperación', p: 'Empecé la semana con la sensación de haberme recuperado.', baja: 'No alcanzas a reponerte.', alta: 'Te repones antes de volver a empezar.', media: 'Te repones a medias.' }
    ],
    causa: { titulo: '¿Qué es lo que más pesa en tu {f}?', texto: 'Sirve para saber por dónde empezar.', opciones: ['Cómo está organizado mi trabajo', 'Mis hábitos', 'Otra parte de mi vida', 'No lo sé'] },
    enFrase: ['alimentación', 'movimiento', 'sueño', 'cuidado de la salud', 'concentración', 'tiempo de juego', 'descanso', 'tiempo interior', 'manejo del estrés', 'conexión con otros', 'sentido de propósito', 'tranquilidad con el dinero'],
    lecturas: {
      gasta: ['Hoy tu trabajo te está gastando.', 'Te pide más de lo que te da y te deja recuperar. Se puede sostener un tiempo, y después la capacidad baja aunque pongas más empeño.'],
      fragil: ['Te sostienes, con poco margen.', 'Una parte del motor funciona y otra se queda corta. Un imprevisto o un mes pesado podría inclinar la balanza.'],
      renueva: ['Hoy tu trabajo te renueva.', 'Lo que te piden cabe, tienes con qué hacerlo y te repones. Vale la pena saber qué lo hace posible para protegerlo.']
    },
    focos: 'Por dónde empezar', focosTexto: 'Son los factores que más bajaron en tus respuestas. Con uno basta para empezar.',
    sinFocos: ['Ningún factor pide ayuda urgente', 'Tus doce factores están de la mitad para arriba. Elige el que más te importa y protégelo cuando llegue una temporada pesada.'],
    porTrabajo: 'Dijiste que pesa cómo está organizado tu trabajo. Entonces no se arregla solo con fuerza de voluntad: empieza por la conversación.',
    figuras: 'Tus doce factores', figurasTexto: 'Cuanto más alta la figura, más cubierto estuvo ese factor en las últimas dos semanas.',
    motorTitulo: 'Tu motor',
    ayuda: 'Si llevas varias semanas así, habla con un profesional de salud. Y si sientes que no puedes con esto, o has pensado en hacerte daño, busca ayuda hoy con alguien de confianza o con el servicio de emergencias de tu país.',
    alcance: 'Es una fotografía de dos semanas para conversar y decidir. No es un diagnóstico médico ni psicológico, y sus preguntas todavía no se han validado con estudios.',
    comparte: '¿Tu trabajo te gasta o te renueva? Este diagnóstico toma 3 minutos y tus respuestas no se envían a nadie.',
    cierre: ['Una persona sola no arregla un mal diseño', 'Por eso el modelo EvoHuman empieza por cómo está organizado el trabajo. Mira cómo está el de tu organización.']
  },
  organizacion: {
    marco: 'Hoy, en mi organización',
    rol: { titulo: '¿Desde dónde la miras?', texto: 'Cada puesto ve una parte distinta.', opciones: ['Dirijo la organización o un área', 'Tengo un equipo a cargo', 'Soy parte de un equipo', 'La conozco desde fuera'] },
    piezas: [
      { org: 'p0', g: 'Dirigir', n: 'Liderazgo', p: 'En los equipos es seguro admitir un error.', x: 'Los jefes tienen tiempo asignado para su gente.',
        s: 'Las malas noticias llegan tarde.', q: '¿Qué hace el sistema para que un buen jefe sea lo normal y no una suerte?', c: 'Quitarle a cada jefe una tarea administrativa y poner en su lugar una conversación semanal con su gente.', d: 'Personas a cargo por cada jefe.' },
      { org: 'p12', g: 'Dirigir', n: 'Propósito, claridad y confianza', p: 'La gente sabe cuáles son las prioridades y cómo aporta a ellas.', x: 'Las metas se conversan con los equipos antes de fijarse.',
        s: 'Todo es prioridad y los rumores informan mejor que la empresa.', q: '¿Puede cada persona explicar qué importa este año y para qué sirve lo suyo?', c: 'Dejar tres prioridades para el trimestre y decir en voz alta qué queda en pausa.', d: 'Número de prioridades activas.' },
      { org: 'p3', g: 'Trabajar', n: 'Diseño del trabajo', p: 'La gente puede hacer bien su trabajo dentro de su jornada.', x: 'Cuando entra algo nuevo, se quita o se aplaza otra cosa.',
        s: 'El plan solo se cumple con horas extra.', q: '¿Este puesto lo puede hacer bien una persona sana, todo el año, sin heroísmo?', c: 'Cancelar durante un mes las reuniones que no terminan en una decisión.', d: 'Horas extra y horas de reunión por persona.' },
      { org: 'p2', g: 'Trabajar', n: 'Conexión humana', p: 'La gente tiene en quién apoyarse cuando lo necesita.', x: 'Quien llega nuevo tiene una integración planeada y alguien que le acompaña.',
        s: 'La gente pide ayuda cuando ya es tarde.', q: '¿La forma de trabajar acerca a la gente o la aísla?', c: 'Asignar a cada persona nueva alguien que la acompañe sus primeros tres meses, con tiempo reservado para hacerlo.', d: 'Salidas durante el primer año.' },
      { org: 'p4', g: 'Trabajar', n: 'Entorno e infraestructura', p: 'El espacio y las herramientas ayudan a trabajar.', x: 'Hay lugares para concentrarse y para descansar, y la gente los usa.',
        s: 'Quien necesita concentrarse se lleva el trabajo a casa.', q: '¿El lugar y las herramientas ayudan a pensar, moverse y descansar?', c: 'Eliminar una aplicación o un canal de avisos que repite lo que ya hace otro.', d: 'Aplicaciones y avisos por puesto.' },
      { g: 'Trabajar', n: 'Salud y vitalidad', p: 'El trabajo le permite a la gente cuidar su salud.', x: 'La jornada deja tiempo para comer bien, moverse y hacerse chequeos.',
        s: 'Hay actividades de bienestar y nadie tiene tiempo de usarlas.', q: '¿Cuidarse aquí es lo fácil, o depende de la voluntad de cada quien?', c: 'Dejar libre de reuniones el tiempo de comida, en todos los turnos.', d: 'Uso real de las pausas, la comida y los chequeos por turno, solo en grupos de cinco o más.',
        dice: [['song', 'Un programa que enseñaba hábitos saludables cambió algunos hábitos, pero no los indicadores clínicos ni el desempeño después de 18 meses. Por eso este pilar mira las condiciones del trabajo.']] },
      { org: 'p5', g: 'Evolucionar', n: 'Cambio con sentido humano', p: 'La gente entiende los cambios y puede opinar a tiempo.', x: 'Existe un calendario único con los cambios que vive cada equipo.',
        s: 'El proyecto se entrega y meses después nadie lo usa.', q: '¿Cuántos cambios vive a la vez el mismo equipo, y quién lo está contando?', c: 'Poner todos los cambios en marcha en una sola hoja, por equipo, y pausar uno donde coincidan demasiados.', d: 'Cambios simultáneos por equipo.' },
      { org: 'p6', g: 'Evolucionar', n: 'Integración humano-IA', p: 'La IA ayuda a la gente más de lo que la amenaza.', x: 'Cuando una herramienta ahorra tiempo, se decide para qué se usa ese tiempo.',
        s: 'Hay más herramientas, más rapidez y el mismo cansancio.', q: 'Cuando la IA libera una hora, ¿quién decide qué pasa con ella?', c: 'Pedir a un equipo que elija la tarea que quiere soltar, y acordar antes el destino del tiempo liberado.', d: 'Horas liberadas y en qué se usaron.' },
      { org: 'p11', g: 'Cimiento', n: 'Políticas humanas', p: 'Las reglas tienen sentido y se cumplen para todos.', x: 'Los riesgos psicosociales, como la carga excesiva o el acoso, se evalúan y tienen un plan de acción.',
        s: 'Hay reglas que nadie puede explicar y otras que solo aplican a algunos.', q: '¿Esta regla tiene sentido para un ser humano?', c: 'Elegir la regla que más quejas genera y rediseñarla con Recursos Humanos, el área legal y quienes la viven.', d: 'Hallazgos de riesgo psicosocial cerrados.' }
    ],
    puerta: 'Si alguien reporta acoso, violencia o un riesgo grave, la organización actúa.',
    niveles: [
      ['Reactivo', 'Gasta sin mirar. Se actúa cuando hay crisis.'],
      ['Programas', 'Puede haber beneficios, pero el trabajo sigue igual.'],
      ['Integrado', 'El trabajo ya se rediseña en algunas áreas.'],
      ['Sistémico', 'La capacidad de la gente y los resultados se cuidan juntos.'],
      ['Propagador', 'Renueva lo que gasta, y sus equipos se lo enseñan a otros.']
    ],
    lectura: 'Desde tu puesto, se parece al nivel {n} de 5:', falta: ['Todavía no hay suficiente para leer un nivel', 'Marcaste «No sé o no aplica» en varias preguntas. Responde con alguien que vea otra parte de la organización.'],
    puertaTitulo: 'Primero, el cimiento', puertaTexto: 'Respondiste que la organización pocas veces actúa ante un acoso, una violencia o un riesgo grave. Ningún pilar compensa un daño que se permite, así que la lectura queda en nivel 1 hasta resolverlo.',
    figuras: 'Los ocho pilares y el cimiento', figurasTexto: 'Cada figura va del nivel 1 al 5. Un pilar no puede quedar más de un nivel por encima de su respuesta más baja: una buena percepción no tapa una mala práctica.',
    focos: 'Por dónde empezar', focosTexto: 'Son las piezas más bajas. El modelo pide trabajar como máximo dos a la vez.',
    sinFocos: ['Ninguna pieza está por debajo de la mitad', 'Contrasta esta lectura con personas de otros niveles antes de darla por buena.'],
    encajeTitulo: 'Combinaciones que hay que revisar',
    encajes: {
      seguridad: ['Seguridad para hablar, sin prioridades claras', 'El equipo puede estar cómodo y dejar de exigirse.'],
      proposito: ['Propósito fuerte, con una carga que no cabe', 'La gente comprometida suele ser la primera que se agota.'],
      lider: ['Buenos jefes, sin tiempo para su gente', 'Saben qué hacer y no pueden hacerlo.'],
      ia: ['IA que avanza, sin rediseñar el trabajo', 'El tiempo liberado se llena de más tareas.']
    },
    nosabe: { titulo: 'Lo que no sabías también dice algo', uno: 'Dejaste 1 pregunta en «No sé o no aplica». Si es algo que la organización ya hace, no está llegando a la gente.', varios: 'Dejaste {n} preguntas en «No sé o no aplica». Si son cosas que la organización ya hace, no están llegando a la gente.' },
    contraste: ['Compárala con otras miradas', ['Quien dirige suele enterarse tarde de lo que no funciona. Pide a tres personas de otros niveles que respondan lo mismo y compara.', 'Tú vives lo que decide la dirección y lo que siente tu equipo. Pide a alguien de cada lado que responda y compara.', 'Pide a una persona de otra área y a alguien con equipo a cargo que respondan lo mismo y compara.', 'Desde fuera se ve una parte. Pide a dos personas de dentro que respondan lo mismo y compara.']],
    alcance: 'Es una lectura inicial desde una sola persona. El Índice EvoHuman completo suma datos de la organización y muchas voces, y todavía está en construcción. Estas preguntas no se han validado con estudios.',
    comparte: '¿Nuestra organización gasta o renueva a su gente? Responde este diagnóstico de 4 minutos y comparamos.',
    cierre: ['Buscamos organizaciones que quieran ponerlo a prueba', 'Estamos construyendo el modelo en público, con aliados de empresas, salud y universidades. Escríbenos a hola@evohumanscience.com.']
  }
};
