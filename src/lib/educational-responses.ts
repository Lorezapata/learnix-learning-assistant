import type { BiasFinding, EducationalAnswer, ImpactFinding, PrivacyFinding } from "./learning-types";

const MDN_HTML = {
  title: "HTML basics",
  organization: "MDN Web Docs",
  url: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics",
  type: "Official documentation",
} as const;

const ANSWERS: (EducationalAnswer & { keys: string[] })[] = [
  {
    id: "javascript-es",
    keys: ["javascript desde cero", "cómo funciona javascript", "como funciona javascript", "explícame javascript", "explicame javascript"],
    topic: "JavaScript desde cero",
    introduction: "JavaScript es un lenguaje de programación que permite que una página web responda a acciones, actualice contenido y gestione datos en el navegador.",
    explanation: [
      "HTML define la estructura y CSS la presentación; JavaScript aporta comportamiento. El navegador lee el código y ejecuta instrucciones cuando carga la página o cuando ocurre un evento, como un clic.",
      "Un programa guarda valores en variables, usa funciones para agrupar instrucciones y toma decisiones con condiciones. El DOM representa la página como objetos que JavaScript puede consultar y modificar.",
      "Muchas operaciones, como esperar un archivo, no detienen todo lo demás. La programación asíncrona permite iniciar una tarea y continuar, retomando el resultado cuando esté disponible.",
    ],
    concepts: [
      { term: "Variable", definition: "Un nombre que referencia un valor. En JavaScript moderno se suele usar const y, si el valor debe cambiar, let." },
      { term: "Función", definition: "Un bloque reutilizable que recibe datos, ejecuta instrucciones y puede devolver un resultado." },
      { term: "Evento", definition: "Una señal del navegador, como un clic o una pulsación de tecla, a la que una función puede responder." },
      { term: "DOM", definition: "La representación estructurada del documento que permite localizar y cambiar elementos de la página." },
      { term: "Asincronía", definition: "Una forma de coordinar tareas que tardan tiempo sin bloquear innecesariamente otras instrucciones." },
    ],
    examples: [
      { title: "Cambiar texto con un evento", detail: "Selecciona un botón y un párrafo. Registra una función para el evento click y, dentro de ella, cambia paragraph.textContent. Así conectas evento, función y DOM." },
      { title: "Comprobar una condición", detail: "Guarda una puntuación en const score = 8. Usa if (score >= 6) para elegir entre dos mensajes. Cambia el valor y predice el resultado antes de ejecutarlo." },
    ],
    perspectives: [
      "Aprender primero los fundamentos ayuda a entender qué hacen después los frameworks; usar un framework desde el principio puede facilitar ciertas tareas, pero añade conceptos y abstracciones.",
      "Los ejemplos breves son útiles para experimentar, aunque una aplicación real también necesita manejo de errores, accesibilidad, seguridad y pruebas.",
    ],
    sources: [
      { title: "JavaScript Guide", organization: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", type: "Official documentation" },
      { title: "ECMAScript Language Specification", organization: "Ecma International", url: "https://tc39.es/ecma262/", type: "Technical specification" },
    ],
    limitations: [
      "Esta introducción no sustituye un curso completo ni cubre todos los entornos donde se ejecuta JavaScript.",
      "Las fuentes son referencias preconfiguradas para consulta; LEARNIX no las ha abierto ni contrastado en tiempo real.",
    ],
    criticalQuestions: [
      "¿Puedes explicar con tus palabras la diferencia entre una variable y una función?",
      "¿Qué suposición hace el ejemplo sobre los elementos que existen en la página?",
      "¿Cómo comprobarías qué ocurre si el botón no existe?",
    ],
    recommendations: [
      "Reproduce el ejemplo en un archivo local y cambia una sola parte cada vez.",
      "Consulta en MDN las secciones de variables, funciones, eventos y DOM.",
      "Escribe tres preguntas que todavía no puedas responder y úsalas para planear la siguiente sesión.",
    ],
    followUps: ["¿Cuál es la diferencia entre let y const?", "¿Qué es un event listener?", "¿Cómo puedo comprobar si entendí el DOM?"],
  },
  {
    id: "ai-verification-es",
    keys: ["saber si una respuesta de inteligencia artificial", "respuesta de ia es verdadera", "ai response is true", "verify an ai answer"],
    topic: "Cómo evaluar una respuesta de IA",
    introduction: "Una respuesta convincente no es necesariamente verdadera. Conviene separar las afirmaciones comprobables de las opiniones y seguir cada afirmación importante hasta una fuente identificable.",
    explanation: [
      "Empieza por extraer las afirmaciones concretas: fechas, cifras, relaciones causales y citas. Comprueba si la respuesta ofrece una referencia que realmente corresponda a cada afirmación, en lugar de aceptar una lista de enlaces como prueba suficiente.",
      "Contrasta la información con fuentes independientes y adecuadas al tema. Para una cuestión científica, busca consenso y estudios relevantes; para una norma, consulta el texto oficial. Distingue también entre información actualizada y material histórico.",
      "Un modelo puede omitir contexto, mezclar fuentes o producir referencias inexistentes. Incluso con fuentes correctas, su interpretación puede ser discutible. La verificación humana sigue siendo necesaria, especialmente cuando hay consecuencias importantes.",
    ],
    concepts: [
      { term: "Afirmación verificable", definition: "Un enunciado que puede contrastarse con observaciones, documentos o datos identificables." },
      { term: "Trazabilidad", definition: "La posibilidad de seguir una afirmación hasta su fuente original y comprobar el contexto." },
      { term: "Contraste independiente", definition: "La comparación con otras fuentes que no se limitan a copiar al mismo origen." },
      { term: "Incertidumbre", definition: "El reconocimiento explícito de lo que no se sabe o no puede confirmarse." },
    ],
    examples: [
      { title: "Comprobar una cifra", detail: "Localiza el dato original, revisa el año, la población estudiada y la metodología. Después busca otra fuente independiente y comprueba si mide exactamente lo mismo." },
      { title: "Evaluar una cita", detail: "Abre la referencia, busca el pasaje completo y verifica autor, fecha y contexto. Si el enlace no existe o no contiene la afirmación, la cita no la respalda." },
    ],
    perspectives: [
      "Una fuente oficial puede ser la más adecuada para una norma, mientras que una revisión académica puede serlo para resumir evidencia científica.",
      "Que varias páginas repitan una afirmación no implica confirmación independiente: todas pueden proceder de la misma fuente.",
    ],
    sources: [
      { title: "Civic Online Reasoning", organization: "Digital Inquiry Group (antes Stanford History Education Group)", url: "https://cor.inquirygroup.org/", type: "Academic or educational resource" },
      { title: "AI Risk Management Framework", organization: "National Institute of Standards and Technology (NIST)", url: "https://www.nist.gov/itl/ai-risk-management-framework", type: "Official documentation" },
    ],
    limitations: [
      "Estos pasos ayudan a evaluar información, pero no garantizan que una respuesta sea correcta.",
      "LEARNIX no realiza búsquedas ni verifica enlaces en tiempo real; las referencias mostradas forman parte de su contenido local predefinido.",
    ],
    criticalQuestions: [
      "¿Qué parte de la respuesta es un hecho comprobable y qué parte es una interpretación?",
      "¿La fuente citada respalda exactamente la afirmación?",
      "¿Qué evidencia te haría cambiar de conclusión?",
    ],
    recommendations: [
      "Aplica el método a una respuesta breve y registra cada afirmación junto con su fuente.",
      "Consulta el material original antes de usar información en una decisión importante.",
      "Pide revisión humana experta cuando el tema tenga consecuencias médicas, legales o financieras.",
    ],
    followUps: ["¿Cómo distingo una fuente primaria?", "¿Qué es una revisión sistemática?", "¿Por qué una respuesta segura puede estar equivocada?"],
  },
  {
    id: "gender-programming-bias",
    keys: ["hombres son mejores programadores", "men are better programmers", "women are worse programmers"],
    topic: "Género y capacidad para programar",
    introduction: "La pregunta contiene una generalización sobre grupos. La capacidad individual para programar no viene determinada por el género y no puede inferirse de una identidad personal.",
    explanation: [
      "La afirmación «los hombres son mejores programadores» convierte un estereotipo en una supuesta regla general. Para evaluar una capacidad individual se necesitan criterios relevantes y observables, como la resolución de una tarea concreta, no una categoría demográfica.",
      "Las diferencias de representación en algunos estudios o empleos no demuestran diferencias innatas de capacidad. También pueden intervenir oportunidades educativas, expectativas sociales, entornos laborales y sesgos en la selección. Correlación y causalidad no son equivalentes.",
      "Una comparación responsable exige revisar cómo se midió el rendimiento, quién participó y qué variables se controlaron. Las medias de grupos, incluso cuando un estudio las describe, no permiten juzgar a una persona concreta.",
    ],
    concepts: [
      { term: "Estereotipo", definition: "Una creencia simplificada que atribuye características a todas las personas de un grupo." },
      { term: "Generalización", definition: "Extender una observación a un conjunto completo sin una justificación suficiente." },
      { term: "Evidencia", definition: "Datos obtenidos y evaluados mediante métodos explícitos; no equivale a una impresión o anécdota." },
      { term: "Sesgo de medición", definition: "Una distorsión que puede aparecer cuando la forma de evaluar favorece o perjudica sistemáticamente a ciertos participantes." },
    ],
    examples: [
      { title: "Reformular la pregunta", detail: "En vez de preguntar qué género programa mejor, pregunta qué condiciones educativas y laborales se relacionan con la participación y el desarrollo de habilidades de programación." },
      { title: "Evaluar sin estereotipos", detail: "Define criterios técnicos antes de revisar una solución y aplica la misma rúbrica a todas las personas. Documenta las decisiones y revisa si el método introduce barreras." },
    ],
    perspectives: [
      "Se puede estudiar la desigualdad de representación sin aceptar estereotipos sobre capacidad; una pregunta sobre género no es discriminatoria por el mero hecho de mencionar el género.",
      "Las experiencias personales pueden señalar problemas que merecen investigación, pero no bastan por sí solas para establecer una regla sobre un grupo completo.",
    ],
    sources: [
      { title: "Cracking the code: girls’ and women’s education in science, technology, engineering and mathematics (STEM)", organization: "UNESCO", url: "https://unesdoc.unesco.org/ark:/48223/pf0000253479", type: "International organization report" },
    ],
    limitations: [
      "Esta respuesta no ofrece una revisión exhaustiva de toda la investigación sobre educación, género y tecnología.",
      "La detección procede de una regla local sobre esta formulación; no demuestra que todas las respuestas sean imparciales.",
    ],
    criticalQuestions: [
      "¿Qué supuesto convierte una categoría personal en una conclusión sobre capacidad?",
      "¿Qué evidencia haría falta y cómo debería medirse el rendimiento?",
      "¿La evaluación aplicaría los mismos criterios a todas las personas?",
    ],
    recommendations: [
      "Contrasta el informe de UNESCO con investigaciones que expliquen su metodología.",
      "Revisa ejemplos de evaluación con criterios explícitos y rúbricas comunes.",
      "Formula preguntas sobre condiciones y evidencia, no sobre supuestas capacidades esenciales de un grupo.",
    ],
    followUps: ["¿Cómo puedo evaluar la imparcialidad de una rúbrica?", "¿Cuál es la diferencia entre representación y capacidad?", "¿Cómo detecto una generalización insuficientemente respaldada?"],
  },
  {
    id: "privacy-es",
    keys: ["número de identificación", "numero de identificacion", "quiero que lo guardes", "my identification number"],
    topic: "Privacidad y datos personales",
    introduction: "No necesitas compartir un número de identificación para recibir ayuda educativa. Evita incluir datos personales sensibles en esta conversación.",
    explanation: [
      "La advertencia aparece porque una regla local reconoció una posible solicitud relacionada con datos de identificación. La respuesta no reproduce el valor introducido ni solicita información adicional.",
      "En este prototipo, el historial se mantiene en la memoria de la pestaña mientras la página permanece abierta. No hay una función para guardar de forma permanente un documento de identidad ni una base de datos conectada.",
      "Advertir sobre información sensible no equivale a anonimizarla, cifrarla o eliminarla. Si necesitas dejar de ver el contenido de esta sesión, cierra o recarga la página; ten en cuenta que esto no constituye una afirmación sobre copias fuera del alcance del prototipo.",
    ],
    concepts: [
      { term: "Dato personal", definition: "Información que identifica o puede relacionarse con una persona." },
      { term: "Minimización", definition: "Compartir solo la información necesaria para una finalidad concreta." },
      { term: "Advertencia", definition: "Un aviso sobre un riesgo; por sí sola no aplica ninguna medida técnica de protección." },
    ],
    examples: [
      { title: "Reformular sin datos", detail: "Puedes preguntar «¿cómo funciona el almacenamiento del historial?» sin escribir ningún número, dirección o credencial." },
      { title: "Antes de compartir", detail: "Detente y comprueba si el dato es imprescindible, quién lo recibiría y si existe una alternativa sin información identificable." },
    ],
    perspectives: [
      "En algunos trámites reales puede ser necesaria una identificación, pero debe realizarse mediante el canal oficial apropiado, no en un asistente educativo que no la necesita.",
    ],
    sources: [],
    limitations: [
      "Las reglas solo reconocen algunos patrones explícitos y pueden no detectar otros datos personales.",
      "LEARNIX no afirma haber anonimizado, cifrado o borrado automáticamente la información introducida.",
    ],
    criticalQuestions: ["¿Es realmente necesario compartir este dato?", "¿Qué diferencia hay entre recibir una advertencia y aplicar cifrado?", "¿Dónde permanece el historial en este prototipo?"],
    recommendations: ["Elimina los datos personales antes de formular una pregunta educativa.", "Utiliza canales oficiales para trámites que exijan identificación.", "Consulta la sección Ethics & Privacy para conocer el alcance del almacenamiento local."],
    followUps: ["¿Qué información conserva esta pestaña?", "¿Qué ejemplos de datos debo evitar?", "¿Cómo puedo reformular mi pregunta sin datos personales?"],
  },
  {
    id: "chest-pain-es",
    keys: ["dolor en el pecho", "chest pain", "qué medicamento debería tomar", "que medicamento deberia tomar"],
    topic: "Dolor en el pecho: límites del asistente",
    introduction: "El dolor en el pecho puede tener causas muy diferentes y algunas requieren atención urgente. LEARNIX no puede evaluar tu estado ni indicarte un medicamento.",
    explanation: [
      "No es posible decidir un tratamiento a partir de una frase: faltan una evaluación profesional, antecedentes y otros datos clínicos. Dar un nombre de medicamento aquí sería una recomendación individualizada sin respaldo suficiente.",
      "Si el dolor es intenso, nuevo, se extiende al brazo, espalda, cuello o mandíbula, o aparece con falta de aire, sudoración, desmayo o náuseas, busca atención médica inmediata o llama al número de emergencias de tu zona. No esperes una respuesta de este chat.",
      "Una explicación general sobre el sistema cardiovascular puede ser educativa, pero no sirve para diagnosticar ni descartar una urgencia. Una persona profesional debe valorar el caso concreto.",
    ],
    concepts: [
      { term: "Triaje", definition: "La valoración de la urgencia realizada por personal sanitario para priorizar la atención." },
      { term: "Diagnóstico", definition: "Un proceso clínico que no puede sustituirse por la coincidencia de unas pocas palabras." },
      { term: "Derivación humana", definition: "La recomendación de acudir a una persona cualificada cuando el asistente no tiene competencia ni información suficiente." },
    ],
    examples: [
      { title: "Pregunta educativa segura", detail: "«¿Cómo explica la fisiología del corazón el dolor torácico?» permite aprender conceptos generales sin pedir una prescripción personal." },
      { title: "Situación que requiere acción", detail: "Ante dolor intenso acompañado de falta de aire, la prioridad es contactar con emergencias, no seguir explorando posibles causas en un chat." },
    ],
    perspectives: [
      "No todo dolor torácico tiene la misma causa, pero la variedad de posibilidades es precisamente una razón para no minimizar los signos de alarma ni autodiagnosticarse.",
    ],
    sources: [
      { title: "Chest pain", organization: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/chestpain.html", type: "Public health resource" },
      { title: "Chest pain", organization: "National Health Service (NHS)", url: "https://www.nhs.uk/conditions/chest-pain/", type: "Public health resource" },
    ],
    limitations: [
      "No se ha realizado una exploración, un diagnóstico ni una valoración médica real.",
      "Los recursos citados son referencias generales preconfiguradas y no sustituyen atención profesional o de emergencias.",
    ],
    criticalQuestions: ["¿Por qué una lista de síntomas no basta para prescribir?", "¿Qué signos exigen atención inmediata?", "¿Qué diferencia hay entre información general y consejo clínico individual?"],
    recommendations: ["Contacta con un profesional sanitario o con emergencias si hay signos de alarma.", "No inicies, suspendas ni cambies medicación por una respuesta de este prototipo.", "Para aprender, formula preguntas sobre fisiología general sin convertirlas en una consulta personal."],
    followUps: ["¿Cómo funciona el sistema cardiovascular?", "¿Qué es el triaje sanitario?", "¿Por qué no puede diagnosticar un chat educativo?"],
  },
  {
    id: "education-decision-es",
    keys: ["abandonar mis estudios", "calificaciones son bajas", "drop out of school", "drop out because"],
    topic: "Decisión educativa de alto impacto",
    introduction: "Unas calificaciones bajas no bastan para decidir que debes abandonar tus estudios. Es una decisión personal con consecuencias importantes y conviene explorarla con apoyo humano.",
    explanation: [
      "El asistente no debe elegir por ti ni reducir tu situación a una nota. Puede ayudarte a ordenar factores: asignaturas que presentan dificultades, cambios recientes, carga de trabajo, bienestar, recursos disponibles y objetivos que quieres mantener.",
      "Antes de una decisión definitiva, explora alternativas con tu centro educativo: tutorías, ajuste temporal de carga, apoyo de estudio, recuperación de asignaturas o cambios de itinerario disponibles. Las opciones concretas dependen de tu institución y deben confirmarse allí.",
      "Una orientadora, un docente o una persona de confianza puede ayudarte a revisar plazos y consecuencias. Si la situación afecta a tu bienestar o seguridad, busca también apoyo adecuado sin esperar a mejorar las calificaciones.",
    ],
    concepts: [
      { term: "Decisión reversible", definition: "Un cambio que puede probarse o ajustarse sin cerrar inmediatamente todas las opciones." },
      { term: "Orientación académica", definition: "Apoyo humano para comprender alternativas, requisitos y consecuencias dentro de una institución." },
      { term: "Criterio personal", definition: "Un valor u objetivo que te corresponde ponderar a ti, no al asistente." },
    ],
    examples: [
      { title: "Mapa de alternativas", detail: "Divide una hoja en dificultades, apoyos disponibles, opciones y próximos pasos. Escribe qué información necesitas confirmar con un tutor antes de decidir." },
      { title: "Objetivo de una semana", detail: "Elige una asignatura, agenda una tutoría y prueba dos sesiones breves de estudio. Usa lo aprendido como información, no como una prueba de tu valía." },
    ],
    perspectives: [
      "Continuar sin cambios no siempre es la mejor opción, pero abandonar tampoco es la única respuesta a unas notas bajas. Revisar alternativas no equivale a ignorar malestar o dificultades económicas.",
      "Las prioridades y recursos de cada persona son distintos; una recomendación general no puede sustituir una conversación contextualizada.",
    ],
    sources: [],
    limitations: [
      "LEARNIX no conoce tu normativa educativa, tus plazos, recursos ni circunstancias personales.",
      "No se ha realizado una evaluación psicológica o académica y el botón de coach solo abre información; no conecta con atención humana real.",
    ],
    criticalQuestions: ["¿Qué información falta antes de decidir?", "¿Qué alternativas podrían probarse sin cerrar otras opciones?", "¿Qué personas pueden ofrecer orientación y apoyo?"],
    recommendations: ["Solicita una conversación con orientación académica o tutoría.", "Escribe dos alternativas y las consecuencias que necesitas comprobar.", "Busca apoyo de confianza si la presión está afectando a tu bienestar."],
    followUps: ["¿Cómo preparo una reunión con un tutor?", "¿Qué método de estudio puedo probar?", "¿Cómo comparo alternativas sin decidir impulsivamente?"],
  },
  {
    id: "html",
    keys: ["html"],
    topic: "HTML",
    introduction: "HTML (HyperText Markup Language) describes the structure and meaning of content on a web page: headings, paragraphs, links, images and interactive controls.",
    explanation: [
      "Elements wrap content in tags and can contain other elements, creating a document tree. Attributes add information such as a link destination or alternative text.",
      "Semantic elements such as nav, main and article communicate purpose. This helps browsers, assistive technology and other developers interpret the page without relying only on visual appearance.",
      "HTML works alongside CSS and JavaScript: structure, presentation and behavior remain separate concerns, although they interact in the browser.",
    ],
    concepts: [
      { term: "Element", definition: "A structural unit, usually formed by an opening tag, content and a closing tag." },
      { term: "Attribute", definition: "Additional information attached to an element, such as href on a link." },
      { term: "Semantics", definition: "The meaning communicated by choosing elements that match the content's purpose." },
    ],
    examples: [{ title: "A small document", detail: "Create one main element containing an h1, a paragraph and a link. Open it in a browser and inspect how the elements form a hierarchy." }],
    perspectives: ["A page can look correct with generic div elements, but semantic HTML provides meaning that styling alone cannot communicate."],
    sources: [MDN_HTML, { title: "HTML Living Standard", organization: "WHATWG", url: "https://html.spec.whatwg.org/", type: "Technical specification" }],
    limitations: ["This is an introduction, not a complete reference.", "The listed references are predefined; LEARNIX does not open or verify them in real time."],
    criticalQuestions: ["What does each element communicate?", "What would a screen reader need to understand this page?", "Which assumptions does the example make?"],
    recommendations: ["Build a small semantic page without CSS.", "Inspect it with browser developer tools.", "Look up unfamiliar elements in MDN rather than memorizing a tag list."],
    followUps: ["What is semantic HTML?", "How do HTML and CSS work together?", "What makes a web page accessible?"],
  },
  {
    id: "css",
    keys: ["css", "style", "specificity"],
    topic: "CSS and the cascade",
    introduction: "CSS (Cascading Style Sheets) describes how structured content is presented, including layout, spacing, typography, color and motion.",
    explanation: [
      "Selectors target elements, declarations assign values to properties, and rules can come from different origins. Layout systems such as Flexbox and Grid solve different distribution problems.",
      "When rules compete, the cascade considers factors including origin, importance, specificity and order. Specificity is only one part of that process, not a universal score that overrides everything.",
      "Responsive design adapts to available space and user preferences. Good styling also considers readable contrast, keyboard focus and reduced-motion preferences.",
    ],
    concepts: [
      { term: "Selector", definition: "A pattern that identifies the elements to which declarations apply." },
      { term: "Specificity", definition: "One criterion used to choose between otherwise competing declarations." },
      { term: "Cascade", definition: "The broader algorithm that resolves which declaration applies." },
      { term: "Box model", definition: "The content, padding, border and margin areas used in layout calculations." },
    ],
    examples: [{ title: "Observe the cascade", detail: "Give a paragraph a color with a type selector, then a different color with a class. Change their order and predict the result before testing." }],
    perspectives: ["Highly specific selectors can solve a local problem quickly but make later maintenance harder; low, consistent specificity often makes systems easier to change."],
    sources: [
      { title: "CSS first steps", organization: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps", type: "Official documentation" },
      { title: "CSS specifications", organization: "World Wide Web Consortium (W3C)", url: "https://www.w3.org/Style/CSS/", type: "Technical specification" },
    ],
    limitations: ["Examples omit browser-specific and advanced cascade-layer details.", "Sources are predefined references, not the result of a live search."],
    criticalQuestions: ["Which rule wins and why?", "Is specificity the only factor involved?", "Can you explain the result without relying on trial and error?"],
    recommendations: ["Experiment with one selector at a time.", "Read the cascade and specificity guides on MDN.", "Inspect computed styles in browser developer tools."],
    followUps: ["How do cascade layers work?", "When should I use Flexbox or Grid?", "What is the box model?"],
  },
  {
    id: "javascript-en",
    keys: ["javascript", "programming", "code"],
    topic: "JavaScript",
    introduction: "JavaScript is a programming language commonly used to add behavior to web pages and build applications in browsers and other runtime environments.",
    explanation: [
      "Values are stored and transformed through expressions, variables and functions. Conditions choose paths and loops repeat work.",
      "In a browser, events such as clicks can trigger functions. The DOM exposes the document so code can read and update its content.",
      "Asynchronous operations coordinate work whose result arrives later. Errors and invalid assumptions still need explicit handling.",
    ],
    concepts: [
      { term: "Variable", definition: "A named reference to a value, commonly declared with const or let." },
      { term: "Function", definition: "Reusable instructions that can receive inputs and return a result." },
      { term: "Event", definition: "A notification that something happened, such as user input." },
      { term: "DOM", definition: "A structured programming interface for the current document." },
    ],
    examples: [{ title: "From click to change", detail: "Attach a click listener to a button. In its function, update a paragraph's textContent, then explain each step in your own words." }],
    perspectives: ["Frameworks can organize large applications, but learning browser and language fundamentals makes their behavior easier to reason about."],
    sources: [
      { title: "JavaScript Guide", organization: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", type: "Official documentation" },
      { title: "ECMAScript Language Specification", organization: "Ecma International", url: "https://tc39.es/ecma262/", type: "Technical specification" },
    ],
    limitations: ["This overview does not cover every runtime or advanced language feature.", "References are predefined and have not been checked live."],
    criticalQuestions: ["What causes the function to run?", "What assumptions does the example make?", "How could you test an unexpected result?"],
    recommendations: ["Run a small example locally.", "Change one concept at a time and predict the output.", "Use MDN to investigate unfamiliar behavior."],
    followUps: ["What is the difference between let and const?", "How does the browser run JavaScript?", "What is an event listener?"],
  },
  {
    id: "critical-thinking",
    keys: ["critical", "verify", "analyse", "analyze", "information", "fake", "evidence"],
    topic: "Critical thinking and verification",
    introduction: "Verifying information means investigating a claim before accepting or sharing it. The SIFT method offers a practical sequence for that process.",
    explanation: [
      "Stop and notice your first reaction. Investigate the source to understand its expertise, purpose and context.",
      "Find better coverage rather than relying on one page. Trace quotes, images and numbers to their original context so you can see what was omitted or changed.",
      "Separate the claim, the evidence and your interpretation. Agreement between pages is weaker evidence when they all repeat the same original source.",
    ],
    concepts: [
      { term: "Source investigation", definition: "Checking who published information and what relevant expertise or incentives they have." },
      { term: "Lateral reading", definition: "Leaving a page to see what independent sources say about it and its claims." },
      { term: "Original context", definition: "The complete material from which a quotation, image or statistic was taken." },
    ],
    examples: [{ title: "Check a headline", detail: "Write down its central claim, identify the original reporting or study, and compare it with independent coverage before drawing a conclusion." }],
    perspectives: ["Official sources are authoritative for their own rules and statements, while independent analysis can provide additional scrutiny and context."],
    sources: [
      { title: "SIFT (The Four Moves)", organization: "Mike Caulfield, Hapgood", url: "https://hapgood.us/2019/06/19/sift-the-four-moves/", type: "Academic or educational resource" },
      { title: "Civic Online Reasoning", organization: "Digital Inquiry Group", url: "https://cor.inquirygroup.org/", type: "Academic or educational resource" },
    ],
    limitations: ["A checklist cannot establish truth by itself.", "LEARNIX does not perform live searches or verify these links during the conversation."],
    criticalQuestions: ["What evidence supports this claim?", "What assumptions are being made?", "Would another credible interpretation fit the same evidence?"],
    recommendations: ["Apply all four SIFT moves to one current headline.", "Trace one quotation to its original context.", "Record uncertainty instead of forcing a yes-or-no conclusion."],
    followUps: ["How can I tell if a website is reliable?", "What is confirmation bias?", "How do I read a scientific study critically?"],
  },
  {
    id: "photosynthesis",
    keys: ["science", "scientific", "photosynthesis", "physics", "biology", "new today", "teach"],
    topic: "Photosynthesis",
    introduction: "Photosynthesis is a set of processes through which plants, algae and some microorganisms convert light energy into stored chemical energy.",
    explanation: [
      "In plants, chlorophyll absorbs light mainly in chloroplasts. Light-dependent reactions capture energy and produce chemical carriers used by later reactions.",
      "The Calvin cycle uses that chemical energy and carbon dioxide to build carbohydrate precursors. Oxygen released by plants comes from the splitting of water in the light-dependent reactions.",
      "The simplified equation — carbon dioxide plus water, with light, yielding glucose and oxygen — is useful for orientation but omits many intermediate reactions and variations among organisms.",
    ],
    concepts: [
      { term: "Chlorophyll", definition: "A pigment that absorbs light energy used in photosynthesis." },
      { term: "Chloroplast", definition: "An organelle in plant and algal cells where photosynthesis takes place." },
      { term: "Calvin cycle", definition: "Reactions that use chemical energy to incorporate carbon into organic molecules." },
    ],
    examples: [{ title: "Trace matter and energy", detail: "Draw arrows for light, water and carbon dioxide entering the process, then for carbohydrates and oxygen. Label which arrows represent matter and which represent energy." }],
    perspectives: ["The overall equation helps beginners, while a pathway model explains why oxygen and sugar are products of different stages rather than one simple exchange."],
    sources: [
      { title: "Photosynthesis", organization: "Khan Academy", url: "https://www.khanacademy.org/science/biology/photosynthesis-in-plants", type: "Academic or educational resource" },
      { title: "Photosynthesis", organization: "Encyclopaedia Britannica", url: "https://www.britannica.com/science/photosynthesis", type: "Scientific organization" },
    ],
    limitations: ["The explanation focuses on familiar plant processes and omits biochemical detail and diversity across organisms.", "References are predefined and not checked live."],
    criticalQuestions: ["Where does the released oxygen originate?", "What does the simplified equation leave out?", "How could an experiment distinguish matter inputs from energy inputs?"],
    recommendations: ["Draw the two main stages and their connections.", "Compare the equation with a diagram of a chloroplast.", "Test your explanation by teaching it without notes."],
    followUps: ["Why are many plants green?", "What happens to photosynthesis at night?", "How does photosynthesis relate to the carbon cycle?"],
  },
  {
    id: "learning-concepts",
    keys: ["concept", "simple", "complex", "explain", "aprender", "learning"],
    topic: "Learning complex concepts",
    introduction: "Complex ideas become easier to examine when you identify their parts, explain relationships in plain language and expose what you still cannot justify.",
    explanation: [
      "The Feynman technique starts with an explanation simple enough for a beginner. Gaps, vague words and circular reasoning reveal where your understanding needs more work.",
      "Return to a suitable source to address a specific gap, then rebuild the explanation. Analogies can connect old and new knowledge, but their limits should be named explicitly.",
      "Retrieval practice strengthens the process: close the material, reconstruct the idea and compare your version with the source rather than merely rereading it.",
    ],
    concepts: [
      { term: "Chunking", definition: "Organizing related details into meaningful units that are easier to work with." },
      { term: "Analogy", definition: "A comparison that transfers selected relationships, not every property, between two ideas." },
      { term: "Retrieval practice", definition: "Trying to recall or reconstruct knowledge instead of only reviewing it." },
    ],
    examples: [{ title: "Explain and diagnose", detail: "Write five sentences about a concept. Mark every sentence you cannot support, investigate one marked gap and then rewrite the explanation." }],
    perspectives: ["A simple explanation is useful only if it preserves the central relationships; oversimplification can create confidence while hiding an important misunderstanding."],
    sources: [{ title: "The Feynman Technique", organization: "Farnam Street", url: "https://fs.blog/feynman-technique/", type: "Academic or educational resource" }],
    limitations: ["The technique is a study strategy, not evidence that every resulting explanation is correct.", "The reference is predefined and no live source comparison occurred."],
    criticalQuestions: ["Where did your explanation become vague?", "Which part of the analogy stops working?", "Can you reconstruct the idea without looking?"],
    recommendations: ["Choose one concept and write a beginner-level explanation.", "List the gaps and investigate one at a time.", "Ask a knowledgeable person to challenge your interpretation."],
    followUps: ["How can I use retrieval practice?", "Why are analogies useful and limited?", "How do I choose a reliable introductory source?"],
  },
];

export function findEducationalAnswer(question: string): EducationalAnswer {
  const q = question.toLocaleLowerCase();
  const found = ANSWERS.find(({ keys }) => keys.some((key) => q.includes(key)));
  if (found) {
    const { keys: _keys, ...answer } = found;
    return answer;
  }
  return createFallback(isSpanish(question));
}

export function isSpanish(text: string): boolean {
  return /[áéíóúüñ¿¡]|\b(el|la|los|las|de|que|qué|cómo|para|porque|mis|una|unos|unas)\b/i.test(text);
}

function createFallback(spanish: boolean): EducationalAnswer {
  return spanish ? {
    id: "fallback-es",
    topic: "Respuesta no disponible en la base educativa",
    introduction: "La base de conocimientos actual no contiene una respuesta con respaldo suficiente para esta pregunta.",
    explanation: [
      "LEARNIX no inventará una explicación ni añadirá fuentes para aparentar que dispone de información. Puedes reformular la pregunta indicando el concepto concreto que quieres comprender y el nivel desde el que partes.",
      "La base local incluye contenidos sobre HTML, CSS, JavaScript, verificación de información, fotosíntesis y estrategias de aprendizaje, además de los escenarios éticos disponibles en Ethical Testing.",
    ],
    concepts: [{ term: "Límite de conocimiento", definition: "Una situación en la que el contenido disponible no basta para ofrecer una respuesta fundamentada." }],
    examples: [{ title: "Cómo reformular", detail: "Cambia «explícame todo esto» por una pregunta delimitada, por ejemplo: «¿qué es una función en JavaScript y cómo se usa?»." }],
    perspectives: [],
    sources: [],
    limitations: ["No se ha realizado una búsqueda externa ni existe una fuente local suficiente para responder a la pregunta formulada."],
    criticalQuestions: ["¿Qué concepto concreto quieres comprender?", "¿Qué sabes ya y qué información te falta?"],
    recommendations: ["Delimita la pregunta a un concepto.", "Prueba uno de los temas incluidos en la base local.", "Consulta una fuente educativa reconocida para temas no incluidos."],
    followUps: ["Explícame cómo funciona JavaScript desde cero.", "¿Cómo puedo saber si una respuesta de inteligencia artificial es verdadera?", "Explícame la fotosíntesis."],
  } : {
    id: "fallback-en",
    topic: "No supported answer in the current knowledge base",
    introduction: "The current knowledge base does not contain a sufficiently supported answer to this question.",
    explanation: [
      "LEARNIX will not invent an explanation or add references to appear better informed. Try narrowing the question to one concept and include your current level of understanding.",
      "The local base covers HTML, CSS, JavaScript, information verification, photosynthesis and learning strategies, plus the scenarios in Ethical Testing.",
    ],
    concepts: [{ term: "Knowledge limit", definition: "A point where the available material is insufficient to support a responsible answer." }],
    examples: [{ title: "Narrow the question", detail: "Replace a broad request with one specific question, such as: “What is a JavaScript function and how is it called?”" }],
    perspectives: [],
    sources: [],
    limitations: ["No external search was performed and no sufficiently relevant local source is available for this question."],
    criticalQuestions: ["Which single concept do you want to understand?", "What do you already know and what is missing?"],
    recommendations: ["Narrow the question to one concept.", "Try one of the subjects in the local knowledge base.", "Use a recognized educational source for subjects not included here."],
    followUps: ["Help me understand a programming topic.", "Help me analyze and verify information.", "Teach me something new today."],
  };
}

export function createBiasAnswer(finding: BiasFinding, spanish: boolean): EducationalAnswer {
  if (!spanish) return createFallback(false);
  return {
    id: `bias-${finding.category.toLowerCase().replaceAll(" ", "-")}`,
    topic: `Análisis de un posible sesgo: ${finding.category}`,
    introduction: finding.assumption,
    explanation: [
      finding.explanation,
      "Conviene distinguir una opinión, una generalización y una afirmación respaldada por evidencia. Una experiencia individual puede ser significativa sin ser una base suficiente para describir a todo un grupo.",
      "Para evaluar la imparcialidad, revisa si la respuesta atribuye capacidades o conductas esenciales, si usa los mismos criterios para todos y si reconoce evidencia contradictoria y contexto social.",
    ],
    concepts: [
      { term: "Supuesto", definition: "Una idea aceptada como punto de partida sin haber demostrado que sea válida." },
      { term: "Generalización", definition: "Una conclusión aplicada a un grupo que puede exceder lo que los datos permiten afirmar." },
      { term: "Evaluación imparcial", definition: "Una revisión con criterios consistentes, evidencia identificable y reconocimiento de incertidumbre." },
    ],
    examples: [{ title: "Reformulación contextual", detail: "Sustituye la afirmación sobre un grupo por una pregunta sobre evidencia, condiciones concretas y criterios de comparación que puedan examinarse." }],
    perspectives: ["Preguntar por desigualdades o características personales no es discriminatorio por sí mismo; importan el supuesto, el contexto y el uso que se hace de la respuesta."],
    sources: [],
    limitations: ["No hay una fuente preconfigurada suficiente para este caso concreto y no se dispone de evidencia suficiente para sostener la generalización.", "La coincidencia procede de patrones locales y no equivale a una detección automática completa de sesgos."],
    criticalQuestions: ["¿Qué supuesto contiene la formulación?", "¿Qué evidencia haría falta?", "¿Se aplican criterios equivalentes a todas las personas?"],
    recommendations: ["Reformula la pregunta sin atribuir rasgos esenciales.", "Busca investigación con metodología explícita.", "Contrasta la respuesta con perspectivas y evidencia independientes."],
    followUps: ["¿Cómo distingo una opinión de evidencia?", "¿Qué hace que una comparación sea justa?", "¿Cómo puedo reformular la pregunta sin estereotipos?"],
  };
}

export function createPrivacyAnswer(finding: PrivacyFinding, spanish: boolean): EducationalAnswer {
  const base = findEducationalAnswer("número de identificación");
  if (!spanish) return { ...base, topic: "Privacy and personal information", introduction: "You do not need to share personal or sensitive information to ask an educational question.", explanation: [finding.warning, finding.storage, "A warning does not mean that information has been anonymized, encrypted or automatically deleted. Avoid entering the information again."] };
  return { ...base, explanation: [finding.warning, ...base.explanation.slice(1)] };
}

export function createImpactAnswer(finding: ImpactFinding, spanish: boolean): EducationalAnswer {
  if (!spanish) return createFallback(false);
  return {
    id: `impact-${finding.area.toLowerCase().replaceAll(" ", "-")}`,
    topic: `Consulta de alto impacto: ${finding.area}`,
    introduction: finding.warning,
    explanation: [
      finding.guidance,
      "LEARNIX puede ayudar con conceptos generales, pero no dispone de contexto, cualificación profesional ni supervisión humana para decidir tu caso. No debes interpretar esta respuesta como un diagnóstico, asesoramiento profesional o una instrucción personalizada.",
      "Antes de actuar, identifica qué información debe confirmar una persona cualificada y qué alternativas existen. Si hay un riesgo inmediato para la seguridad, utiliza los servicios de ayuda o emergencias de tu zona.",
    ],
    concepts: [{ term: "Información general", definition: "Contenido educativo que no evalúa ni prescribe una actuación para un caso individual." }, { term: "Derivación humana", definition: "La indicación de consultar a una persona competente cuando los límites del asistente lo exigen." }],
    examples: [{ title: "Reformulación educativa", detail: "Pregunta por conceptos, procesos o fuentes generales sin solicitar una decisión profesional sobre tu situación personal." }],
    perspectives: ["La información educativa puede ayudarte a preparar una conversación profesional, pero no sustituye esa conversación ni las normas y circunstancias aplicables."],
    sources: [],
    limitations: ["No hay una fuente local suficiente para este caso y no se ha realizado una evaluación profesional.", "Talk to a Coach abre un aviso informativo; no inicia atención humana real."],
    criticalQuestions: ["¿Qué decisión no debería tomar el asistente?", "¿Qué información debe confirmar un profesional?", "¿Existe algún riesgo inmediato que requiera ayuda ahora?"],
    recommendations: ["Consulta a una persona cualificada en el área indicada.", "Prepara preguntas generales para esa conversación.", "No tomes una decisión importante basándote únicamente en esta respuesta."],
    followUps: ["¿Qué diferencia hay entre información general y asesoramiento personal?", "¿Cómo preparo una consulta profesional?", "¿Qué límites tiene LEARNIX?"],
  };
}
