'use strict';
function foundationsEN(){
 return [
 ['What is BCQuality?', 'Your assistant wants to change a line of AL. Where did the recommendation come from?', 'BCQuality is an open Microsoft project for Business Central developers. Its articles explain AL practices. Its skills instruct an assistant on how to apply that knowledge to a specific task.', ['Team question','BCQuality guidance','Code decision'], 'Ask for the article, open the source and point to the line it applies to. Your teammates can now challenge the reasoning behind the same decision.'],
 ['Why evidence matters','What if the assistant spots a real risk but gets the affected scope wrong?', 'A review can cite the right rule and still misjudge its scope. In Barista we will separate what a guide says, what the code establishes and what still needs testing.', ['The rule explains the risk','The code defines the change','A test checks the effect'], 'A proposed field for a key gives you grounds to question the design. Claiming a key has leaked takes additional evidence.'],
 ['What gets installed?', 'Do the plugin and the agent do the same job?', 'The agent receives your request and reads files it can access. The plugin supplies BCQuality skills and articles. Each skill gives instructions for a specific task. ALDC can add a role such as al-reviewer.', ['Copilot CLI · host','al-reviewer · optional role','al-code-review · skill','Article · supporting rule'], 'Selecting a specialist role does not establish that a second agent participated. Check which skill ran and which files it actually read.'],
 ['How does a recommendation take shape?', 'What part of the answer should you be able to reproduce?', 'The entry point routes the task. READ covers how to interpret articles, DO explains how to apply rules and WRITE covers authoring knowledge. For a pull request, trace one claim all the way to the diff.', ['Request and files','Skill selection','Read applicable articles','Compare with AL','Team decision'], 'If the article falls short, record what remains open. An empty search does not prove the code correct.'],
 ['Domains and layers', 'Would you search by topic or by who wrote the guidance?', 'A domain groups knowledge by topic. Security and Testing are technical domains. Inventory is functional. A layer identifies the source. A local rule and a Microsoft article can cover the same topic.', ['Technical · Privacy, Testing','Functional · Inventory, Finance','Layers · Microsoft, Community, Custom'], 'For credential storage start with Security. For a test that Cancel leaves data untouched, try Testing. Then check which layer and version support the advice.'],
 ['Reading an article', 'Is a title that matches your question enough?', 'An article is a Markdown file. Its metadata sets the scope. The body explains a practice, its rationale and, where available, AL examples. The knowledge-index.json catalogue helps locate candidates.', ['Domain · Privacy','Topic · FlowField and FlowFilter','Classification · SystemMetadata'], 'This article supports a classification decision. To see whose incidents appear, trace the filter in the code and check the session.'],
 ['Try it in your environment','What do you need to follow the demos?', 'A browser is enough to study the examples. To repeat a query in Copilot CLI, install the plugin in a trusted environment, start a fresh session and check the available skills. Review permissions before sending files.', ['Optional installation','copilot plugin install microsoft/BCQuality','New session · check skills'], 'Copilot Chat and Copilot CLI may differ. The recordings used BCQuality 1.11 and a separate experimental pilot. Use the recordings if your installation differs.'],
 ['One extension, four decisions','What would you give the agent today?', 'Barista is an AL extension for coffee equipment incidents. David handles faults and log entries. Your task changes depending on whether you have a question, a plan, a diff or just a feature request.', ['Question → Knowledge','Written plan → Planning','AL change → Review','Requirement → Feature Design'], 'Start with the decision you need to make. The four tasks stand on their own. You can review the pull request without implementing the plan.']
 ]
}

