// El modelo a fondo, en español. La versión en inglés está en en/modelo.js, con la misma estructura.
// {clave} se convierte en la cita numerada de REF. Lo que es hipótesis de EvoHuman se dice como hipótesis.
Object.assign(TXT, {
  grupoPilar: ['Dirigir', 'Trabajar', 'Evolucionar'], pregunta: 'La pregunta de diseño', disena: 'Qué se diseña', falla: 'Señal de que falla',
  motor: 'Cómo mueve el motor', variables: ['Lo que el trabajo pide', 'Lo que da', 'Lo que deja recuperar'], modelo: 'El modelo', cimiento: 'Es el cimiento del modelo',
  desgaste: 'Ciclo de desgaste', renovacion: 'Ciclo de renovación', completo: 'Volver al modelo completo'
});

// g: grupo (Dirigir, Trabajar, Evolucionar) · motor: demanda, recursos, recuperación · dice: evidencia con su límite
[
  { g: 0, pregunta: '¿Qué hace el sistema para que un buen jefe sea lo normal y no una suerte?',
    disena: 'A quién se asciende, cuántas personas tiene a cargo, cómo se le evalúa, cuánto tiempo tiene para su gente y cómo se cuida.',
    falla: 'Las malas noticias llegan tarde.', motor: ['Filtra lo que llega al equipo.', 'Seguridad para hablar.', 'Permiso real para desconectarse.'],
    dice: [['pletzer', 'El liderazgo constructivo se relaciona con más compromiso y menos agotamiento.'], ['aust', 'Formar líderes, por sí solo, da resultados contradictorios. Por eso todo trabajo con líderes termina en un cambio del trabajo de su equipo.']] },
  { g: 0, pregunta: '¿Puede cada persona explicar qué importa este año y para qué sirve lo suyo?',
    disena: 'Pocas prioridades, metas conversadas en los dos sentidos, criterios claros de reconocimiento y ascenso, y la forma de comunicar.',
    falla: 'Todo es prioridad y los rumores informan mejor que la empresa.', motor: ['Quita ambigüedad.', 'Sentido y dirección.', 'Menos preocupación fuera de horario.'],
    dice: [['biggs', 'Ver el trabajo propio conectado con las prioridades ayudó a mantener el compromiso. Es un solo estudio, en una policía estatal.'], ['colquitt', 'La percepción de justicia se relaciona con mejor desempeño y más ayuda entre compañeros.']] },
  { g: 1, pregunta: '¿Este puesto lo puede hacer bien una persona sana, todo el año, sin heroísmo?',
    disena: 'Carga, horarios, turnos, margen de decisión, reuniones, interrupciones y retroalimentación.',
    falla: 'El plan solo se cumple con horas extra.', motor: ['Ajusta la carga y el ritmo.', 'Autonomía y retroalimentación.', 'Pausas y tiempo para pensar.'],
    dice: [['aust', 'Los cambios en los horarios y tiempos de trabajo son la intervención con evidencia más firme.'], ['humphrey', 'Las características del trabajo se relacionan con las actitudes y el desempeño de quien lo hace.'], ['smart', 'Un buen trabajo reúne cinco cualidades: estimula, permite dominarlo, da autonomía, conecta con otros y se puede tolerar.']] },
  { g: 1, pregunta: '¿La forma de trabajar acerca a la gente o la aísla?',
    disena: 'La integración de quien llega, los encuentros entre áreas que dependen una de otra, la presencialidad con motivo y la atención a quien trabaja solo o de noche.',
    falla: 'La gente pide ayuda cuando ya es tarde.', motor: ['Reparte el peso.', 'Apoyo y pertenencia.', 'Compañeros que se cubren unos a otros.'],
    dice: [['ozcelik', 'La soledad en el trabajo se asocia con menor desempeño. El estudio cubre dos organizaciones.'], ['chiaburu', 'El apoyo de los compañeros se relaciona con mejores actitudes y menos abandono, incluso al descontar al jefe.']] },
  { g: 1, pregunta: '¿El lugar y las herramientas ayudan a pensar, moverse y descansar?',
    disena: 'Luz, aire, ruido, ergonomía, áreas de descanso también en planta, y cuántas aplicaciones y avisos recibe cada puesto.',
    falla: 'Quien necesita concentrarse se lleva el trabajo a casa.', motor: ['Baja el ruido y las interrupciones.', 'Luz, aire y herramientas que sirven.', 'Lugares para descansar.'],
    dice: [['boubekri', 'Tener ventanas se asocia con más sueño y vitalidad. Es un estudio piloto.'], ['bernstein', 'Al pasar a oficina abierta bajó cerca de 70% la conversación cara a cara, en dos sedes.']] },
  { g: 1, pregunta: '¿Cuidarse aquí es lo fácil, o depende de la voluntad de cada quien?',
    disena: 'La comida disponible en el trabajo, los espacios y tiempos para moverse, los horarios que respetan el sueño, los chequeos preventivos y el apoyo en salud mental.',
    falla: 'Hay actividades de bienestar y nadie tiene tiempo de usarlas.', motor: ['Quita horarios que chocan con comer y dormir.', 'Buena comida, movimiento y prevención a mano.', 'Protege el sueño y las pausas.'],
    dice: [['song', 'Un programa de hábitos cambió algunas conductas, pero no los indicadores clínicos ni el desempeño a los 18 meses. Por eso este pilar empieza por las condiciones.'], ['penalvo', 'En 121 estudios, los programas de bienestar en el trabajo mejoraron un poco la dieta, el peso y la presión arterial. Los resultados varían mucho entre programas.'], ['olson', 'Al dar más control sobre el horario y formar a los jefes para apoyar, la gente durmió 8 minutos más por día. El efecto es pequeño, y falta probar el pilar completo.']] },
  { g: 2, pregunta: '¿Cuántos cambios vive a la vez el mismo equipo, y quién lo está contando?',
    disena: 'Un calendario único de cambios, participación desde el inicio, acompañamiento de los jefes y aprendizaje dentro de la jornada.',
    falla: 'El proyecto se entrega y meses después nadie lo usa.', motor: ['Dosifica los cambios.', 'Participación y aprendizaje.', 'Un cambio se asienta antes del siguiente.'],
    dice: [['flovik', 'Los cambios repetidos se asociaron con peores condiciones de trabajo: más exigencia, menos control y menos claridad.'], ['coch', 'Los grupos que ayudaron a diseñar el cambio superaron su producción anterior.']] },
  { g: 2, pregunta: 'Cuando la IA libera una hora, ¿quién decide qué pasa con ella?',
    disena: 'Qué tareas se entregan, cómo cambian los puestos antes de automatizar, las normas de uso y el destino del tiempo liberado.',
    falla: 'Hay más herramientas, más rapidez y el mismo cansancio.', motor: ['Quita tareas repetitivas.', 'Nuevas capacidades.', 'Protege el tiempo liberado.'],
    dice: [['brynjolfsson', 'Un asistente de IA permitió resolver 15% más casos por hora.'], ['ranganathan', 'En una empresa tecnológica, la IA intensificó el trabajo en vez de reducirlo. Es una sola empresa.']] }
].forEach((t, k) => Object.assign(PILARES[k], t));

