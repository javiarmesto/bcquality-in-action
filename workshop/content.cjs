// The same lessons drive GitHub Markdown, the offline reader and the CLI.
const revision = 'f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7';
const pilot = '63d8cb1e909872e161bea39de2bd92a54fb92bd0';
const root = 'https://github.com/microsoft/BCQuality/blob/' + revision + '/';
const labs = [];
function add(id, slug, skill, area, article, refs, es, en) {
  labs.push({
    id,
    slug,
    skill,
    area,
    article: root + 'microsoft/knowledge/' + article + '.md',
    contract:
      'https://github.com/microsoft/BCQuality/blob/' +
      (id === '04' ? pilot : revision) +
      '/skills/' +
      skill +
      '/SKILL.md',
    refs,
    es,
    en,
  });
}
add(
  '01',
  '01-knowledge',
  'al-knowledge',
  'Privacy',
  'privacy/flowfield-flowfilter-classification-systemmetadata',
  [
    ['DataModel/BRIIncidentCue.Table.al', 13, 19],
    ['Pages/BRIIncidentActivities.Page.al', 70, 84],
    ['DataModel/BRIIncidentCue.Table.al', 34, 38],
    ['DataModel/BRIIncidentStatus.Enum.al', 6, 12],
    ['DataModel/BRIIncident.Table.al', 'field(14; "Assigned To"', 6],
    ['DataModel/BRISupportTechnician.Table.al', 'field(1; Code;', 27],
    ['Pages/BRIIncidentList.Page.al', 'view(MyOpen)', 6],
    ['Logic/BRIIncidentManagement.Codeunit.al', 33, 50],
  ],
  {
    title: '¿Qué cuenta «Mis incidencias abiertas»?',
    name: 'Consultar una regla',
    minutes: 15,
    intro:
      'Una regla puede explicar un campo sin decirte qué valor recibe en una sesión. ¿Dónde termina la documentación y empieza la investigación del código?',
    theory:
      'al-knowledge busca una respuesta en los artículos de BCQuality. Pide la referencia y lee su alcance. Si el agente no encuentra una fuente que responda, conserva esa incertidumbre. Una cita sobre clasificación de datos no prueba el valor de un filtro.',
    flow: ['Pregunta sobre AL', 'Artículo aplicable', 'Cita y límite de la respuesta'],
    demo: 'David resuelve una incidencia y el contador no baja. Un FlowField calcula el valor mediante CalcFormula. Un FlowFilter permite pasarle un criterio temporal. Sigue las dos condiciones por separado. Primero lee los estados que excluye la fórmula. Después busca quién asigna el filtro antes de CalcFields.',
    observe:
      'El primer intento no obtuvo una cita sobre el filtro efectivo. Al preguntar por DataClassification apareció un artículo de Privacy. La lectura del código aporta el resto. No se reprodujo el caso en la sesión de David.',
    prompt:
      'Lee el ticket y sigue My Open Incidents desde la fórmula hasta OnOpenPage. ¿Qué estados admite? ¿Quién asigna User ID Filter? Busca una fuente sobre la clasificación de FlowField y FlowFilter y delimita qué explica. Distingue la regla de lo deducido del código. Propón una comprobación con dos usuarios.',
    quiz: [
      '¿Qué permite justificar la guía de Privacy?',
      'Que David ve solo sus incidencias.',
      'Que un FlowFilter se clasifica como SystemMetadata.',
      1,
      'La identidad efectiva se investiga en AL y en la sesión. La clasificación sí está documentada.',
    ],
    task: 'Ahora revisa otro indicador. Soporte quiere que «Unassigned Incidents» incluya todas las incidencias sin técnico que todavía requieren atención, incluidas las pendientes internas.',
    extra: ['DataModel/BRIIncidentCue.Table.al', 20, 26],
    steps: [
      'Construye cuatro casos con estado y técnico. Incluye New sin asignar, Pending Internal sin asignar, New asignada y Closed sin asignar.',
      'Para cada caso indica si lo espera Soporte y si lo cuenta hoy la fórmula. Señala la línea que explica la diferencia.',
      'Diseña la comprobación al abrir el indicador. Compara los identificadores de la lista con los del contador y explica qué no has verificado.',
    ],
    output:
      'Una tabla de cuatro filas y una prueba de navegación. Etiqueta cada conclusión como artículo, lectura de AL o prueba pendiente.',
    check: [
      'Distingo el estado del técnico.',
      'Puedo citar la condición que excluye un registro válido.',
      'No atribuyo un resultado de sesión a una lectura estática.',
    ],
    answer: [
      'New sin técnico entra con ambos criterios. Pending Internal sin técnico debería entrar, pero Status = const(New) lo excluye. New con técnico y Closed sin técnico quedan fuera en ambos casos. En estos cuatro datos sintéticos, la predicción es 1 frente a 2.',
      'El artículo de Privacy aclara la clasificación y la vida temporal del filtro. El desacuerdo de estados se deduce de la tabla 50904. Para validar la navegación abriría el indicador en una empresa de pruebas y compararía los números de incidencia, sin asumir qué vista se activa.',
    ],
    bridge:
      'Hemos localizado una diferencia entre el requisito y la fórmula. ¿Cómo la detectaríamos si el cambio aún estuviera escrito en un plan?',
  },
  {
    title: 'What does “My Open Incidents” count?',
    name: 'Look up a rule',
    minutes: 15,
    intro:
      'An article can explain a field without telling you its value in a running session. Where does the documentation end and the investigation begin?',
    theory:
      'al-knowledge searches BCQuality articles for an answer. Open the reference and check its scope. If the agent cannot find an applicable source, keep the question open. A rule about data classification cannot establish the value of a filter.',
    flow: ['AL question', 'Relevant article', 'Citation and limits'],
    demo: 'David resolves an incident but the count stays the same. A FlowField calculates a value using CalcFormula. A FlowFilter can supply a temporary condition. First identify the states the formula excludes. Then look for the assignment of the technician filter before CalcFields.',
    observe:
      'The first lookup found no citation for the effective filter. Asking about DataClassification surfaced a Privacy article. The rest came from reading the code. Nobody reproduced the issue in David’s session.',
    prompt:
      'Read the ticket and trace My Open Incidents from the formula to OnOpenPage. Which states qualify? Who sets User ID Filter? Look up the classification of FlowField and FlowFilter. Explain what the article establishes and what you inferred from AL. Propose a check with two users.',
    quiz: [
      'What can you substantiate with the Privacy article?',
      'David sees only his own incidents.',
      'A FlowFilter is classified as SystemMetadata.',
      1,
      'The article covers classification. Investigate identity in AL and verify it in the session.',
    ],
    task: 'Review a different cue. Support wants “Unassigned Incidents” to include every unassigned incident that still needs attention, including those waiting on an internal team.',
    extra: ['DataModel/BRIIncidentCue.Table.al', 20, 26],
    steps: [
      'Construct four cases. Use unassigned New, unassigned Pending Internal, assigned New and unassigned Closed.',
      'For each row, predict whether Support expects it and whether the formula includes it. Point to the line that explains any difference.',
      'Design a drill-down check. Compare the incident IDs behind the count with those in the list. State what remains unverified.',
    ],
    output:
      'A four-row comparison and a navigation test. Label conclusions as article, AL reading or pending verification.',
    check: [
      'I considered status and assignment separately.',
      'I can point to the condition that excludes a valid row.',
      'I did not report a runtime result based only on static analysis.',
    ],
    answer: [
      'Unassigned New qualifies under both definitions. Unassigned Pending Internal should count but Status = const(New) excludes it. Assigned New and unassigned Closed fail both definitions. For these four synthetic records, the prediction is 1 versus 2.',
      'The Privacy article covers classification and temporary filters. The status discrepancy comes from table 50904. To verify navigation, open the cue in a test company and compare incident IDs without assuming which view opens.',
    ],
    bridge:
      'We found a mismatch between a requirement and a formula. How would we catch one when the change exists only as a plan?',
  },
);
add(
  '02',
  '02-planning',
  'al-plan-guidance',
  'Testing',
  'testing/ui-handlers-in-tests',
  [
    ['Pages/BRIIncidentCard.Page.al', 139, 143],
    ['Pages/BRIIncidentCard.Page.al', 207, 226],
    ['Logic/BRIIncidentManagement.Codeunit.al', 52, 55],
    ['DataModel/BRIIncidentComment.Table.al', 'key(PK;', 1],
  ],
  {
    title: '¿Aprobarías este plan?',
    name: 'Revisar un plan',
    minutes: 20,
    intro:
      'El desarrollador ha incluido una prueba funcional. Léela antes de abrir el requisito. ¿Qué implementación incorrecta podría superarla?',
    theory:
      'al-plan-guidance, en vista previa en el taller, parte de un plan de desarrollo existente. Busca prácticas aplicables y propone restricciones, riesgos y pruebas. Una restricción describe lo que debe cumplirse. La prueba indica cómo detectarías que se incumple. El borrador se conserva intacto.',
    flow: ['Plan existente', 'Requisito y guías', 'Restricción y prueba'],
    demo: 'En la ficha, Add Comment muestra un mensaje. El borrador propone un diálogo. Lee el paso 4, decide si lo aprobarías y después consulta el ticket. Imagina que el usuario escribe una nota y pulsa Cancelar.',
    observe:
      'El agente encontró SubPageLink en la ficha. El vínculo ya existe. El informe fue parcial y el agente declaró que solo leyó las primeras 140 líneas de las instrucciones del arquitecto. La prueba de cancelación quedó propuesta.',
    prompt:
      'Usa plan.md íntegro como development-plan. Compara el paso 4 con el ticket y la ficha 50913. Describe una implementación incorrecta que pasaría esa prueba. Propón una restricción y una prueba observable. Verifica qué vínculo existe ya. Separa las reglas aplicables de las analogías y deja el plan intacto.',
    quiz: [
      '¿Qué podría pasar con la prueba actual?',
      'Podría pasar aunque Cancelar guardase otra nota.',
      'Demuestra que ningún comentario anterior ha cambiado.',
      0,
      'Solo se comprueba que la nota confirmada sigue visible al reabrir.',
    ],
    task: 'El mismo cliente abre dos incidencias. Al añadir una nota a la primera, el historial de la segunda debe permanecer intacto. Un compañero propone verificar solo el número total de comentarios.',
    steps: [
      'Usa dos incidencias I1 e I2 con una nota cada una. Anota sus claves, texto, tipo, autor y fecha.',
      'Diseña un contraejemplo que conserve el número total esperado y deje una nota en la incidencia equivocada.',
      'Redacta el paso 5 del plan para detectar ese fallo al confirmar y al cancelar. Indica qué comprobarías tras reabrir ambas fichas.',
    ],
    output: 'Una restricción y dos pruebas en formato Dado / Cuando / Entonces. No implementes el diálogo.',
    check: [
      'Compruebo las dos incidencias por separado.',
      'Comparo contenido e identidad además del total.',
      'Distingo el enlace de lectura de la ruta de escritura.',
    ],
    answer: [
      'Si el programa escribe en I2 la nota destinada a I1, habrá tres notas en total. El recuento global dará el resultado esperado. SubPageLink filtra el panel, pero no garantiza qué número recibe AddComment.',
      'Confirmar en I1 debe añadir allí una sola nota con nueva clave, tipo User, texto, autor y fecha correctos. Las dos notas iniciales deben conservarse. Al cancelar desde la misma situación inicial, las dos colecciones deben ser idénticas a las originales. Captura los valores antes y después, vuelve a abrir ambas fichas y compara cada campo. Son pruebas propuestas.',
    ],
    bridge:
      'Un plan permite anticipar fallos. Si ya hay código, el autor de la PR necesita saber qué línea cambiar y por qué.',
  },
  {
    title: 'Would you approve this plan?',
    name: 'Challenge a plan',
    minutes: 20,
    intro:
      'The developer included a functional test. Read it before opening the requirement. What faulty implementation could pass it?',
    theory:
      'al-plan-guidance (preview in this workshop) starts with an existing development plan. It looks up applicable practices and proposes constraints, risks and tests. A constraint states what must hold. A test describes how to detect a violation. Preserve the original draft.',
    flow: ['Existing plan', 'Requirement and guidance', 'Constraint and test'],
    demo: 'Add Comment currently displays a message. The draft proposes a dialog. Read step 4, decide whether to approve it, then open the ticket. Imagine a user typing a note and choosing Cancel.',
    observe:
      'The agent found SubPageLink on the card. The link already exists. The report was partial. The agent disclosed reading only the first 140 lines of the architect instructions. The cancellation test was proposed only.',
    prompt:
      'Use the complete plan.md as development-plan. Compare step 4 with the ticket and page 50913. Describe a faulty implementation that would pass this test. Propose a constraint and an observable test. Check which link already exists. Distinguish applicable rules from analogies and leave the plan intact.',
    quiz: [
      'What can happen with the current test?',
      'It could pass even if Cancel saved another note.',
      'It proves all earlier comments are unchanged.',
      0,
      'The only check is that the confirmed note remains visible after reopening.',
    ],
    task: 'The same customer opens two incidents. Adding a note to the first must leave the second history untouched. A colleague suggests checking only the total number of comments.',
    steps: [
      'Start with incidents I1 and I2, each with a note. Record the keys, text, type, author and timestamp.',
      'Construct a counterexample with the expected total count and a note on the wrong incident.',
      'Write step 5 of the plan to catch the problem on both OK and Cancel. Specify what to compare after reopening both cards.',
    ],
    output: 'One constraint and two Given / When / Then tests. Leave the dialog unimplemented.',
    check: [
      'I check each incident separately.',
      'I compare identity and contents as well as counts.',
      'I distinguish display filtering from the write path.',
    ],
    answer: [
      'Writing I1’s new note to I2 leaves three comments overall. The total passes. SubPageLink filters the pane but cannot guarantee which incident number reaches AddComment.',
      'Confirming on I1 adds exactly one new row there with a new key, User type, correct text, author and timestamp. Both originals remain intact. Cancelling from the same starting state leaves both sets identical to their snapshots. Reopen both cards and compare every field. These tests are proposals.',
    ],
    bridge:
      'Plans help anticipate defects. Once there is a pull request, the author needs to know which line to change and why.',
  },
);
add(
  '03',
  '03-review',
  'al-code-review',
  'Security',
  'security/secrets-isolated-storage',
  [['DataModel/BRISalesSetupExt.TableExt.al', 1, 12]],
  {
    title: '¿Bloquearías esta PR de cinco líneas?',
    name: 'Revisar el código',
    minutes: 15,
    intro:
      'Una solicitud de incorporación de código (PR) propone dónde guardar una clave de API. ¿Qué puedes demostrar leyendo el cambio?',
    theory:
      'al-code-review contrasta archivos AL o los cambios de una PR con reglas de BCQuality. Delimita el dominio para que el informe sea interpretable. Un hallazgo útil señala la línea, el riesgo, la regla y una corrección. La prioridad necesita una justificación.',
    flow: ['Diff de la PR', 'Regla de Security', 'Comentario verificable'],
    demo: 'El diff muestra las líneas añadidas respecto a main. La tabla de configuración ya tenía un campo de serie. La PR añade otro para una credencial. Busca en el cambio un valor de clave real y distingue el riesgo futuro de un incidente ocurrido.',
    observe:
      'El agente desaconsejó guardar la clave en Text[250]. También dijo que la tabla 311 era global. Javier aportó los datos de los símbolos de BC 29 y el agente rectificó el alcance. Esa comprobación vino del ponente.',
    prompt:
      'Usa labs/BRI-03.diff como pr-diff. Revisa solo las cinco líneas añadidas y el dominio Security. Lee la tabla base del ejercicio en main y distingue el estado propuesto del existente. Señala ubicación, regla, impacto y corrección si procede. ¿Qué falta para decidir el ámbito por empresa? No presupongas que se ha desplegado.',
    quiz: [
      '¿Qué muestra el diff?',
      'Una clave real ha quedado expuesta.',
      'Se propone un campo de texto para una clave futura.',
      1,
      'El nombre y el tipo evidencian un riesgo de diseño. El diff no contiene una credencial.',
    ],
    task: 'El autor responde que ocultará el campo en la página, conservará CustomerContent y dejará que la cola de proyectos lo lea. Redacta la segunda revisión.',
    steps: [
      'Localiza el campo en el archivo propuesto y explica qué protege cada cambio sugerido.',
      'Distingue dos modelos. Cada empresa puede usar su propia cuenta o todas pueden compartir una. Explica qué dato pedirías al proveedor.',
      'Propón una prueba de aislamiento con dos empresas, dos valores ficticios y una sesión en segundo plano. No envíes peticiones externas.',
    ],
    output:
      'Un comentario de PR de hasta 100 palabras con decisión, línea, fuente, alternativa y pregunta abierta. Añade la prueba por separado.',
    check: [
      'Identifico el campo y el riesgo sin afirmar que hubo una filtración.',
      'Distingo clasificación, almacenamiento y ámbito.',
      'La prueba comprueba qué recupera el proceso sin mostrar secretos.',
    ],
    answer: [
      'Pediría cambios en BRISalesSetupExt.TableExt.al, línea 11 del diff nuevo, campo 50901. Ocultar un campo solo modifica la interfaz. CustomerContent clasifica el dato. La guía de Security indica que el secreto debe ir en IsolatedStorage. ¿La cuenta pertenece a una empresa o a todas? Elegiría el ámbito después de acordarlo.',
      'Para cuentas separadas, prepara valores ficticios distintos en A y B y comprueba por comparación interna que la sesión de fondo de A solo recupera el de A. Repite en B. Registra solo coincidencia o fallo. Para una cuenta común documenta quién puede compartirla y comprueba que la rotación tenga el alcance acordado. La prueba requiere una implementación futura.',
    ],
    bridge:
      'Una conclusión correcta puede incluir una suposición equivocada. En el siguiente laboratorio decidiremos qué hacer antes de que exista código nuevo.',
  },
  {
    title: 'Would you block this five-line PR?',
    name: 'Review code',
    minutes: 15,
    intro:
      'A pull request (PR) proposes where to store an API key. What can you prove by reading the change?',
    theory:
      'al-code-review checks AL files or a PR diff against BCQuality rules. State the domain so readers know what was reviewed. A useful finding identifies a line, risk, rule and correction. Explain how you chose its severity.',
    flow: ['PR diff', 'Security rule', 'Verifiable review comment'],
    demo: 'The diff shows lines added relative to main. The setup table extension already had a number series field. This PR adds a field for a credential. Look for an actual key value and distinguish a future risk from an incident that has happened.',
    observe:
      'The agent advised against storing the key in Text[250]. It also called table 311 global. Javier supplied evidence from the BC 29 symbols and the agent corrected the scope. The presenter supplied that check.',
    prompt:
      'Use labs/BRI-03.diff as pr-diff. Review only the five added lines in the Security domain. Read the original extension on main and distinguish the proposal from the current state. Identify location, rule, impact and correction if warranted. What information is missing to decide company scope? Do not assume deployment.',
    quiz: [
      'What does the diff show?',
      'An actual key has leaked.',
      'It proposes a text field for a future key.',
      1,
      'The name and type show a design risk. The diff contains no credential.',
    ],
    task: 'The author offers to hide the field on the page, keep CustomerContent and let the job queue read it. Write a follow-up review.',
    steps: [
      'Locate the proposed field and explain what each suggested measure protects.',
      'Compare a separate provider account per company with one shared account. Which fact would you ask the provider to confirm?',
      'Design an isolation test using two companies, two dummy values and a background session. Make no external requests.',
    ],
    output:
      'A PR comment of up to 100 words with a decision, line, source, alternative and open question. Add the test separately.',
    check: [
      'I identify the risk without claiming a leak.',
      'I distinguish classification, storage and scope.',
      'My test checks what the job retrieves without displaying secrets.',
    ],
    answer: [
      'Request changes in BRISalesSetupExt.TableExt.al, line 11 of the proposed file, field 50901. Hiding a field only changes the UI. CustomerContent classifies the data. The Security article recommends IsolatedStorage for the secret. Does each company have its own account? Pick the scope once that is settled.',
      'For separate accounts, set different dummy values in A and B. Use an internal comparison to check that the background session in A retrieves only A’s value. Repeat in B. Record only pass or fail. For a common account document who may share it and verify rotation affects the agreed scope. This test needs a future implementation.',
    ],
    bridge:
      'A sound recommendation can include a faulty assumption. Next we will make design decisions before any new code exists.',
  },
);
add(
  '04',
  '04-feature',
  'al-feature-design',
  'Data modeling',
  'data-modeling/owning-table-must-delete-dependents-in-ondelete',
  [
    ['Logic/BRIIncidentManagement.Codeunit.al', 33, 50],
    ['DataModel/BRISupportTechnician.Table.al', 'field(1; Code;', 27],
    ['Logic/BRIIncidentManagement.Codeunit.al', 85, 97],
  ],
  {
    title: '¿Quién se hace cargo de la llamada?',
    name: 'Diseñar una mejora',
    minutes: 20,
    intro:
      'El turno termina y nadie quiere que dos técnicos llamen al mismo cliente. Solo hay una petición. ¿Qué tendría que garantizar la extensión?',
    theory:
      'al-feature-design es experimental. A partir de un requisito y del repositorio propone objetos AL, cambios de estado y pruebas. Examina lo que ya existe antes de diseñar. El equipo debe resolver las decisiones abiertas antes de convertir la propuesta en un plan.',
    flow: ['Petición del usuario', 'Objetos y estados', 'Diseño y decisiones abiertas'],
    demo: 'AssignIncident cambia el responsable inmediatamente y registra un comentario. Un relevo introduce un intervalo entre solicitarlo y aceptarlo. Elige una de las dos políticas y comprueba cómo cambia la propuesta.',
    variants: ['A · Solo Carmen puede aceptar', 'B · Puede aceptar cualquier técnico autorizado del turno'],
    observe:
      'En A, Bob intenta aceptar antes que Carmen. El servidor tendría que comprobar la identidad. En B, dos sesiones compiten por una petición abierta. Se propone una única transición válida. No se implementó el relevo ni se ejecutaron las pruebas.',
    prompt:
      'Usa el ticket como requisito y lee AssignIncident y BRI Support Technician. Separa el comportamiento actual del propuesto. Describe la identidad de quien acepta, la transición de estado, el historial y una prueba con dos sesiones. Señala las decisiones del equipo y las fuentes. No escribas la implementación ni generes archivos.',
    quiz: [
      '¿Qué demuestra hoy AssignIncident?',
      'Comprueba que el técnico exista y esté activo.',
      'Ya permite aceptar un relevo exactamente una vez.',
      0,
      'La asignación actual no modela una petición abierta con aceptación.',
    ],
    task: 'Añade una condición distinta. Mientras Carmen tiene abierto el relevo, David resuelve la incidencia. Carmen pulsa Aceptar con la pantalla desactualizada.',
    steps: [
      'Dibuja los estados del relevo y quién responde por el cliente mientras la solicitud está abierta. Decide qué hacer si nadie acepta.',
      'Describe la comprobación que debe realizar el servidor al aceptar después de la resolución. Especifica qué se conserva en el historial.',
      'Escribe dos secuencias con el orden inverso de confirmación. Identifica una decisión que deba tomar Soporte y una prueba pendiente.',
    ],
    output:
      'Una tabla de transiciones con estado inicial, acción, condición, nuevo estado y responsable. Añade dos pruebas y una pregunta abierta.',
    check: [
      'Distingo asignar de aceptar.',
      'Incluyo una decisión del servidor ante una pantalla obsoleta.',
      'Separo mi política propuesta de lo que hace Barista hoy.',
    ],
    answer: [
      'Una política posible mantiene a David como responsable mientras el relevo está abierto. Al resolver, la petición pasa a Cancelled. Al aceptar, el servidor relee los estados y comprueba identidad y autorización dentro de la transición. Un intento tardío debe informar de la resolución sin cambiar la asignación ni registrar una aceptación.',
      'Si Carmen acepta primero, hay una aceptación y un cambio de responsable. La resolución posterior debe reevaluar los permisos y conservar el orden del historial. Si nadie responde, propondría un plazo y una escalada al supervisor. Soporte debe aprobar el plazo y la política. La guía de tablas dependientes solo ayuda a discutir el ciclo de vida de un posible historial. No decide la concurrencia.',
    ],
    bridge:
      'Elige una decisión de tu propia extensión. Escribe qué sabes, qué fuente puedes abrir y qué comprobación sigue pendiente.',
  },
  {
    title: 'Who owns the callback?',
    name: 'Design a feature',
    minutes: 20,
    intro:
      'The shift is ending. Nobody wants two technicians calling the same customer. All you have is a request. What should the extension guarantee?',
    theory:
      'al-feature-design is experimental. It takes a requirement and a repository and proposes AL objects, state changes and tests. Inspect existing behaviour before designing anything. The team must settle open decisions before turning the proposal into a plan.',
    flow: ['User request', 'Objects and states', 'Design and open decisions'],
    demo: 'AssignIncident immediately changes the assignee and records a comment. A handover introduces a gap between requesting and accepting it. Choose a policy and see how it changes the proposed design.',
    variants: ['A · Only Carmen may accept', 'B · Any authorised technician on shift may accept'],
    observe:
      'In A, Bob tries before Carmen. The server would have to check identity. In B, two sessions compete for an open request. The proposed design permits one successful transition. No handover was implemented or tested.',
    prompt:
      'Use the ticket as the requirement. Read AssignIncident and BRI Support Technician. Separate current and proposed behaviour. Explain the accepting user’s identity, state transition, history and a two-session test. List decisions for the team and supporting sources. Do not implement or generate files.',
    quiz: [
      'What does AssignIncident establish today?',
      'It checks that the technician exists and is active.',
      'It already allows a handover to be accepted exactly once.',
      0,
      'The current assignment operation has no open request to accept.',
    ],
    task: 'Add a new condition. While Carmen has the handover open, David resolves the incident. Carmen clicks Accept on a stale screen.',
    steps: [
      'Map the request states. Who owns the callback while the request is open? Decide what happens if nobody accepts.',
      'Describe the server check when acceptance follows resolution. Specify what remains in the history.',
      'Write two sequences with opposite commit orders. Identify one decision for Support and one pending test.',
    ],
    output:
      'A transition table with initial state, action, guard, next state and owner. Include two tests and an open question.',
    check: [
      'I distinguish assignment from acceptance.',
      'I specify a server decision for a stale screen.',
      'I distinguish my policy from current behaviour.',
    ],
    answer: [
      'One possible policy keeps David responsible while the request is open. Resolving the incident cancels the request. When accepting, the server rechecks state, identity and authorisation as part of the transition. A late attempt should report resolution without changing the owner or recording an acceptance.',
      'If Carmen commits first, there is one acceptance and one change of owner. Later resolution must recheck permissions and preserve the order of events. If nobody responds, propose a timeout and escalation to a supervisor. Support must agree the policy. The dependent-table article only informs the lifecycle of a possible history table. It cannot settle concurrency.',
    ],
    bridge:
      'Choose one decision in your own extension. Write down what you know, the source you can open and the check still outstanding.',
  },
);
module.exports = { labs, root, pilot, revision };
