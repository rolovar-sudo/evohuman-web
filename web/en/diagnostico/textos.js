// English texts for the two assessments. Same structure and order as ../../diagnostico/textos.js.
const D = {
  ui: {
    inicio: 'EvoHuman, go to the home page', atras: 'Back', de: 'of', nose: 'I don’t know or it doesn’t apply', otraVez: 'Answer again', otro: { persona: 'Do the one for my organization', organizacion: 'Do my own' },
    compartir: 'Copy link to share', copiado: 'Link copied', nocopia: 'Copy this address: ', guardar: 'Save as PDF',
    evidencia: 'What the evidence says', probar: 'Try this week', conversar: 'Raise at work', senal: 'Sign that it is failing', pregunta: 'Take this question to leadership', paso: 'A possible first change', dato: 'A number worth checking',
    sinDato: 'No data', nivel: 'Level', gente: 'What people experience', practica: 'What the organization does', tabla: 'See all my answers', continuar: 'Continue'
  },
  boletin: {
    titulo: 'Follow how the model is built', texto: 'A newsletter on organizational wellness. We only send your email address, never your answers.', correo: 'Your email', boton: 'Subscribe',
    acepta: 'By subscribing you agree to receive the EvoHuman newsletter. We will email you to confirm, and you can unsubscribe at any time.',
    revisa: 'Please check your email address.', enviando: 'Sending…', listo: 'Done. We sent you an email: open it and confirm your subscription.', error: 'We could not save your subscription. Please try again.', previa: 'Preview: subscribing will work once the page is live.'
  },
  escala: ['Almost never', 'Rarely', 'Sometimes', 'Often', 'Almost always'],
  portada: {
    titulo: 'Does your work drain you or renew you?',
    texto: 'Two short assessments based on the EvoHuman model. One looks at how you are. The other looks at how your organization is designed.',
    persona: ['How I am', '15 questions, about 3 minutes'], organizacion: ['How my organization is', '19 questions, about 4 minutes'],
    privado: 'Your answers are not sent to anyone. They stay in this browser and are erased when you close the tab.'
  },
  persona: {
    marco: 'In the last two weeks',
    grupos: { Cuerpo: 'Body', Mente: 'Mind', Vida: 'Life' },
    factores: [
      { fac: 'Alimentación', p: 'I ate at regular times and without rushing.', yo: 'Pick one meal a day and have it sitting down, with no screen and no hurry, five days in a row.', tr: 'Keeping mealtimes free of meetings for the whole team.' },
      { fac: 'Movimiento', p: 'I moved enough to feel good.', yo: 'Walk for ten minutes after a meal, five days this week.', tr: 'Making one of the regular weekly meetings a walking one, or a shorter one.' },
      { fac: 'Sueño', p: 'I slept as much as I needed and woke up with energy.', yo: 'Set a wake-up time and keep it for seven days, weekend included. Leave the phone outside the bedroom.', tr: 'The hour after which nobody writes or calls, and what counts as a real emergency.' },
      { fac: 'Prevención', p: 'I took care of what my health was asking for, without putting it off.', yo: 'Book today the appointment or check-up you have been postponing.', tr: 'Being able to have check-ups during working hours, with nobody else seeing the results.' },
      { fac: 'Concentración', p: 'I had long stretches to concentrate without interruptions.', yo: 'Set aside 60 minutes a day for your hardest task, with notifications off.', tr: 'A weekly block with no meetings or chat for the whole team.' },
      { fac: 'Juego', p: 'I did something just for fun or out of curiosity.', yo: 'Spend half an hour on something you enjoy, where doing it well does not matter.', tr: 'A real team problem people can experiment with, where failing has no cost.' },
      { fac: 'Descanso', p: 'I took real breaks during the day.', yo: 'Take two ten-minute breaks a day, away from your screen or workstation.', tr: 'Meetings of 25 or 50 minutes, so there is a break between them.' },
      { fac: 'Tiempo interior', p: 'I had a quiet moment to think about how I am.', yo: 'Before bed, write three lines: what I felt today, what worries me, what I am grateful for.', tr: 'Closing each project with a conversation about how people lived it.' },
      { fac: 'Estrés', p: 'I felt I could handle the tensions that came up.', yo: 'Write down what makes you most tense and split it in two: what you can decide and what you need to ask for. Ask for one of those things.', tr: 'What gets postponed or dropped if it doesn’t all fit. Bring the list already in order.' },
      { fac: 'Conexión', p: 'I had someone to talk to about what matters to me.', yo: 'Call someone you haven’t spoken to in a while. Voice, not text.', tr: 'Some team time with no agenda, to get to know each other.' },
      { fac: 'Propósito', p: 'I felt that what I do is useful to someone.', yo: 'Ask someone who receives your work what it does for them.', tr: 'Meeting a customer or end user of what your team makes.' },
      { fac: 'Finanzas', p: 'I could get on with things without money worrying me.', yo: 'Write on one page what comes in, what goes out and what you owe. Seeing it whole is the first step.', tr: 'Predictable schedules and pay, and whether there is financial guidance that doesn’t sell products.' }
    ],
    motor: [
      { n: 'Demands', p: 'What my work asked of me fit within my working hours.', baja: 'Your work asks for more than fits.', alta: 'What you are asked to do fits in your hours.', media: 'Sometimes you are asked for more than fits.' },
      { n: 'Resources', p: 'I had the clarity, support and tools to do it well.', baja: 'You are missing clarity, support or tools.', alta: 'You have what you need to do it well.', media: 'Sometimes you lack what you need to do it well.' },
      { n: 'Recovery', p: 'I started the week feeling that I had recovered.', baja: 'You don’t get to recover.', alta: 'You recover before starting again.', media: 'You only half recover.' }
    ],
    causa: { titulo: 'What weighs most on your {f}?', texto: 'It helps to know where to start.', opciones: ['How my work is organized', 'My habits', 'Another part of my life', 'I don’t know'] },
    enFrase: ['nutrition', 'movement', 'sleep', 'preventive health', 'focus', 'time to play', 'rest', 'time in', 'ability to handle stress', 'connection with others', 'sense of purpose', 'peace of mind about money'],
    lecturas: {
      gasta: ['Right now, your work is draining you.', 'It asks for more than it gives back and lets you recover. That can hold for a while, and then capacity drops even if you try harder.'],
      fragil: ['You are holding up, with little margin.', 'Part of the engine works and part falls short. A surprise or a heavy month could tip the balance.'],
      renueva: ['Right now, your work renews you.', 'What you are asked to do fits, you have what you need and you recover. It is worth knowing what makes that possible, so you can protect it.']
    },
    focos: 'Where to start', focosTexto: 'These are the lowest factors in your answers. One is enough to begin.',
    sinFocos: ['No factor is asking for urgent help', 'Your twelve factors are above the midpoint. Pick the one that matters most to you and protect it when a heavy season comes.'],
    porTrabajo: 'You said the weight comes from how your work is organized. Then willpower alone won’t fix it: start with the conversation.',
    figuras: 'Your twelve factors', figurasTexto: 'The taller the figure, the better that factor was covered in the last two weeks.',
    motorTitulo: 'Your engine',
    ayuda: 'If it has been like this for several weeks, talk to a health professional. And if you feel you can’t cope, or have thought about hurting yourself, get help today from someone you trust or from your country’s emergency services.',
    alcance: 'This is a two-week snapshot to help you talk and decide. It is not a medical or psychological diagnosis, and its questions have not yet been validated in studies.',
    comparte: 'Does your work drain you or renew you? This assessment takes 3 minutes and your answers are not sent to anyone.',
    cierre: ['One person can’t fix a bad design alone', 'That is why the EvoHuman model starts with how work is organized. See how your organization is doing.']
  },
  organizacion: {
    marco: 'Today, in my organization',
    rol: { titulo: 'Where are you looking from?', texto: 'Each role sees a different part.', opciones: ['I lead the organization or an area', 'I manage a team', 'I am part of a team', 'I know it from the outside'] },
    piezas: [
      { org: 'p0', g: 'Lead', n: 'Leadership', p: 'In teams, it is safe to admit a mistake.', x: 'Managers have time set aside for their people.',
        s: 'Bad news arrives late.', q: 'What does the system do so that a good manager is normal and not a matter of luck?', c: 'Take one administrative task off each manager and replace it with a weekly conversation with their people.', d: 'People per manager.' },
      { org: 'p12', g: 'Lead', n: 'Purpose, clarity and trust', p: 'People know the priorities and how they contribute to them.', x: 'Goals are discussed with teams before they are set.',
        s: 'Everything is a priority and rumors inform better than the company.', q: 'Can each person explain what matters this year and what their work is for?', c: 'Keep three priorities for the quarter and say out loud what is on hold.', d: 'Number of active priorities.' },
      { org: 'p3', g: 'Work', n: 'Work design', p: 'People can do their job well within their working hours.', x: 'When something new comes in, something else is dropped or postponed.',
        s: 'The plan is only met with overtime.', q: 'Can a healthy person do this job well, all year, without heroics?', c: 'For one month, cancel the meetings that don’t end in a decision.', d: 'Overtime and meeting hours per person.' },
      { org: 'p2', g: 'Work', n: 'Human connection', p: 'People have someone to lean on when they need it.', x: 'New people get a planned welcome and someone to guide them.',
        s: 'People ask for help when it is already late.', q: 'Does the way of working bring people closer or isolate them?', c: 'Give each new person a companion for their first three months, with time reserved for it.', d: 'Departures in the first year.' },
      { org: 'p4', g: 'Work', n: 'Environment and infrastructure', p: 'The space and the tools help people work.', x: 'There are places to concentrate and to rest, and people use them.',
        s: 'Those who need to concentrate take the work home.', q: 'Do the place and the tools help people think, move and rest?', c: 'Remove one app or notification channel that repeats what another already does.', d: 'Apps and notifications per role.' },
      { g: 'Work', n: 'Health and vitality', p: 'Work lets people take care of their health.', x: 'The working day leaves time to eat well, move and have check-ups.',
        s: 'There are wellness activities and nobody has time to use them.', q: 'Is taking care of yourself the easy option here, or does it depend on each person’s willpower?', c: 'Keep mealtimes free of meetings, on every shift.', d: 'Real use of breaks, meals and check-ups by shift, only in groups of five or more.',
        dice: [['song', 'A program that taught healthy habits changed some habits, but not clinical measures or performance after 18 months. That is why this pillar looks at working conditions.']] },
      { org: 'p5', g: 'Evolve', n: 'Human-centered change', p: 'People understand the changes and can give their view in time.', x: 'There is a single calendar of the changes each team is going through.',
        s: 'The project is delivered and months later nobody uses it.', q: 'How many changes is the same team living through at once, and who is counting?', c: 'Put every ongoing change on one page, by team, and pause one where too many overlap.', d: 'Simultaneous changes per team.' },
      { org: 'p6', g: 'Evolve', n: 'Human-AI integration', p: 'AI helps people more than it threatens them.', x: 'When a tool saves time, someone decides what that time is for.',
        s: 'There are more tools, more speed and the same tiredness.', q: 'When AI frees up an hour, who decides what happens to it?', c: 'Ask one team to choose the task it wants to let go of, and agree beforehand on what the freed time is for.', d: 'Hours freed and how they were used.' },
      { org: 'p11', g: 'Foundation', n: 'Humane policies', p: 'The rules make sense and apply to everyone.', x: 'Psychosocial risks, such as excessive workload or harassment, are assessed and have an action plan.',
        s: 'There are rules nobody can explain and others that only apply to some.', q: 'Does this rule make sense for a human being?', c: 'Pick the rule that causes the most complaints and redesign it with HR, legal and the people who live with it.', d: 'Psychosocial risk findings closed.' }
    ],
    puerta: 'If someone reports harassment, violence or a serious risk, the organization acts.',
    niveles: [
      ['Reactive', 'It spends without looking. Action comes with a crisis.'],
      ['Programs', 'There may be benefits, but the work stays the same.'],
      ['Integrated', 'Work is already being redesigned in some areas.'],
      ['Systemic', 'People’s capacity and results are looked after together.'],
      ['Propagating', 'It renews what it spends, and its teams teach others.']
    ],
    lectura: 'From where you sit, it looks like level {n} of 5:', falta: ['There isn’t enough yet to read a level', 'You chose “I don’t know or it doesn’t apply” on several questions. Answer together with someone who sees another part of the organization.'],
    puertaTitulo: 'First, the foundation', puertaTexto: 'You answered that the organization rarely acts on harassment, violence or a serious risk. No pillar makes up for harm that is allowed, so the reading stays at level 1 until that is resolved.',
    figuras: 'The eight pillars and the foundation', figurasTexto: 'Each figure goes from level 1 to 5. A pillar can’t sit more than one level above its lowest answer: a good perception doesn’t cover up a bad practice.',
    focos: 'Where to start', focosTexto: 'These are the lowest pieces. The model asks you to work on two at most.',
    sinFocos: ['No piece is below the midpoint', 'Check this reading with people at other levels before taking it as settled.'],
    encajeTitulo: 'Combinations to review',
    encajes: {
      seguridad: ['Safety to speak up, without clear priorities', 'The team may be comfortable and stop pushing itself.'],
      proposito: ['Strong purpose, with a workload that doesn’t fit', 'Committed people are often the first to burn out.'],
      lider: ['Good managers, without time for their people', 'They know what to do and can’t do it.'],
      ia: ['AI moving ahead, without redesigning the work', 'The freed time fills up with more tasks.']
    },
    nosabe: { titulo: 'What you didn’t know also says something', uno: 'You left 1 question as “I don’t know or it doesn’t apply”. If it is something the organization already does, it isn’t reaching people.', varios: 'You left {n} questions as “I don’t know or it doesn’t apply”. If these are things the organization already does, they aren’t reaching people.' },
    contraste: ['Compare it with other views', ['Leaders often hear late about what isn’t working. Ask three people at other levels to answer the same questions, and compare.', 'You live with what leadership decides and what your team feels. Ask someone on each side to answer, and compare.', 'Ask someone from another area and someone who manages a team to answer the same questions, and compare.', 'From the outside you see one part. Ask two people inside to answer the same questions, and compare.']],
    alcance: 'This is an initial reading from one person. The full EvoHuman Index adds organizational data and many voices, and it is still being built. These questions have not been validated in studies.',
    comparte: 'Does our organization drain or renew its people? Answer this 4-minute assessment and let’s compare.',
    cierre: ['We are looking for organizations to put it to the test', 'We are building the model in public, with allies from companies, health care and universities. Write to us at hola@evohumanscience.com.']
  }
};
