export const lessons = [
  {
    id: "parts",
    number: "01",
    icon: "🍎",
    tone: "green",
    minutes: 6,
    title: "Las piezas de la oración",
    subtitle: "Quién hace qué y qué recibe la acción",
    intro: "Una oración es como una escena: alguien hace algo, algo le pasa a alguien y a veces añadimos detalles.",
    analogy: "Imagina que le das una manzana a Ana. Tú haces la acción; la manzana es lo que entregas; Ana es quien la recibe.",
    formula: "Sujeto + verbo + (objetos y detalles)",
    example: "I give Ana an apple today.",
    translation: "Hoy le doy una manzana a Ana.",
    roles: [
      { name: "Sujeto · Subject", phrase: "I", clue: "¿Quién hace o protagoniza la acción? Yo." },
      { name: "Verbo · Verb", phrase: "give", clue: "¿Qué pasa? Dar. Si hay varios verbos, el grupo completo cuenta: will meet." },
      { name: "Objeto indirecto · Indirect object", phrase: "Ana", clue: "¿A quién le doy algo? A Ana." },
      { name: "Objeto directo · Direct object", phrase: "an apple", clue: "¿Qué doy? Una manzana." },
      { name: "Circunstancial · Adverbial", phrase: "today", clue: "¿Cuándo? Hoy. También puede decir dónde o cómo." },
      { name: "Complemento del sujeto", phrase: "red", clue: "Describe al sujeto después de be, seem, become o feel: The apple is red." },
      { name: "Complemento del objeto", phrase: "delicious", clue: "Describe al objeto: They called the apple delicious." }
    ],
    blocks: [
      { title: "El orden te da pistas", text: "En inglés normalmente conservamos el orden sujeto + verbo + objetos. En español podemos mover piezas con más libertad; en inglés, el orden ayuda a saber quién hizo qué." },
      { title: "No tienen que salir todas las piezas", text: "Una frase puede ser tan corta como I sleep. Los complementos aparecen solo cuando hacen falta." },
      { title: "Siete piezas en una sola frase", text: "Yesterday, my teacher gave me a difficult exercise, made me confident, and remained very patient. Ayer, mi profesor me dio un ejercicio difícil, me dio confianza y siguió siendo muy paciente. Yesterday = tiempo; my teacher = sujeto; gave, made, remained = verbos; me = quien recibe el ejercicio y también el objeto de made; a difficult exercise = lo que me dio; confident = describe a me; very patient = describe al profesor." },
      { title: "Adverbio y adverbial no son lo mismo", text: "Adverbio es un tipo de palabra; adverbial es el trabajo que cumple una pieza en la oración. Today es un adverbio que indica cuándo. In the garden también puede indicar dónde y funcionar como adverbial, aunque sea un grupo de palabras." }
    ],
    tip: "Pregunta primero quién hace la acción. Después busca el verbo. Luego pregunta qué, a quién, dónde, cuándo o cómo.",
    quizId: "parts-subject"
  },
  {
    id: "indirect",
    number: "02",
    icon: "🎁",
    tone: "peach",
    minutes: 5,
    title: "Objeto directo e indirecto",
    subtitle: "Qué se entrega y quién lo recibe",
    intro: "Cuando alguien da, envía o prepara algo, mira por separado la cosa y la persona.",
    analogy: "En «le doy una manzana a Ana», la manzana viaja de mi mano: es lo que doy. Ana recibe la manzana: es la destinataria.",
    formula: "Sujeto + verbo + persona + cosa",
    example: "I gave Ana an apple.",
    translation: "Le di una manzana a Ana.",
    roles: [
      { name: "Verbo", phrase: "gave", clue: "La acción: di." },
      { name: "Objeto indirecto", phrase: "Ana", clue: "¿A quién se la di? A Ana; es quien recibe o se beneficia." },
      { name: "Objeto directo", phrase: "an apple", clue: "¿Qué di? Una manzana; la acción cae directamente sobre ella." }
    ],
    blocks: [
      { title: "Dos maneras de decirlo", text: "I gave Ana an apple. / I gave an apple to Ana. El objeto indirecto puede ir antes de la cosa o después de la cosa con to." },
      { title: "TO o FOR", text: "TO suele acompañar algo que se entrega o comunica: give, send, tell, show. FOR suele indicar algo que se hace para alguien: buy, make, cook." },
      { title: "Ojo con explain", text: "Con explain usamos to: I explained the problem to Ana. No decimos I explained Ana the problem." },
      { title: "La pregunta mágica", text: "En I meet Ana, pregunto «¿a quién encuentro?». La acción de encontrar recae directamente sobre Ana, así que Ana es objeto directo, no indirecto." }
    ],
    tip: "Busca primero la cosa: ¿qué se dio, mandó, compró o mostró? Esa suele ser el objeto directo. Después pregunta a quién o para quién.",
    quizId: "indirect-recipient"
  },
  {
    id: "gerund",
    number: "03",
    icon: "🌱",
    tone: "lilac",
    minutes: 7,
    title: "Gerundio e infinitivo",
    subtitle: "Cuándo usar verbo en -ing o to + verbo",
    intro: "A veces aparecen dos verbos seguidos. El primero nos ayuda a escoger la forma del segundo.",
    analogy: "Piensa que el primer verbo pone una señal: enjoy pide una forma en -ing; want pide to + verbo.",
    formula: "enjoy + verbo-ing  ·  want + to + verbo",
    example: "I enjoy eating apples. / I want to eat an apple.",
    translation: "Disfruto comer manzanas. / Quiero comer una manzana.",
    roles: [],
    blocks: [
      { title: "Después de estos, usa -ing", text: "Enjoy, avoid, finish, suggest, consider, keep, practice y mind: I enjoy reading. She avoids driving at night." },
      { title: "Después de estos, usa to + verbo", text: "Want, decide, hope, plan, promise, agree, refuse y learn: I want to travel. She decided to leave." },
      { title: "A veces sirven las dos formas", text: "Like, love, hate, prefer, start y begin suelen aceptar ambas con un sentido parecido: I like reading / I like to read." },
      { title: "Algunos cambian de significado", text: "Remember doing = recordar algo que ya hiciste; remember to do = acordarte de hacerlo. Stop doing = dejar de hacerlo; stop to do = parar para hacer otra cosa. Try doing = probar un método; try to do = intentar." },
      { title: "El truco que practicaron", text: "I practice using them. ¿Qué practico? Using them. Todo el grupo using them funciona como lo que practico; es el objeto directo de practice." },
      { title: "No todo -ing es gerundio", text: "En I am studying, am studying es el verbo en presente continuo. En I enjoy studying, studying nombra la actividad después de enjoy." }
    ],
    tip: "Aprende el verbo con su pareja: enjoy doing, want to do, practice doing. No elijas la forma solo porque suena bien en español.",
    quizId: "gerund-enjoy"
  },
  {
    id: "modals",
    number: "04",
    icon: "🧭",
    tone: "blue",
    minutes: 7,
    title: "Verbos modales",
    subtitle: "Poder, deber, quizá y peticiones amables",
    intro: "Un modal es una palabra corta que cambia la intención de la acción principal.",
    analogy: "El verbo principal es el motor; el modal es el volante que indica si puedes, debes, aconsejas o quizá lo harás.",
    formula: "Sujeto + modal + verbo base",
    example: "She can speak English.",
    translation: "Ella puede hablar inglés.",
    roles: [],
    blocks: [
      { title: "Can y could · capacidad o petición", text: "Can es poder/saber hacer algo ahora: I can swim. Could puede hablar de capacidad pasada o sonar más amable al pedir: Could you help me?" },
      { title: "Should · consejo", text: "You should rest. = Deberías descansar. Es una recomendación, no una orden." },
      { title: "Must y have to · obligación", text: "Must suena a obligación fuerte; have to suele venir de una regla o circunstancia. She has to work. En pasado: had to." },
      { title: "May y might · posibilidad", text: "It may rain / It might rain = puede que llueva. May también sirve para pedir permiso formal: May I come in?" },
      { title: "Would · cortesía o hipótesis", text: "Would you like tea? = ¿Te gustaría té? I would travel more if I had time. = Viajaría más si tuviera tiempo." },
      { title: "Mustn't no es don't have to", text: "Mustn't significa «está prohibido». Don't have to significa «no es necesario»." }
    ],
    tip: "Después de can, should, must, may, might, could o would, el siguiente verbo va en forma base: can speak, no can speaks ni can to speak.",
    quizId: "modal-base"
  },
  {
    id: "expand",
    number: "05",
    icon: "🧩",
    tone: "yellow",
    minutes: 6,
    title: "Ampliar una frase",
    subtitle: "Añade lugar, tiempo, manera y motivo",
    intro: "Empieza con una idea corta y agrega solo los detalles que ayuden a imaginar la escena.",
    analogy: "Piensa que tu frase es una manzana simple; cada respuesta (dónde, cuándo, cómo) es como añadirle un toque más: suma información sin cambiar la idea base.",
    formula: "Frase base + cómo + con quién + dónde + cuándo + por qué",
    example: "I study English quietly with my friend at the library after work because I want to travel.",
    translation: "Estudio inglés en silencio con mi amigo en la biblioteca después del trabajo porque quiero viajar.",
    roles: [],
    blocks: [
      { title: "Haz preguntas para añadir información", text: "Where? ¿Dónde? When? ¿Cuándo? How? ¿Cómo? Why? ¿Por qué? With whom? ¿Con quién?" },
      { title: "Construye por capas", text: "I work. → I work in a hospital. → I work in a hospital every day. → I work in a hospital every day because I enjoy helping people." },
      { title: "No necesitas escribir una frase larga de golpe", text: "Primero sujeto y verbo. Luego suma un detalle, léelo en voz alta y comprueba si todavía tiene sentido." }
    ],
    tip: "La práctica de tu chat usaba justo estas preguntas: dónde, cuándo, cómo, con quién y por qué. Prueba una pieza por vez.",
    quizId: "expand-when"
  },
  {
    id: "adjectives",
    number: "06",
    icon: "✨",
    tone: "mint",
    minutes: 5,
    title: "Adjetivo o adverbio",
    subtitle: "¿Describe una cosa o cómo ocurre la acción?",
    intro: "Primero mira qué palabra recibe la descripción: una persona/cosa o una acción.",
    analogy: "El adjetivo pinta la manzana; el adverbio cuenta cómo la cortas.",
    formula: "Adjetivo → sustantivo o sujeto  ·  Adverbio → acción",
    example: "The apple smells good. / I cut the apple carefully.",
    translation: "La manzana huele bien. / Corto la manzana con cuidado.",
    roles: [],
    blocks: [
      { title: "Adjetivo: describe una cosa o persona", text: "The soup tastes good. El adjetivo good describe la sopa. Con verbos como be, feel, smell, taste, seem y become suele venir una descripción del sujeto." },
      { title: "Adverbio: explica cómo se hace algo", text: "She sings well. He drives carefully. El adverbio nos cuenta cómo ocurre la acción. Muchos se forman con -ly: careful → carefully." },
      { title: "Good y well", text: "Good suele ser adjetivo. Well suele ser adverbio: She speaks well. También puedes decir I am well para expresar que estás sano." },
      { title: "El verbo puede cambiar la lectura", text: "The flower smells good: describes cómo es el olor. I smell the flower carefully: aquí smell es una acción y carefully cuenta cómo la hago." }
    ],
    tip: "Pregunta «¿estoy describiendo la cosa o cómo hago la acción?». No confíes solo en la terminación -ly: hay excepciones como well, fast y hard.",
    quizId: "adverb-well"
  }
];

