// The model in depth, in English. Same structure as ../modelo.js: change both together.
// {key} becomes the numbered citation from REF. Anything that is an EvoHuman hypothesis is called a hypothesis.
Object.assign(TXT, {
  grupoPilar: ['Lead', 'Work', 'Evolve'], pregunta: 'The design question', disena: 'What gets designed', falla: 'Sign that it is failing',
  motor: 'How it moves the engine', variables: ['What work asks for', 'What it gives', 'What it lets people recover'], modelo: 'The model', cimiento: 'It is the foundation of the model',
  desgaste: 'Wear cycle', renovacion: 'Renewal cycle', completo: 'Back to the complete model'
});

[
  { g: 0, pregunta: 'What does the system do so that a good manager is the norm and not a stroke of luck?',
    disena: 'Who gets promoted, how many people they manage, how they are evaluated, how much time they have for their people and how they take care of themselves.',
    falla: 'Bad news arrives late.', motor: ['Filters what reaches the team.', 'Safety to speak up.', 'Real permission to switch off.'],
    dice: [['pletzer', 'Constructive leadership is associated with more engagement and less burnout.'], ['aust', 'Training leaders on its own gives contradictory results. That is why all our work with leaders ends in a change to their team’s work.']] },
  { g: 0, pregunta: 'Can each person explain what matters this year and what their own work is for?',
    disena: 'Few priorities, goals discussed in both directions, clear criteria for recognition and promotion, and the way the company communicates.',
    falla: 'Everything is a priority and rumors inform people better than the company does.', motor: ['Removes ambiguity.', 'Meaning and direction.', 'Less worry after hours.'],
    dice: [['biggs', 'Seeing one’s work connected to the priorities helped keep engagement up. It is a single study, in a state police service.'], ['colquitt', 'Perceived fairness is associated with better performance and more help among coworkers.']] },
  { g: 1, pregunta: 'Can a healthy person do this job well, all year long, without heroics?',
    disena: 'Workload, schedules, shifts, room to decide, meetings, interruptions and feedback.',
    falla: 'The plan is only met with overtime.', motor: ['Adjusts load and pace.', 'Autonomy and feedback.', 'Breaks and time to think.'],
    dice: [['aust', 'Changes to working hours and schedules are the intervention with the strongest evidence.'], ['humphrey', 'The characteristics of a job are associated with the attitudes and performance of the person doing it.'], ['smart', 'Good work has five qualities: it stimulates, allows mastery, gives autonomy, connects people and is tolerable.']] },
  { g: 1, pregunta: 'Does the way we work bring people closer or isolate them?',
    disena: 'How newcomers are integrated, meetings between areas that depend on each other, in-person time with a reason, and attention to people who work alone or at night.',
    falla: 'People ask for help when it is already late.', motor: ['Shares the weight.', 'Support and belonging.', 'Coworkers who cover for each other.'],
    dice: [['ozcelik', 'Loneliness at work is associated with lower performance. The study covers two organizations.'], ['chiaburu', 'Coworker support is associated with better attitudes and less withdrawal, even after accounting for the manager.']] },
  { g: 1, pregunta: 'Do the place and the tools help people think, move and rest?',
    disena: 'Light, air, noise, ergonomics, rest areas on the plant floor too, and how many apps and alerts each job receives.',
    falla: 'Anyone who needs to concentrate takes the work home.', motor: ['Lowers noise and interruptions.', 'Light, air and tools that work.', 'Places to rest.'],
    dice: [['boubekri', 'Having windows is associated with more sleep and vitality. It is a pilot study.'], ['bernstein', 'Moving to an open office cut face-to-face conversation by about 70%, at two sites.']] },
  { g: 1, pregunta: 'Is taking care of yourself the easy choice here, or does it depend on each person’s willpower?',
    disena: 'The food available at work, space and time to move, schedules that respect sleep, preventive checkups and mental health support.',
    falla: 'There are wellness activities and nobody has time to use them.', motor: ['Removes schedules that clash with eating and sleeping.', 'Good food, movement and prevention within reach.', 'Protects sleep and breaks.'],
    dice: [['song', 'A habits program changed some behaviors, but not clinical measures or job performance after 18 months. That is why this pillar starts with conditions.'], ['penalvo', 'Across 121 studies, workplace wellness programs slightly improved diet, weight and blood pressure. Results vary a lot between programs.'], ['olson', 'With more control over their schedule and managers trained to support them, people slept 8 more minutes a day. The effect is small, and the pillar as a whole still has to be tested.']] },
  { g: 2, pregunta: 'How many changes is the same team living through at once, and who is keeping count?',
    disena: 'A single calendar of changes, participation from the start, support from managers and learning within working hours.',
    falla: 'The project is delivered and months later nobody uses it.', motor: ['Paces the changes.', 'Participation and learning.', 'One change settles before the next.'],
    dice: [['flovik', 'Repeated changes were associated with worse working conditions: higher demands, less control and less clarity.'], ['coch', 'The groups that helped design the change exceeded their previous output.']] },
  { g: 2, pregunta: 'When AI frees up an hour, who decides what happens with it?',
    disena: 'Which tasks are handed over, how roles change before automating, the rules of use and where the time freed goes.',
    falla: 'There are more tools, more speed and the same tiredness.', motor: ['Takes away repetitive tasks.', 'New capabilities.', 'Protects the time freed.'],
    dice: [['brynjolfsson', 'An AI assistant made it possible to resolve 15% more cases per hour.'], ['ranganathan', 'At one technology company, AI intensified work instead of reducing it. It is a single company.']] }
].forEach((t, k) => Object.assign(PILARES[k], t));