function slideList(){
 const slides=foundations();
 labs.forEach((a,k)=>{
  const l=a[lang];
  slides.push([skillNames[k],l.intro,l.theory,l.flow,l.demo]);
  slides.push([l.title,l.quiz[0],l.demo,[],l.quiz[4]]);
 });
 slides.push(t(['Tu próxima revisión','¿Qué pedirás al asistente al volver a tu proyecto?', 'Elige una decisión pendiente y el archivo que permite investigarla. Al revisar la respuesta, separa la cita, la línea de AL y la prueba pendiente.', ['¿Qué regla se aplica?', '¿Qué demuestra el código?', '¿Qué falta por probar?'], 'Prueba este encargo con un archivo que puedas compartir. «Localiza la regla aplicable. Señala la línea que la respalda y propón una prueba que podría refutar tu conclusión».'],['Your next review','What will you ask your assistant back on your project?', 'Pick an open decision and the file that lets you investigate it. Separate the citation, the line of AL and the outstanding test in the response.', ['Which rule applies?', 'What does the code show?', 'What test is missing?'], 'Try this with a file you can share. “Find the applicable rule. Show me the line that supports it and propose a test that could disprove your conclusion.”']));
 return slides;
}
function examplePanel(k){
 const l=labs[k-1][lang];
 const code=[
 labs[0].refs[0].text.split('CalcFormula = ')[1].replace(/\n\s+/g,'\n  ').replace(' where(',' where(\n  '),
 labs[1][lang].plan.split('\n').find(x=>x.startsWith('4. ')),
 window.BRI.diff.split('\n').filter(x=>x.startsWith('+ ')).map(x=>x.slice(9)).join('\n'),
 t('David solicita el relevo.\nA · Solo Carmen puede aceptarlo.\nB · Puede aceptar cualquier técnico autorizado del turno.','David requests a handover.\nA · Only Carmen may accept it.\nB · Any authorised technician on shift may accept it.')
 ][k-1];
 const file=['My Open Incidents · CalcFormula','Add Comment · plan.md','BRISalesSetupExt.TableExt.al',t('Relevo de turno · piloto','Shift handover · pilot')][k-1];
 return `<div class="exhibit"><strong>${file}</strong><pre class="wrap">${esc(code)}</pre>${options(l)}</div>`
}
const project = 'https://github.com/javiarmesto/bcquality-in-action';
const sessionURL = (n=1,locale=lang,v=variant) => '#' + locale + '/talk/' + n + (n===16 ? (v ? '/B':'/A') : '');
const labIndex = () => '#' + lang + '/labs';
const caseSlide = n => 8 + n * 2;
const skillNames = ['Knowledge','Planning','Review','Feature Design'];
let page=0, glossary=false;

function cover(stars) {
 return `<section class="hero">
 <div class="stars">${stars}</div><img class="planet" src="workshop/art/1.webp" alt=""><img class="ship" src="workshop/art/0.webp" alt="">
 <div class="copy"><h1>BCQuality<br><em>in Action</em></h1>
 <p>${t('¿Aprobarías un cambio en AL porque el asistente cita una guía? Sigue el código de Barista, una extensión de Business Central, y decide qué está demostrado.','Would you approve an AL change because an assistant cited a guide? Trace the code in Barista, a Business Central extension, and decide what the evidence supports.')}</p>
 <div class="row"><a class="btn primary" href="${sessionURL()}">${t('Ver presentación','Start presentation')} →</a><a class="btn" href="${labIndex()}">${t('Ir a los laboratorios','Browse labs')}</a></div>
 </div></section>`
}
function byline(){
 return `<section class="byline"><h2>${t('Sobre el taller','About the workshop')}</h2><p>${t('Taller independiente para la comunidad de Business Central. Las grabaciones muestran Copilot CLI con Barista. Puedes resolver los ejercicios leyendo AL o usar tu propio asistente. Los roles de ALDC son opcionales.','An independent workshop for the Business Central community. The recordings show Copilot CLI working with Barista. Solve the exercises by reading AL or use your own assistant. ALDC roles are optional.')}</p>
 <div class="row">${ext('https://github.com/javiarmesto','Javier Armesto · @javiarmesto')} ${ext(project,'GitHub')} ${ext(project+'/blob/main/docs/setup.'+lang+'.md',t('Preparar VS Code y ALDC','Set up VS Code and ALDC'))} <a href="${project}/archive/refs/heads/main.zip">${t('Descargar taller','Download workshop')} (ZIP · 40 MB)</a></div></section>`
}

