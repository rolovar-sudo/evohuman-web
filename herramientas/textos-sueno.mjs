// Textos de la página de Sueño, [español, inglés]. Los usa herramientas/sueno.mjs.
// Antes de sumar un estudio: leer al menos su resumen, comprobar el DOI y escribir hasta dónde llega.
export const REFS = {
  watson: ['Watson N. F. y otros', 'Recommended amount of sleep for a healthy adult: a joint consensus statement', 'Sleep', 2015, 'https://doi.org/10.5665/sleep.4716', ['Consenso de expertos, para personas de 18 a 60 años.', 'Expert consensus, for people aged 18 to 60.']],
  windred: ['Windred D. P. y otros', 'Sleep regularity is a stronger predictor of mortality risk than sleep duration', 'Sleep', 2024, 'https://doi.org/10.1093/sleep/zsad253', ['60.977 personas del Reino Unido, con una edad media de 63 años. Muestra relación, no causa.', '60,977 people in the United Kingdom, 63 years old on average. Shows association, not cause.']],
  rasch: ['Rasch B., Born J.', 'About sleep’s role in memory', 'Physiological Reviews', 2013, 'https://doi.org/10.1152/physrev.00032.2012', ['Revisión de la literatura.', 'Literature review.']],
  dongen: ['Van Dongen H. P. A. y otros', 'The cumulative cost of additional wakefulness', 'Sleep', 2003, 'https://doi.org/10.1093/sleep/26.2.117', ['Experimento de laboratorio con 48 personas sanas de 21 a 38 años.', 'Laboratory experiment with 48 healthy people aged 21 to 38.']],
  palmer: ['Palmer C. A. y otros', 'Sleep loss and emotion: a systematic review and meta-analysis of over 50 years of experimental research', 'Psychological Bulletin', 2024, 'https://doi.org/10.1037/bul0000410', ['Metaanálisis de 154 experimentos, 5.717 personas.', 'Meta-analysis of 154 experiments, 5,717 people.']],
  barnes: ['Barnes C. M. y otros', '“You wouldn’t like me when I’m sleepy”: leaders’ sleep, daily abusive supervision, and work unit engagement', 'Academy of Management Journal', 2015, 'https://doi.org/10.5465/amj.2013.1063', ['Jefes y sus equipos, encuestados durante diez días de trabajo.', 'Managers and their teams, surveyed over ten working days.']],
  cafe: ['Gardiner C. y otros', 'The effect of caffeine on subsequent sleep: a systematic review and meta-analysis', 'Sleep Medicine Reviews', 2023, 'https://doi.org/10.1016/j.smrv.2023.101764', ['Metaanálisis de 24 estudios.', 'Meta-analysis of 24 studies.']],
  alcohol: ['Gardiner C. y otros', 'The effect of alcohol on subsequent sleep in healthy adults: a systematic review and meta-analysis', 'Sleep Medicine Reviews', 2025, 'https://doi.org/10.1016/j.smrv.2024.102030', ['Metaanálisis de 27 estudios. El efecto sobre el tiempo total de sueño quedó sin aclarar.', 'Meta-analysis of 27 studies. The effect on total sleep time remained unclear.']],
  burns: ['Burns A. C. y otros', 'Time spent in outdoor light is associated with mood, sleep, and circadian rhythm-related outcomes', 'Journal of Affective Disorders', 2021, 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8892387', ['Más de 400.000 personas. Muestra relación, no causa.', 'More than 400,000 people. Shows association, not cause.']],
  kredlow: ['Kredlow M. A. y otros', 'The effects of physical activity on sleep: a meta-analytic review', 'Journal of Behavioral Medicine', 2015, 'https://doi.org/10.1007/s10865-015-9617-6', ['Metaanálisis de 66 estudios.', 'Meta-analysis of 66 studies.']],
  bano: ['Haghayegh S. y otros', 'Before-bedtime passive body heating by warm shower or bath to improve sleep', 'Sleep Medicine Reviews', 2019, 'https://doi.org/10.1016/j.smrv.2019.04.008', ['Metaanálisis de 13 estudios. Los autores piden más investigación.', 'Meta-analysis of 13 studies. The authors call for more research.']],
  chang: ['Chang A. M. y otros', 'Evening use of light-emitting eReaders negatively affects sleep, circadian timing, and next-morning alertness', 'PNAS', 2015, 'https://doi.org/10.1073/pnas.1418490112', ['Experimento de laboratorio.', 'Laboratory experiment.']],
  riemann: ['Riemann D. y otros', 'The European Insomnia Guideline: an update on the diagnosis and treatment of insomnia 2023', 'Journal of Sleep Research', 2023, 'https://doi.org/10.1111/jsr.14035', ['Guía clínica europea.', 'European clinical guideline.']],
  carney: ['Carney C. E. y otros', 'The consensus sleep diary: standardizing prospective sleep self-monitoring', 'Sleep', 2012, 'https://doi.org/10.5665/sleep.1642', ['Diario de referencia acordado por expertos. El nuestro usa preguntas propias.', 'Reference diary agreed by experts. Ours uses its own questions.']],
  relojes: ['Schyvens A. M. y otros', 'A performance validation of six commercial wrist-worn wearable sleep-tracking devices for sleep stage scoring compared to polysomnography', 'Sleep Advances', 2025, 'https://doi.org/10.1093/sleepadvances/zpaf021', ['62 personas, una noche en el laboratorio.', '62 people, one night in the laboratory.']],
  baron: ['Baron K. G. y otros', 'Orthosomnia: are some patients taking the quantified self too far?', 'Journal of Clinical Sleep Medicine', 2017, 'https://doi.org/10.5664/jcsm.6472', ['Describe tres casos.', 'Describes three cases.']],
  apnea: ['Benjafield A. V. y otros', 'Estimation of the global prevalence and burden of obstructive sleep apnoea', 'The Lancet Respiratory Medicine', 2019, 'https://doi.org/10.1016/S2213-2600(19)30198-5', ['Estimación a partir de estudios publicados. La financió un fabricante de equipos para la apnea.', 'Estimate based on published studies. Funded by a maker of sleep apnea devices.']],
  xie: ['Xie L. y otros', 'Sleep drives metabolite clearance from the adult brain', 'Science', 2013, 'https://doi.org/10.1126/science.1241224', ['Experimento en ratones.', 'Experiment in mice.']],
  miao: ['Miao A. y otros', 'Brain clearance is reduced during sleep and anesthesia', 'Nature Neuroscience', 2024, 'https://doi.org/10.1038/s41593-024-01638-y', ['Experimento en ratones machos.', 'Experiment in male mice.']]
};

export const T = {
  titulo: ['Sueño, la explicación completa | EvoHuman', 'Sleep, the full explanation | EvoHuman'],
  descripcion: ['Qué hace el cuerpo mientras duermes, qué se lo impide, qué puedes cambiar tú y qué tiene que cambiar tu trabajo. Con los estudios y sus límites.', 'What your body does while you sleep, what gets in its way, what you can change and what your workplace has to change. With the studies and their limits.'],
  h1: ['Sueño', 'Sleep'],
  lema: ['Qué hace tu cuerpo mientras duermes, qué se lo impide y qué se puede cambiar, en tu casa y en tu trabajo.', 'What your body does while you sleep, what gets in its way, and what can change at home and at work.'],
  diario: ['Llevar mi diario de sueño', 'Keep my sleep diary (in Spanish)'],
  recorrer: ['Recorrer una noche', 'Walk through a night'],
  portada: ['EvoHuman, volver a la portada', 'EvoHuman, back to the home page'], idioma: ['Idioma', 'Language'],
  escena: ['Una multitud de figuras acostadas que respira despacio. La última en acostarse es naranja.', 'A crowd of figures lying down and breathing slowly. The last one to lie down is orange.'],

  nocheT: ['Una noche, de once a siete', 'One night, from eleven to seven'],
  nocheP: ['Mueve la hora y mira en qué está tu cuerpo. Después prueba qué le hace a esa misma noche un café, dos copas o acostarte tarde.', 'Move the time and see what your body is doing. Then try what a coffee, two drinks or a late bedtime do to that same night.'],
  mueve: ['Hora de la noche', 'Time of night'],
  grupo: ['Qué pasó antes de dormir', 'What happened before bed'],
  dibujo: ['Dibujo ilustrativo de la noche de una persona adulta. Cada figura son diez minutos. No es una medición, y cada noche es distinta.', 'Illustrative drawing of an adult’s night. Each figure is ten minutes. It is not a measurement, and every night is different.'],
  duerme: ['Dormido {s}. Profundo {p}. REM {r}.', 'Asleep {s}. Deep {p}. REM {r}.'],

  notaT: ['Lo que se nota al día siguiente', 'What shows the next day'],
  cuantoT: ['Siete horas o más, a la misma hora', 'Seven hours or more, at the same time'],
  cuanto: [['Para la mayoría de los adultos, el consenso médico son siete horas o más, con regularidad. {watson} Hay quien necesita más: gente joven, enferma o que viene de dormir poco.', 'For most adults the medical consensus is seven hours or more, on a regular basis. {watson} Some people need more: the young, the ill, or anyone recovering from short nights.'],
    ['La hora importa tanto como la cantidad. En más de 60.000 personas, la regularidad anticipó el riesgo de muerte mejor que la duración. {windred} No prueba que una cosa cause la otra, pero la regularidad es algo que se puede cambiar esta misma semana.', 'Timing matters as much as quantity. In more than 60,000 people, regularity predicted the risk of death better than duration did. {windred} It does not prove that one causes the other, but regularity is something you can change this very week.']],

  tuT: ['Lo que puedes mover tú, hora por hora', 'What you can move, hour by hour'],
  tuP: ['No hace falta hacerlo todo. Empieza por uno, durante tres semanas.', 'You don’t need to do it all. Start with one, for three weeks.'],

  trabajoT: ['Lo que tiene que cambiar el trabajo', 'What work has to change'],
  trabajoP: ['Pedirle a alguien que duerma mejor y escribirle a las once de la noche no funciona. Esta parte no depende de la persona.', 'Asking someone to sleep better and then messaging them at eleven at night does not work. This part is not up to the person.'],
  evalua: ['Evalúa tu organización', 'Assess your organization'],

  medirT: ['Tres formas de medirlo', 'Three ways to measure it'],
  medirN: ['Medir demasiado también quita el sueño. Hay personas que se preocupan más por la nota del reloj que por cómo se sienten. {baron} Por eso nuestro diario no pone nota.', 'Measuring too much can also keep you awake. Some people worry more about the score on their watch than about how they feel. {baron} That is why our diary gives no score.'],

  ayudaT: ['Cuándo consultar a un médico', 'When to see a doctor'],
  ayudaP: ['Nada de esto se arregla con hábitos solos. Si te reconoces en uno, pide cita.', 'Habits alone will not fix any of these. If you recognize yourself in one, make an appointment.'],
  ayuda: [['Roncas fuerte y alguien ha visto que dejas de respirar. La apnea afecta, según una estimación, a 936 millones de adultos de 30 a 69 años. {apnea}', 'You snore loudly and someone has seen you stop breathing. By one estimate, sleep apnea affects 936 million adults aged 30 to 69. {apnea}'],
    ['Te duermes sin querer durante el día, sobre todo al conducir o al manejar una máquina. No esperes a la cita para dejar de hacerlo.', 'You fall asleep without meaning to during the day, above all while driving or running a machine. Stop doing it now, before the appointment.'],
    ['Te cuesta dormir tres noches por semana o más, desde hace tres meses, y de día se nota. El primer tratamiento recomendado es una terapia, la cognitivo-conductual para el insomnio, antes que las pastillas. {riemann}', 'You have trouble sleeping three or more nights a week, for three months, and it shows during the day. The first treatment recommended is a therapy, cognitive behavioral therapy for insomnia, before pills. {riemann}'],
    ['Sientes una necesidad incómoda de mover las piernas al acostarte, y se calma al moverlas.', 'You feel an uncomfortable urge to move your legs when you lie down, and moving them relieves it.']],
  ayudaN: ['Si tomas medicación para dormir, no la dejes por tu cuenta.', 'If you take medication to sleep, do not stop it on your own.'],

  moduloT: ['El módulo de sueño', 'The sleep module'],
  moduloP: ['Está dentro de la plataforma de EvoHuman, junto a tus hábitos. Se entra con tu cuenta, y tu empresa nunca ve tus datos.', 'It lives inside the EvoHuman platform, next to your habits. You enter with your account, and your company never sees your data. For now it is in Spanish.'],
  modulo: [[['Un diario de un minuto', 'A one-minute diary'], ['Cada mañana anotas a qué hora te acostaste, cuánto tardaste en dormirte y cómo despertaste.', 'Each morning you note when you went to bed, how long it took to fall asleep and how you woke up.']],
    [['Tus noches en una sola línea de tiempo', 'Your nights on a single timeline'], ['Ves tu noche típica y cuánto se mueve tu hora de levantarte de un día a otro.', 'You see your typical night and how much your wake-up time shifts from day to day.']],
    [['Tus hábitos junto a tus noches', 'Your habits next to your nights'], ['Con cinco noches de cada lado, comparas cuánto duermes cuando cumples un hábito y cuando no.', 'With five nights on each side, you compare how long you sleep when you keep a habit and when you don’t.']],
    [['Un coach que conoce las dos cosas', 'A coach that knows both'], ['Le preguntas qué cambiar primero. No diagnostica, y te dice cuándo toca consultar.', 'You ask it what to change first. It does not diagnose, and it tells you when to see someone.']]],

  sabemosT: ['Lo que queremos averiguar', 'What we want to find out'],
  sabemosP: ['El sueño es un área de investigación y desarrollo de EvoHuman. Todavía no tenemos resultados propios. Estas son las preguntas con las que empezamos.', 'Sleep is a research and development area at EvoHuman. We have no results of our own yet. These are the questions we are starting with.'],
  sabemos: [['¿Ayuda más mover la hora de levantarse o la de acostarse?', 'Does it help more to move your wake-up time or your bedtime?'], ['¿Cuánto mejora el sueño de un equipo cuando cambian sus horarios, y no solo sus hábitos?', 'How much does a team’s sleep improve when its schedules change, and not just its habits?'], ['¿Quién sigue anotando su sueño a las ocho semanas, y a quién le conviene dejar de hacerlo?', 'Who is still tracking their sleep after eight weeks, and who is better off stopping?']],
  discuteT: ['Y algo que todavía se discute', 'And something still in dispute'],
  discute: ['Quizá has leído que el cerebro se limpia mientras duermes. La idea viene de un experimento con ratones de 2013. {xie} En 2024 otro grupo, también con ratones, midió lo contrario. {miao} Hasta que se aclare, no lo usamos como argumento.', 'You may have read that the brain cleans itself while you sleep. The idea comes from a 2013 experiment in mice. {xie} In 2024 another group, also working with mice, measured the opposite. {miao} Until that is settled, we do not use it as an argument.'],
  refsT: ['Los estudios', 'The studies'],
  aviso: ['Información general, no consejo médico. Revisada en diciembre de 2026.', 'General information, not medical advice. Reviewed in December 2026.'],
  persona: ['Los doce factores de la persona', 'The twelve factors of the person'], prot: ['Protocolos', 'Protocols (in Spanish)'], ref: ['Estudio', 'Study']
};

// Lo que se nota: [qué, explicación]
export const NOTA = [
  [['La cabeza va más lenta y no te enteras', 'Your mind slows down and you don’t notice'], ['Dos semanas durmiendo seis horas o menos dejaron la atención tan mal como hasta dos noches en vela. Las personas del experimento apenas se dieron cuenta. {dongen}', 'Two weeks of six hours or less left attention as poor as up to two nights without sleep. The people in the experiment barely noticed. {dongen}']],
  [['Menos alegría, más ansiedad', 'Less joy, more anxiety'], ['Es lo más constante en 154 experimentos en los que se quitó sueño a personas sanas. {palmer}', 'That is the most consistent result across 154 experiments that took sleep away from healthy people. {palmer}']],
  [['Más accidentes en el trabajo', 'More accidents at work'], ['Quienes tenían problemas de sueño tuvieron 1,62 veces más riesgo de lesionarse. {uehli}', 'People with sleep problems had 1.62 times the risk of injury. {uehli}']],
  [['Lo paga también el equipo', 'The team pays for it too'], ['Tras una mala noche, los jefes trataron peor a su gente ese día, y el equipo se involucró menos. Contó la calidad del sueño, no las horas. {barnes}', 'After a bad night, managers treated their people worse that day, and the team was less engaged. Sleep quality mattered, not hours. {barnes}']]
];
// Hora por hora: [hora, qué, explicación, fuerza (0 lo muestra, 1 lo sugiere)]
export const FUERZA = [['La evidencia lo muestra', 'The evidence shows it'], ['La evidencia lo sugiere', 'The evidence suggests it']];
export const HORAS = [
  ['7:00', ['Sal a la luz del día', 'Get out into daylight'], ['Unos minutos afuera al empezar la mañana. Quienes pasan más tiempo con luz exterior reportan menos insomnio. {burns}', 'A few minutes outside early in the morning. People who spend more time in outdoor light report less insomnia. {burns}'], 1],
  ['12:00', ['Muévete', 'Move'], ['El ejercicio regular mejora la calidad del sueño y ayuda a dormirse antes. Los efectos van de pequeños a moderados. {kredlow}', 'Regular exercise improves sleep quality and helps you fall asleep sooner. The effects are small to moderate. {kredlow}'], 0],
  ['14:00', ['La última taza de café', 'The last cup of coffee'], ['Una taza necesita casi nueve horas de distancia con la cama para no recortar la noche. {cafe}', 'A cup needs almost nine hours before bed so that it does not cut the night short. {cafe}'], 0],
  ['20:00', ['Mejor sin alcohol', 'Better without alcohol'], ['Dos copas ya acortan el sueño REM. {alcohol}', 'Two drinks are enough to shorten REM sleep. {alcohol}'], 0],
  ['21:30', ['Ducha o baño caliente', 'A warm shower or bath'], ['Diez minutos, una o dos horas antes de acostarte. Al salir, el cuerpo se enfría y te duermes antes. {bano}', 'Ten minutes, one or two hours before bed. Your body cools down afterwards and you fall asleep sooner. {bano}'], 0],
  ['22:00', ['Baja las luces y deja la pantalla', 'Dim the lights and put the screen away'], ['Leer en una pantalla luminosa retrasó el reloj interno, comparado con un libro de papel. {chang}', 'Reading on a bright screen delayed the internal clock, compared with a printed book. {chang}'], 0],
  ['23:00', ['A la cama, a tu hora', 'To bed, at your time'], ['La misma de ayer, con media hora de margen. También el sábado. {windred}', 'The same as yesterday, give or take half an hour. Saturdays too. {windred}'], 1]
];
export const TRABAJO = [
  [['Horarios con margen', 'Schedules with some give'], ['En una empresa de tecnología, dar a la gente más control sobre su horario y jefes que apoyan su vida familiar mejoró el sueño. {olson}', 'At a technology company, giving people more control over their hours, and managers who support family life, improved sleep. {olson}']],
  [['Noches sin mensajes', 'Nights without messages'], ['Quien logra desconectarse al terminar duerme mejor y se agota menos. {wendsche} Empieza por los jefes, que son quienes marcan la norma.', 'People who manage to switch off after work sleep better and are less exhausted. {wendsche} It starts with managers, who set the norm.']],
  [['Puestos con luz de día', 'Workstations with daylight'], ['Trabajar junto a una ventana se asocia con dormir más. Es un estudio pequeño. {boubekri}', 'Working near a window is associated with sleeping more. It is a small study. {boubekri}']],
  [['Turnos que se puedan prever', 'Shifts people can predict'], ['Publicados con antelación, con descanso suficiente entre uno y otro, y sin decisiones críticas al final de una jornada larga.', 'Published in advance, with enough rest between them, and no critical decisions at the end of a long day.']]
];
export const MEDIR = [
  [['Un diario', 'A diary'], ['Cómo lo vives tú', 'How you experience it'], ['Es lo que recomiendan las guías para empezar a evaluar el insomnio, junto con la entrevista médica. {riemann} {carney} Depende de tu memoria, así que se llena al despertar.', 'It is what guidelines recommend to begin assessing insomnia, together with a clinical interview. {riemann} {carney} It relies on your memory, so you fill it in when you wake up.']],
  [['Un reloj o un anillo', 'A watch or a ring'], ['Cuánto te mueves y a qué hora', 'How much you move, and when'], ['En seis relojes probados, todos reconocieron más del 90% del sueño, pero entre el 29% y el 52% de los ratos despierto. Las fases que muestran son aproximadas. {relojes}', 'Six watches were tested. All of them caught over 90% of sleep, but only 29% to 52% of the time spent awake. The stages they show are approximate. {relojes}']],
  [['Un estudio del sueño', 'A sleep study'], ['Cerebro, respiración y movimientos', 'Brain, breathing and movement'], ['La polisomnografía la pide un médico cuando sospecha apnea u otro trastorno, o cuando el insomnio no mejora con tratamiento. {riemann}', 'A doctor orders polysomnography when they suspect apnea or another disorder, or when insomnia does not improve with treatment. {riemann}']]
];
// Una noche en pasos de diez minutos: D despierto, R REM, L ligero, P profundo
export const FASES = {
  D: [['Despierto', 'Awake'], ['Despertarse unos minutos es normal. La mayoría de las veces ni lo recuerdas.', 'Waking for a few minutes is normal. Most of the time you don’t even remember it.']],
  R: [['REM', 'REM'], ['Es cuando más se sueña. Los tramos se alargan hacia la mañana y podrían ayudar a fijar los recuerdos. {rasch}', 'This is when you dream the most. The stretches get longer toward morning and may help stabilize memories. {rasch}']],
  L: [['Ligero', 'Light'], ['El cuerpo baja el ritmo. Ocupa cerca de la mitad de la noche y todavía es fácil despertarte.', 'Your body slows down. It takes up about half of the night, and you are still easy to wake.']],
  P: [['Profundo', 'Deep'], ['Se concentra en las primeras horas. El cerebro vuelve sobre lo que aprendiste y empieza a guardarlo. {rasch}', 'Concentrated in the first hours. The brain goes back over what you learned and begins to store it. {rasch}']]
};
export const NOCHES = [
  { n: ['Una noche tranquila', 'A quiet night'], d: 'DLLPPPPLRLLLPPPLLRRLLLLPPLLRRRLLLDLLRRRLLLLRRRRL', x: ['Cuatro o cinco ciclos de hora y media, más o menos. Primero domina el sueño profundo y al final, el REM.', 'Four or five cycles of about an hour and a half. Deep sleep dominates first, and REM at the end.'] },
  { n: ['Con café a las cinco', 'With coffee at five'], d: 'DDLLPPPLRLLLPPPLLRRLLDLPPLLRRRLLLDDLRRRLLLLRRRDD', x: ['Con cafeína se perdieron, de media, 45 minutos de sueño, 11 de ellos de sueño profundo. {cafe}', 'With caffeine, people lost 45 minutes of sleep on average, 11 of them deep sleep. {cafe}'] },
  { n: ['Con dos copas', 'With two drinks'], d: 'DLLPPPPLLLLLPPPLLLLLLLLPPLLLRRLLLDLLLRRLLLLLRRRL', x: ['El REM llega más tarde y dura menos. Con cinco copas te duermes antes, pero el REM empeora más. {alcohol}', 'REM arrives later and lasts less. With five drinks you fall asleep sooner, but REM gets worse still. {alcohol}'] },
  { n: ['Acostándote a la una', 'Going to bed at one'], d: '------------DLLPPPPLRLLLPPPLLRRLLLLPPLLRRRLLLDLL', x: ['El despertador no se mueve. Casi todo el sueño profundo sigue ahí; lo que se pierde es el final, donde hay más REM. {rasch}', 'The alarm does not move. Almost all the deep sleep is still there; what you lose is the end, where most REM is. {rasch}'] }
];