const MODELO = [
  { id: 'todo', ve: 'modelo', luz: 'ola', n: 'The complete model', l: '',
    h: `<p class="gana">An organization is a living system: it spends human energy to produce results, and it has to renew that energy to keep producing them.</p>
      <p>Organizational wellness means designing the organization so that renewal happens in everyday work. Read it from top to bottom, from the result to the person who makes it possible.</p>[piezas]` },
  { id: 'resultados', ve: 'modelo', luz: 'techo', n: 'The results', l: 'Delivering the strategy and being able to change it in time.',
    h: `<p>The model is after two results. An organization that achieves both, time and again, is what we call an infinite organization.</p>
      <dl><div><dt>Sustainable results</dt><dd>Delivering the strategy period after period, without every close becoming a battle again.</dd></div>
      <div><dt>Agility for change</dt><dd>Adapting in time, without people going into defense mode.</dd></div></dl>
      <h4>How solid this is</h4><p>There is evidence that people who are well perform better.{harter}{bellet} Hardly any studies follow the whole chain over several years. That this performance lasts and makes change easier is our hypothesis, and we are going to test it.</p>` },
  { id: 'equipos', ve: 'equipos', luz: '', n: 'High Performance Teams', l: 'They perform high and keep their capacity.',
    h: `<p class="gana">A High Performance Team meets demanding goals repeatedly, learns while it works and ends each cycle with the same or more capacity than it started with.</p>
      <p>That last part sets it apart from a team that simply had one good quarter.</p>
      <h4>The five conditions</h4>
      <dl><div><dt>1. A shared, specific and demanding goal</dt><dd>Clear group goals raise performance; individual goals centered on oneself can lower it.{kleingeld}</dd></div>
      <div><dt>2. Psychological safety with accountability</dt><dd>Speaking up without fear supports learning.{edmondson}{frazier} In routine tasks, a very high level can lower performance if nobody answers for the result.{eldor}</dd></div>
      <div><dt>3. Support among coworkers</dt><dd>It is associated with better attitudes and less withdrawal, even after accounting for the manager.{chiaburu}</dd></div>
      <div><dt>4. Autonomy to solve problems</dt><dd>The team decides on what it knows and has someone to turn to.</dd></div>
      <div><dt>5. A rhythm that includes recovery</dt><dd>After a high effort there is a planned slowdown.</dd></div></dl>
      <h4>What else the evidence says</h4>
      <dl class="estudios"><div><dt>Where people are better, business is better.</dt><dd>Across 7,939 business units, higher satisfaction and engagement went hand in hand with more productivity, more profit, less turnover and fewer accidents.{harter}</dd></div>
      <div><dt>Bringing the brightest together is not enough.</dt><dd>A group’s intelligence depended little on that of its members. Social sensitivity and an even share of speaking turns counted more.{woolley}</dd></div></dl>
      <p>Most of these studies show association, and not always cause.</p>` },
  { id: 'motor', ve: 'modelo', luz: 'motor', n: 'The engine', l: 'What work asks for, what it gives and what it lets people recover.',
    h: `<p class="gana">Every job asks, gives and lets people recover. If it asks for more than it gives and lets them recover, capacity wears out.</p>
      <dl><div><dt>What it asks for</dt><dd>Workload, interruptions, conflict, ambiguity, change after change.</dd></div>
      <div><dt>What it gives</dt><dd>Autonomy, clarity, support, feedback, tools.</dd></div>
      <div><dt>What it lets people recover</dt><dd>Breaks, sleep, switching off, real vacations.</dd></div></dl>
      <h4>The same pressure can wear capacity out or renew it</h4><p>Choose a cycle and watch what happens to the organization.</p>[ciclos]
      <h4>Where it comes from</h4>
      <p>The first two variables come from job demands-resources theory.{jdr} We separate recovery because it is the first to be sacrificed, and switching off is hardest right after the toughest days.{siempre}{wendsche}</p>
      <p>Repenning and Sterman called it the capability trap: a process answers pressure by working harder and cutting improvement, so the number goes up today and falls later.{repenning} Our proposal extends that trap to people. Rest that is cut wears people out, and the two kinds of wear feed each other. It is a hypothesis and it can be tested.</p>
      <p>It helps to know this before starting: on the way out of the wear cycle, results usually dip a little before they improve.</p>` },
  { id: 'pilares', ve: 'modelo', luz: 'columnas', n: 'The eight pillars', l: 'Lead, work and evolve.',
    h: `<p>The balance of the engine is designed from three places: how the organization leads, how it works and how it evolves. That is where the eight pillars live.</p>[pilares]
      <h4>Rules of fit</h4><p>A strong pillar next to a weak one can do harm. These are the combinations we always check. They are our own proposals.</p>
      <dl><div><dt>Safety to speak up without clear goals</dt><dd>The team is comfortable and stops pushing itself.</dd></div>
      <div><dt>Autonomy without clear priorities</dt><dd>Everyone pushes in a different direction.</dd></div>
      <div><dt>Purpose without a sustainable workload</dt><dd>The most committed people are the first to burn out.</dd></div>
      <div><dt>Leadership training without time to lead</dt><dd>The manager knows what to do and can’t do it.</dd></div>
      <div><dt>Health programs without time to use them</dt><dd>The offer exists, the workload stays the same and taking care of yourself is left to each person again.</dd></div>
      <div><dt>AI without work redesign</dt><dd>The time freed fills up with more tasks.</dd></div>
      <div><dt>Demanding goals without recovery</dt><dd>There is a great quarter and then a fall.</dd></div></dl>` },
  { id: 'cimiento', ve: 'modelo', luz: 'cimiento', n: 'The foundation', l: 'Humane policies that are upheld.',
    h: `<p class="gana">No pillar makes up for harm that the organization allows.</p>
      <p>That is why the foundation is an entry condition. Violence, harassment, dangerous hours and serious risks are dealt with first. Growth comes after.</p>
      <dl><div><dt>Prevent</dt><dd>Identify and control psychosocial risks, with ISO 45003 as the international guide.{iso}</dd></div>
      <div><dt>Comply</dt><dd>Follow each country’s regulation and use what it already requires you to measure. Examples are NOM-035 in Mexico, Resolution 2764 in Colombia and the CEAL-SM questionnaire in Chile.</dd></div>
      <div><dt>Humanize</dt><dd>Review every policy with one question: does this rule make sense for a human being? Those that don’t are redesigned within the law.</dd></div></dl>
      [politicas]` },
  { id: 'persona', ve: 'persona', luz: '', n: 'The person', l: 'Twelve factors of body, mind and life.',
    h: `<p class="gana">The biology of the person is the ground: it says what the people who work need.</p>
      <p>Every pillar is reviewed for how it affects these twelve factors. The person is the criterion for judging the design, and never the one responsible for making up for a bad design.</p>[factores]
      <h4>Why design with these limits</h4><p>Uncontrolled stress weakens the functions we use to decide and plan.{arnsten} When it builds up, it wears down the body and the brain.{mcewen}</p>` },
  { id: 'principios', ve: 'modelo', luz: 'ola', n: 'Six principles', l: 'For deciding when the model has no written answer.',
    h: `<dl><div><dt>1. Biology is a design requirement</dt><dd>Sleep, attention, stress and belonging have limits. We design with them, just as a machine is designed with the limits of its material.</dd></div>
      <div><dt>2. Change the work first, then ask something of the person</dt><dd>NIOSH, the occupational health institute of the United States, puts eliminating the harmful condition first and encouraging new habits last.{niosh}</dd></div>
      <div><dt>3. Parts are worth how well they fit</dt><dd>Russell Ackoff explained it with a car built from the best part of every brand: it wouldn’t run. No pillar is touched without looking at its neighbors.</dd></div>
      <div><dt>4. Every new demand brings its recovery</dt><dd>When a goal, a change or a tool comes in, you decide right then what goes out or when people rest.</dd></div>
      <div><dt>5. Those who live the work help design it</dt><dd>In a classic experiment, the groups that took part in designing the change exceeded their previous output.{coch}</dd></div>
      <div><dt>6. Measure before you claim</dt><dd>Every intervention starts from a baseline and says in advance which data would show that it didn’t work.</dd></div></dl>` },
  { id: 'aplicar', ve: 'modelo', luz: 'ola', n: 'How it is applied', l: 'Measure, design and spread.',
    h: `<p>It is a cycle of continuous improvement, with the same discipline used for a process.</p>
      <h4>Measure</h4><dl><div><dt>1. Listen</dt><dd>Interviews, observation of real work and data the company already has.</dd></div><div><dt>2. Prioritize</dt><dd>Two pillars at most, based on their weight in the strategy, the size of the gap and the harm they prevent.</dd></div></dl>
      <h4>Design</h4><dl><div><dt>3. Create with people</dt><dd>Those who do the work propose the change, and also what will stop being done.</dd></div><div><dt>4. Test</dt><dd>In one area, with a review date and, when possible, a similar area to compare with.</dd></div></dl>
      <h4>Spread</h4><dl><div><dt>5. Sustain</dt><dd>What worked goes into policies, dashboards and routines. Without ongoing support, improvements tend to be lost.{giovanis}</dd></div><div><dt>6. Extend</dt><dd>The teams that lived it teach it to others, and measurement starts again.</dd></div></dl>
      <h4>How strong an action is</h4><p>Before approving it, look at which step it is on. A plan that only educates and encourages is a benefits program. The scale comes from NIOSH{niosh}; the example, too many meetings, is ours.</p>
      <ol class="escala"><li><b>Eliminate</b> Cancel meetings with no decision to make.</li><li><b>Substitute</b> Move status reports to a dashboard.</li><li><b>Redesign</b> Protected mornings to focus.</li><li><b>Educate</b> A workshop on effective meetings.</li><li><b>Encourage</b> A reminder to take breaks.</li></ol>` },
  { id: 'medir', ve: 'modelo', luz: 'niveles', n: 'How it is measured', l: 'An index in the making, with five levels.',
    h: `<p>The EvoHuman Index will give each pillar and the foundation a level from 1 to 5, using three sources: what people perceive, what the company does and what the data shows. It is still being built.</p>
      <h4>The five levels</h4>
      <dl><div><dt>1. Reactive</dt><dd>Spends without looking. Acts when there is a crisis.</dd></div><div><dt>2. Programs</dt><dd>Offers benefits, but the work stays the same.</dd></div><div><dt>3. Integrated</dt><dd>Redesigns work in some areas and measures every year.</dd></div><div><dt>4. Systemic</dt><dd>Reviews capacity and results on the same dashboard.</dd></div><div><dt>5. Spreading</dt><dd>Renews what it spends, and its teams teach others.</dd></div></dl>
      <h4>How to read it</h4><ul><li>The profile matters more than the average. A 5 in purpose and a 1 in workload are a warning.</li><li>The weakest source sets the limit: a good survey doesn’t cover up a bad practice.</li><li>With serious harm left unattended, the organization stays at level 1 until it is resolved.</li></ul>
      <h4>Body data belongs to each person</h4><p>Measuring sleep or heart rate is voluntary. The company only sees data from groups of five or more, never uses it to evaluate or monitor people, and it doesn’t count toward the index.</p>` },
  { id: 'origen', ve: 'modelo', luz: 'cimiento', n: 'Where it comes from and what is left to prove', l: 'Other people’s ideas, our own and what we still have to show.',
    h: `<p>EvoHuman joins existing models through a common engine. This is what we take from each one.</p>
      <dl><div><dt>Job demands-resources{jdr}</dt><dd>Two of the three variables of the engine.</dd></div><div><dt>HERO, healthy and resilient organizations{hero}</dt><dd>The idea that healthy organizations and healthy people strengthen each other.</dd></div><div><dt>The Shingo Model{shingo}</dt><dd>Purpose and systems drive behavior.</dd></div><div><dt>Total Worker Health{niosh}</dt><dd>Acting on working conditions first.</dd></div><div><dt>ISO 45003{iso}</dt><dd>The foundation: managing psychosocial risk like any other risk.</dd></div></dl>
      <p>The term organizational wellness is already used in research. Bennett, Banks and Chan, for example, propose a framework that brings together the health of people and of the organization.{bennett}</p>
      <h4>What we add</h4><ul><li>Double wear, of the process and of the people.</li><li>High performance that counts the capacity a team ends with.</li><li>The rules of fit between pillars.</li><li>AI inside the model, with a decision about the time freed.</li></ul>
      <h4>What is left to prove</h4><p>The complete model has not yet been tested in any organization. These are our hypotheses:</p>
      <ol><li>The balance of the engine predicts wear better than workload alone.</li><li>Cutting rest and improvement comes before worse results later.</li><li>Changing the work improves things more than training alone.</li><li>An even profile performs better than an unbalanced one with the same average.</li><li>Deciding where the freed time goes improves AI adoption.</li><li>Teams that keep their capacity sustain their goals better.</li></ol>
      <p>If the data says otherwise, we change the model. Eight pillars could end up being five.</p><p><button type="button" class="accion" data-panel="p-alianza">Help us test it</button></p>` }
];

const CICLOS = [
  ['The result falls short and pressure rises.', 'Rest, improvement and conversation get cut.', 'The capacity of the people and of the system drops.', 'The next result costs more than the last one.'],
  ['Time is protected to redesign and recover.', 'People think, learn and solve problems better.', 'The capacity of the people and of the system grows.', 'The result frees up time that is invested again.']
];