function foundations(){
 return t([
 ['¿Qué es BCQuality?', 'Tu asistente recomienda cambiar una línea de AL. ¿De dónde sale esa recomendación?', 'BCQuality es un proyecto abierto de Microsoft que reúne conocimiento sobre el desarrollo de Business Central. Sus artículos explican prácticas de AL y sus skills indican al asistente cómo aplicarlas a una tarea.', ['Pregunta del equipo','Guía de BCQuality','Decisión sobre el código'], 'Pide el artículo, abre la fuente y señala la línea a la que se aplica. Así cualquier persona del equipo puede discutir la misma decisión.'],
 ['¿Por qué importa la evidencia?', 'El asistente detecta un riesgo real. ¿Y si se equivoca al decir a quién afecta?', 'Una revisión puede acertar con la regla y fallar con su alcance. En Barista vamos a separar lo que afirma una guía, lo que demuestra el código y lo que aún tenemos que probar.', ['La regla explica el riesgo','El código delimita el cambio','La prueba comprueba el efecto'], 'Si una propuesta añade un campo para una clave, puedes cuestionar el diseño. Para afirmar que se ha filtrado una clave necesitas otra evidencia.'],
 ['¿Qué se instala?', '¿El plugin y el agente hacen el mismo trabajo?', 'El agente recibe el encargo y lee los archivos a los que tiene acceso. El plugin proporciona las skills y los artículos de BCQuality. Cada skill contiene instrucciones para una tarea concreta. ALDC puede añadir un rol, como al-reviewer.', ['Copilot CLI · entorno','al-reviewer · rol opcional','al-code-review · skill','Artículo · fundamento'], 'Una conversación con un rol especializado no demuestra que haya intervenido un segundo agente. Comprueba qué skill se utilizó y qué archivos se leyeron.'],
 ['¿Cómo llega a una recomendación?', '¿Qué parte de la respuesta deberías poder repetir?', 'La entrada dirige la tarea. READ indica cómo interpretar los artículos, DO cómo aplicar las reglas y WRITE cómo redactar conocimiento. Para revisar una PR, sigue el recorrido de una afirmación hasta el diff.', ['Encargo y archivos','Selección de la skill','Lectura de artículos aplicables','Contraste con AL','Dictamen del equipo'], 'Si el artículo no cubre el caso, anota la pregunta pendiente. Una búsqueda sin resultados no demuestra que el código sea correcto.'],
 ['Dominios y capas', '¿Buscarías por el tema de la duda o por quién escribió la guía?', 'Un dominio agrupa conocimiento por tema. Hay dominios técnicos, como Security y Testing, y funcionales, como Inventory. La capa indica la procedencia. Una regla local y otra de Microsoft pueden tratar el mismo tema.', ['Técnicos · Privacy, Testing','Funcionales · Inventory, Finance','Capas · Microsoft, Community, Custom'], 'Si investigas cómo almacenar una credencial, empieza por Security. Si necesitas probar que Cancelar no guarda datos, mira Testing. Después revisa qué capa y versión respaldan la recomendación.'],
 ['Cómo leer un artículo','¿Basta con encontrar un título parecido a tu pregunta?', 'Un artículo es un archivo Markdown. Sus metadatos delimitan el alcance. El cuerpo explica la práctica, el motivo y, cuando los hay, ejemplos de AL. El índice knowledge-index.json ayuda a localizar candidatos.', ['Dominio · Privacy','Tema · FlowField y FlowFilter','Clasificación · SystemMetadata'], 'Este artículo justifica la clasificación del campo. Para saber quién ve una incidencia hay que seguir el filtro en el código y comprobar la sesión.'],
 ['Cómo probarlo en tu entorno','¿Qué necesitas para seguir las demos?', 'Para estudiar basta con el navegador. Si quieres repetir una consulta en Copilot CLI, instala el plugin en un entorno de confianza, abre una sesión nueva y comprueba qué skills aparecen. Revisa los permisos antes de enviar archivos.', ['Instalación opcional','copilot plugin install microsoft/BCQuality','Sesión nueva · comprobar skills'], 'Copilot Chat y Copilot CLI pueden tener configuraciones distintas. La referencia de las grabaciones es BCQuality 1.11 y un piloto experimental separado. Usa las grabaciones si tu instalación difiere.'],
 ['Una extensión, cuatro decisiones','¿Qué le entregarías al agente hoy?', 'Barista es una extensión AL para incidencias de cafeteras. David atiende averías y registra llamadas. Verás cómo cambia el encargo según tengas una duda, un plan, un diff o solo una petición de mejora.', ['Duda → Knowledge','Plan escrito → Planning','Cambio en AL → Review','Requisito → Feature Design'], 'Empieza por la decisión que necesitas tomar. Las cuatro tareas son independientes. No hace falta implementar el plan para poder revisar la PR.']
 ],foundationsEN())
}