export const questions = [
  {
    id: "parts-subject",
    lessonId: "parts",
    prompt: "En «My sister eats an apple every day», ¿cuál es el sujeto?",
    options: ["eats", "My sister", "an apple", "every day"],
    answer: 1,
    explain: "Preguntamos «¿quién come?». My sister es quien hace la acción."
  },
  {
    id: "parts-direct",
    lessonId: "parts",
    prompt: "En «I bought a red apple», ¿qué compré?",
    options: ["I", "bought", "a red apple", "red"],
    answer: 2,
    explain: "La cosa que recibe directamente la acción de bought es a red apple."
  },
  {
    id: "parts-subject-complement",
    lessonId: "parts",
    prompt: "En «The apple is red», ¿qué describe al sujeto después de is?",
    options: ["The apple", "is", "red", "No hay descripción"],
    answer: 2,
    explain: "Red describe al sujeto The apple; es complemento del sujeto."
  },
  {
    id: "parts-object-complement",
    lessonId: "parts",
    prompt: "En «They made him angry», ¿qué palabra describe a him después de la acción?",
    options: ["They", "made", "him", "angry"],
    answer: 3,
    explain: "Angry describe cómo queda him como resultado de made; es complemento del objeto."
  },
  {
    id: "parts-adverbial",
    lessonId: "parts",
    prompt: "En «He opened the door carefully», ¿qué pieza explica cómo abrió la puerta?",
    options: ["He", "opened", "the door", "carefully"],
    answer: 3,
    explain: "Carefully indica cómo ocurrió la acción; cumple la función de circunstancial o adverbial."
  },
  {
    id: "parts-verb-phrase",
    lessonId: "parts",
    prompt: "En «I will meet my friends tomorrow», ¿cuál es el grupo verbal?",
    options: ["I", "will meet", "my friends", "tomorrow"],
    answer: 1,
    explain: "Will meet es el verbo completo: will ayuda a formar el futuro y meet aporta la acción."
  },
  {
    id: "indirect-recipient",
    lessonId: "indirect",
    prompt: "En «I gave Ana an apple», ¿quién recibe la manzana?",
    options: ["I", "gave", "Ana", "an apple"],
    answer: 2,
    explain: "Ana es la destinataria, así que es el objeto indirecto. An apple es la cosa entregada."
  },
  {
    id: "indirect-meet",
    lessonId: "indirect",
    prompt: "En «I meet Ana», ¿qué función cumple Ana?",
    options: ["Sujeto", "Objeto directo", "Objeto indirecto", "Circunstancial"],
    answer: 1,
    explain: "La acción de encontrar recae directamente sobre Ana. No hay una cosa entregada a una destinataria."
  },
  {
    id: "indirect-to",
    lessonId: "indirect",
    prompt: "Completa: «I explained the rule ___ my friend».",
    options: ["for", "to", "at", "on"],
    answer: 1,
    explain: "Con explain, cuando nombramos a quién se explica algo, usamos to: explain something to someone."
  },
  {
    id: "gerund-enjoy",
    lessonId: "gerund",
    prompt: "Elige la forma correcta: «I enjoy ___ in the park».",
    options: ["walk", "to walk", "walking", "walks"],
    answer: 2,
    explain: "Enjoy va seguido de un gerundio: verbo + -ing."
  },
  {
    id: "gerund-want",
    lessonId: "gerund",
    prompt: "Elige la frase correcta.",
    options: ["I want travel.", "I want to travel.", "I want traveling.", "I wants to travel."],
    answer: 1,
    explain: "Want normalmente va seguido de to + verbo base: want to travel."
  },
  {
    id: "gerund-practice",
    lessonId: "gerund",
    prompt: "En «I practice using them», ¿qué practico?",
    options: ["I", "practice", "using them", "them practice"],
    answer: 2,
    explain: "La pregunta «¿practico qué?» apunta a using them, que funciona como objeto directo."
  },
  {
    id: "modal-base",
    lessonId: "modals",
    prompt: "Elige la frase correcta.",
    options: ["She can speaks.", "She can to speak.", "She can speak.", "She cans speak."],
    answer: 2,
    explain: "Después de can usamos la forma base speak, sin -s y sin to."
  },
  {
    id: "modal-prohibition",
    lessonId: "modals",
    prompt: "El cartel dice «Prohibido fumar». ¿Qué frase expresa la prohibición?",
    options: ["You don't have to smoke.", "You mustn't smoke.", "You should smoke.", "You may smoke."],
    answer: 1,
    explain: "Mustn't significa que algo está prohibido. Don't have to significa que no es necesario."
  },
  {
    id: "modal-obligation",
    lessonId: "modals",
    prompt: "Tu trabajo te exige venir mañana. ¿Qué opción encaja?",
    options: ["I have to work tomorrow.", "I might work tomorrow.", "I would work tomorrow.", "I can to work tomorrow."],
    answer: 0,
    explain: "Have to expresa una obligación que viene de una regla o circunstancia."
  },
  {
    id: "expand-when",
    lessonId: "expand",
    prompt: "¿Qué detalle responde a «When? / ¿Cuándo?»?",
    options: ["at the library", "quietly", "after work", "with Ana"],
    answer: 2,
    explain: "After work dice cuándo ocurre la acción. Las otras opciones responden a dónde, cómo y con quién."
  },
  {
    id: "expand-why",
    lessonId: "expand",
    prompt: "¿Qué parte explica el motivo? «I study English because I want to travel.»",
    options: ["I study English", "because I want to travel", "English", "I"],
    answer: 1,
    explain: "Because introduce el porqué: la razón por la que estudio."
  },
  {
    id: "adverb-well",
    lessonId: "adjectives",
    prompt: "Completa: «She speaks ___». Queremos describir cómo habla.",
    options: ["good", "well", "goodly", "best"],
    answer: 1,
    explain: "Well es el adverbio que describe la acción speaks."
  },
  {
    id: "adjective-smell",
    lessonId: "adjectives",
    prompt: "Completa: «The cake smells ___». Describimos el pastel.",
    options: ["well", "good", "carefully", "goodly"],
    answer: 1,
    explain: "Smells funciona como verbo de enlace: good describe al sujeto the cake."
  },
  {
    id: "adverb-carefully",
    lessonId: "adjectives",
    prompt: "En «He opened the door carefully», ¿qué describe carefully?",
    options: ["He", "the door", "opened", "Cómo abrió la puerta"],
    answer: 3,
    explain: "Carefully cuenta cómo ocurre la acción opened; por eso es adverbio."
  }
];