// Las piezas del modelo, en el orden en que se leen. ve: pantalla que acompaña · luz: parte de la figura que se enciende
const MODELO = [
  { id: 'todo', ve: 'modelo', luz: 'ola', n: 'El modelo completo', l: '',
    h: `<p class="gana">Una organización es un sistema vivo: gasta energía humana para producir resultados y tiene que renovarla para seguir produciéndolos.</p>
      <p>Organizational wellness es diseñar la organización para que esa renovación ocurra en el trabajo de todos los días. Se lee de arriba abajo, desde el resultado hasta la persona que lo hace posible.</p>[piezas]` },
  { id: 'resultados', ve: 'modelo', luz: 'techo', n: 'Los resultados', l: 'Cumplir la estrategia y poder cambiarla a tiempo.',
    h: `<p>El modelo busca dos resultados. Una organización que logra los dos, una y otra vez, es lo que llamamos una organización infinita.</p>
      <dl><div><dt>Resultados sostenibles</dt><dd>Cumplir la estrategia periodo tras periodo, sin que cada cierre vuelva a ser una batalla.</dd></div>
      <div><dt>Agilidad para el cambio</dt><dd>Adaptarse a tiempo, sin que la gente entre en modo defensa.</dd></div></dl>
      <h4>Qué tan firme es esto</h4><p>Hay evidencia de que las personas en buen estado rinden mejor.{harter}{bellet} Casi no hay estudios que sigan toda la cadena durante varios años. Que ese rendimiento se sostenga y facilite el cambio es nuestra hipótesis, y la vamos a probar.</p>` },
  { id: 'equipos', ve: 'equipos', luz: '', n: 'High Performance Teams', l: 'Rinden alto y conservan su capacidad.',
    h: `<p class="gana">Un High Performance Team logra metas exigentes de forma repetida, aprende mientras trabaja y termina cada ciclo con igual o más capacidad que al empezar.</p>
      <p>Esa última parte lo distingue de un equipo que solo tuvo un buen trimestre.</p>
      <h4>Las cinco condiciones</h4>
      <dl><div><dt>1. Una meta común, específica y exigente</dt><dd>Las metas de grupo claras elevan el rendimiento; las individuales centradas en uno mismo pueden bajarlo.{kleingeld}</dd></div>
      <div><dt>2. Seguridad psicológica con responsabilidad</dt><dd>Hablar sin miedo favorece el aprendizaje.{edmondson}{frazier} En tareas rutinarias, un nivel muy alto puede bajar el desempeño si nadie responde por el resultado.{eldor}</dd></div>
      <div><dt>3. Apoyo entre compañeros</dt><dd>Se relaciona con mejores actitudes y menos abandono, incluso al descontar al jefe.{chiaburu}</dd></div>
      <div><dt>4. Autonomía para resolver</dt><dd>El equipo decide sobre lo que conoce y tiene a quién acudir.</dd></div>
      <div><dt>5. Un ritmo que incluye recuperación</dt><dd>Después de un esfuerzo alto hay una bajada planeada.</dd></div></dl>
      <h4>Qué más dice la evidencia</h4>
      <dl class="estudios"><div><dt>Donde la gente está mejor, el negocio va mejor.</dt><dd>En 7.939 unidades de negocio, más satisfacción y compromiso iban de la mano de más productividad, más ganancia, menos rotación y menos accidentes.{harter}</dd></div>
      <div><dt>Juntar a los más brillantes no alcanza.</dt><dd>La inteligencia de un grupo dependió poco de la de sus miembros. Contaron más la sensibilidad social y el reparto de los turnos para hablar.{woolley}</dd></div></dl>
      <p>La mayoría de estos estudios muestran relación, y no siempre causa.</p>` },
  { id: 'motor', ve: 'modelo', luz: 'motor', n: 'El motor', l: 'Lo que el trabajo pide, lo que da y lo que deja recuperar.',
    h: `<p class="gana">Cada trabajo pide, da y deja recuperar. Si pide más de lo que da y deja recuperar, la capacidad se gasta.</p>
      <dl><div><dt>Lo que pide</dt><dd>Carga, interrupciones, conflicto, ambigüedad, cambios seguidos.</dd></div>
      <div><dt>Lo que da</dt><dd>Autonomía, claridad, apoyo, retroalimentación, herramientas.</dd></div>
      <div><dt>Lo que deja recuperar</dt><dd>Pausas, sueño, desconexión, vacaciones reales.</dd></div></dl>
      <h4>La misma presión puede gastar la capacidad o renovarla</h4><p>Elige un ciclo y mira qué le pasa a la organización.</p>[ciclos]
      <h4>De dónde sale</h4>
      <p>Las dos primeras variables vienen de la teoría de demandas y recursos.{jdr} Separamos la recuperación porque es la primera que se sacrifica, y cuesta más desconectarse justo después de los días más duros.{siempre}{wendsche}</p>
      <p>Repenning y Sterman llamaron trampa de capacidad a lo que pasa cuando un proceso responde a la presión trabajando más duro y recortando la mejora: el número sube hoy y cae después.{repenning} Nuestra propuesta extiende esa trampa a las personas. El descanso que se recorta desgasta a la gente, y los dos desgastes se alimentan entre sí. Es una hipótesis y se puede probar.</p>
      <p>Conviene saberlo antes de empezar: al salir del ciclo de desgaste, el resultado suele bajar un poco antes de mejorar.</p>` },
  { id: 'pilares', ve: 'modelo', luz: 'columnas', n: 'Los ocho pilares', l: 'Dirigir, trabajar y evolucionar.',
    h: `<p>El equilibrio del motor se diseña desde tres lugares: cómo se dirige, cómo se trabaja y cómo se evoluciona. Ahí viven los ocho pilares.</p>[pilares]
      <h4>Reglas de encaje</h4><p>Un pilar fuerte junto a uno débil puede hacer daño. Estas son las combinaciones que revisamos siempre. Son propuestas nuestras.</p>
      <dl><div><dt>Seguridad para hablar sin metas claras</dt><dd>El equipo está cómodo y deja de exigirse.</dd></div>
      <div><dt>Autonomía sin prioridades claras</dt><dd>Cada quien empuja en una dirección.</dd></div>
      <div><dt>Propósito sin carga sostenible</dt><dd>La gente más comprometida es la primera que se agota.</dd></div>
      <div><dt>Formación de líderes sin tiempo para liderar</dt><dd>El jefe sabe qué hacer y no puede hacerlo.</dd></div>
      <div><dt>Programas de salud sin tiempo para usarlos</dt><dd>La oferta existe, la carga sigue igual y cuidarse vuelve a depender de cada quien.</dd></div>
      <div><dt>IA sin rediseño del trabajo</dt><dd>El tiempo liberado se llena de más tareas.</dd></div>
      <div><dt>Metas exigentes sin recuperación</dt><dd>Hay un gran trimestre y luego una caída.</dd></div></dl>` },
  { id: 'cimiento', ve: 'modelo', luz: 'cimiento', n: 'El cimiento', l: 'Políticas humanas que se cumplen.',
    h: `<p class="gana">Ningún pilar compensa un daño que la organización permite.</p>
      <p>Por eso el cimiento es una condición de entrada. Primero se atienden la violencia, el acoso, las jornadas peligrosas y los riesgos graves. Después se trabaja en crecer.</p>
      <dl><div><dt>Prevenir</dt><dd>Identificar y controlar los riesgos psicosociales, con ISO 45003 como guía internacional.{iso}</dd></div>
      <div><dt>Cumplir</dt><dd>Seguir la norma de cada país y usar lo que ya obliga a medir. Por ejemplo, la NOM-035 en México, la Resolución 2764 en Colombia o el cuestionario CEAL-SM en Chile.</dd></div>
      <div><dt>Humanizar</dt><dd>Revisar cada política con una pregunta: ¿esta regla tiene sentido para un ser humano? Las que no lo tienen se rediseñan dentro de la ley.</dd></div></dl>
      [politicas]` },
  { id: 'persona', ve: 'persona', luz: '', n: 'La persona', l: 'Doce factores de cuerpo, mente y vida.',
    h: `<p class="gana">La biología de la persona es la base: dice qué necesita quien trabaja.</p>
      <p>Todo pilar se revisa por cómo afecta estos doce factores. La persona es el criterio con el que se juzga el diseño, y nunca la responsable de compensar un mal diseño.</p>[factores]
      <h4>Por qué hay que diseñar con estos límites</h4><p>El estrés sin control debilita las funciones con las que se decide y se planifica.{arnsten} Cuando se acumula, desgasta el cuerpo y el cerebro.{mcewen}</p>` },
  { id: 'principios', ve: 'modelo', luz: 'ola', n: 'Seis principios', l: 'Para decidir cuando el modelo no trae la respuesta escrita.',
    h: `<dl><div><dt>1. La biología es un requisito de diseño</dt><dd>Sueño, atención, estrés y pertenencia tienen límites. Se diseña con ellos, igual que una máquina se diseña con los límites del material.</dd></div>
      <div><dt>2. Primero se cambia el trabajo, después se le pide algo a la persona</dt><dd>NIOSH, el instituto de salud ocupacional de Estados Unidos, pone primero eliminar la condición que daña y al final animar a cambiar hábitos.{niosh}</dd></div>
      <div><dt>3. Las partes valen por cómo encajan</dt><dd>Russell Ackoff lo explicaba con un auto armado con la mejor pieza de cada marca: no funcionaría. Ningún pilar se toca sin mirar a sus vecinos.</dd></div>
      <div><dt>4. Toda demanda nueva trae su recuperación</dt><dd>Cuando entra una meta, un cambio o una herramienta, se decide en ese momento qué sale o cuándo se descansa.</dd></div>
      <div><dt>5. Quien vive el trabajo ayuda a diseñarlo</dt><dd>En un experimento clásico, los grupos que participaron en diseñar el cambio superaron su producción anterior.{coch}</dd></div>
      <div><dt>6. Se mide antes de afirmar</dt><dd>Cada intervención parte de una línea base y dice de antemano qué dato mostraría que no funcionó.</dd></div></dl>` },
  { id: 'aplicar', ve: 'modelo', luz: 'ola', n: 'Cómo se aplica', l: 'Medir, diseñar y propagar.',
    h: `<p>Es un ciclo de mejora continua, con la misma disciplina que se usa para un proceso.</p>
      <h4>Medir</h4><dl><div><dt>1. Escuchar</dt><dd>Entrevistas, observación del trabajo real y datos que la empresa ya tiene.</dd></div><div><dt>2. Priorizar</dt><dd>Dos pilares como máximo, según su peso en la estrategia, el tamaño de la brecha y el daño que evitan.</dd></div></dl>
      <h4>Diseñar</h4><dl><div><dt>3. Crear con la gente</dt><dd>Quienes hacen el trabajo proponen el cambio y también lo que se deja de hacer.</dd></div><div><dt>4. Probar</dt><dd>En un área, con fecha de revisión y, cuando se puede, un área parecida para comparar.</dd></div></dl>
      <h4>Propagar</h4><dl><div><dt>5. Sostener</dt><dd>Lo que funcionó entra en políticas, tableros y rutinas. Sin apoyo continuo, las mejoras suelen perderse.{giovanis}</dd></div><div><dt>6. Extender</dt><dd>Los equipos que lo vivieron se lo enseñan a otros, y se vuelve a medir.</dd></div></dl>
      <h4>Qué tan fuerte es una acción</h4><p>Antes de aprobarla se mira en qué escalón está. Un plan que solo educa y anima es un programa de beneficios. La escala viene de NIOSH{niosh}; el ejemplo, un exceso de reuniones, es nuestro.</p>
      <ol class="escala"><li><b>Eliminar</b> Cancelar las reuniones sin decisión.</li><li><b>Sustituir</b> Pasar los informes a un tablero.</li><li><b>Rediseñar</b> Mañanas protegidas para concentrarse.</li><li><b>Educar</b> Un taller de reuniones efectivas.</li><li><b>Animar</b> Un recordatorio para tomar pausas.</li></ol>` },
  { id: 'medir', ve: 'modelo', luz: 'niveles', n: 'Cómo se mide', l: 'Un índice en construcción, con cinco niveles.',
    h: `<p>El Índice EvoHuman dará a cada pilar y al cimiento un nivel del 1 al 5, con tres fuentes: lo que la gente percibe, lo que la empresa hace y lo que muestran los datos. Todavía está en construcción.</p>
      <h4>Los cinco niveles</h4>
      <dl><div><dt>1. Reactivo</dt><dd>Gasta sin mirar. Se actúa cuando hay crisis.</dd></div><div><dt>2. Programas</dt><dd>Ofrece beneficios, pero el trabajo sigue igual.</dd></div><div><dt>3. Integrado</dt><dd>Rediseña el trabajo en algunas áreas y mide cada año.</dd></div><div><dt>4. Sistémico</dt><dd>Revisa capacidad y resultados en el mismo tablero.</dd></div><div><dt>5. Propagador</dt><dd>Renueva lo que gasta, y sus equipos se lo enseñan a otros.</dd></div></dl>
      <h4>Cómo se lee</h4><ul><li>El perfil manda sobre el promedio. Un 5 en propósito y un 1 en carga son una alerta.</li><li>La fuente más débil pone el límite: una buena encuesta no tapa una mala práctica.</li><li>Con un daño grave sin atender, la organización queda en nivel 1 hasta resolverlo.</li></ul>
      <h4>Los datos del cuerpo son de cada persona</h4><p>Medir el sueño o el ritmo cardíaco es voluntario. La empresa solo ve datos de grupos de cinco o más, nunca los usa para evaluar o vigilar, y no cuentan para el índice.</p>` },
  { id: 'origen', ve: 'modelo', luz: 'cimiento', n: 'De dónde viene y qué falta probar', l: 'Las ideas de otros, las nuestras y lo que está por demostrar.',
    h: `<p>EvoHuman une modelos que ya existen con un motor común. Esto es lo que tomamos de cada uno.</p>
      <dl><div><dt>Demandas y recursos{jdr}</dt><dd>Dos de las tres variables del motor.</dd></div><div><dt>HERO, organizaciones saludables y resilientes{hero}</dt><dd>La idea de que organización y personas sanas se refuerzan.</dd></div><div><dt>Modelo Shingo{shingo}</dt><dd>El propósito y los sistemas mueven la conducta.</dd></div><div><dt>Total Worker Health{niosh}</dt><dd>Actuar primero sobre las condiciones de trabajo.</dd></div><div><dt>ISO 45003{iso}</dt><dd>El cimiento: gestionar el riesgo psicosocial como los demás riesgos.</dd></div></dl>
      <p>El término organizational wellness ya se usa en la investigación. Bennett, Banks y Chan, por ejemplo, proponen un marco que une la salud de las personas y de la organización.{bennett}</p>
      <h4>Lo que aportamos</h4><ul><li>El doble desgaste, del proceso y de la gente.</li><li>Un alto desempeño que cuenta la capacidad con la que termina el equipo.</li><li>Las reglas de encaje entre pilares.</li><li>La IA dentro del modelo, con una decisión sobre el tiempo liberado.</li></ul>
      <h4>Lo que falta demostrar</h4><p>El modelo completo todavía no se ha probado en ninguna organización. Estas son nuestras hipótesis:</p>
      <ol><li>El equilibrio del motor predice el desgaste mejor que la carga sola.</li><li>Recortar descanso y mejora anticipa peores resultados después.</li><li>Cambiar el trabajo mejora más que solo formar.</li><li>Un perfil parejo rinde más que uno desbalanceado con el mismo promedio.</li><li>Decidir el destino del tiempo liberado mejora la adopción de IA.</li><li>Los equipos que conservan su capacidad sostienen mejor sus metas.</li></ol>
      <p>Si los datos dicen otra cosa, cambiamos el modelo. Ocho pilares podrían terminar siendo cinco.</p><p><button type="button" class="accion" data-panel="p-alianza">Ayúdanos a probarlo</button></p>` }
];

// Los dos ciclos del motor
const CICLOS = [
  ['Falta el resultado y sube la presión.', 'Se recortan el descanso, la mejora y la conversación.', 'Baja la capacidad de la gente y la del sistema.', 'El siguiente resultado cuesta más que el anterior.'],
  ['Se protege tiempo para rediseñar y recuperarse.', 'La gente piensa, aprende y resuelve mejor.', 'Sube la capacidad de la gente y la del sistema.', 'El resultado libera tiempo que se vuelve a invertir.']
];
