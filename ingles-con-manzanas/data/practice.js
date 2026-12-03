import { questions } from "./lessons.js";

function choice(id, prompt, answer, alternatives, hint, explain, fromChat = false) {
  const options = [...alternatives];
  const answerIndex = id.length % (options.length + 1);
  options.splice(answerIndex, 0, answer);
  return { id, prompt, options, answer: answerIndex, hint, explain, fromChat, type: "choice" };
}

function write(id, prompt, answers, hint, explain, fromChat = false) {
  return { id, prompt, answers, hint, explain, fromChat, type: "write" };
}

function order(id, prompt, words, hint, explain, fromChat = false) {
  return { id, prompt, words, hint, explain, fromChat, type: "order" };
}

function listen(id, audio, answers, hint, explain, fromChat = false) {
  return { ...write(id, "Escucha y escribe la frase en inglés.", answers, hint, explain, fromChat), type: "listen", audio };
}

const byLesson = {
  parts: [
    choice("parts-exam-chat", "En «The students found the exam extremely difficult», ¿qué grupo describe el examen?", "extremely difficult", ["the exam", "extremely", "The students"], "Busca la descripción completa, incluido el intensificador.", "Difficult describe el examen y extremely refuerza ese adjetivo. Las dos palabras forman el complemento del objeto.", true),
    write("parts-future-chat", "Escribe el grupo verbal de «I will meet my friends tomorrow».", ["will meet"], "Incluye la palabra que marca el futuro.", "Will forma el futuro y meet dice qué pasa. Juntos son el grupo verbal.", true),
    write("parts-living-chat", "Escribe el grupo verbal completo de «My parents have been living in Madrid».", ["have been living"], "Hay tres palabras y dos de ellas son auxiliares.", "Have y been acompañan a living. In Madrid indica lugar.", true),
    choice("parts-movie-chat", "En «The movie made everyone feel emotional», ¿quién se siente emocionado?", "everyone", ["the movie", "made", "emotional"], "Busca quién experimenta la emoción.", "Everyone es el objeto de made. Feel emotional explica lo que hizo sentir la película a esas personas.", true),
    choice("parts-place-chat", "En «The children are playing happily in the garden», ¿qué bloque indica el lugar?", "in the garden", ["happily", "are playing", "The children"], "Pregunta «¿dónde juegan?».", "In the garden funciona como circunstancial de lugar. Happily indica cómo juegan.", true),
    order("parts-order-give", "Ordena: «Hoy le doy una manzana a Ana». Coloca «hoy» al final.", ["I", "give", "Ana", "an apple", "today"], "Empieza con sujeto y verbo. Después pon la persona y la cosa.", "I es el sujeto, give el verbo, Ana la destinataria, an apple lo que doy y today el momento."),
    choice("parts-doctor-role", "En «The little girl became a successful doctor», ¿qué identifica a la niña?", "a successful doctor", ["The little girl", "became", "successful"], "Incluye el grupo completo que sigue a became.", "A successful doctor es un complemento del sujeto. Dice qué llegó a ser la niña."),
    listen("parts-audio-apple", "The apple is red.", ["the apple is red"], "Oirás una manzana y su color.", "The apple es el sujeto y red lo describe después de is."),
    choice("parts-expert-chat", "Completa «She is ___ expert».", "an", ["a", "the an", "sin artículo"], "Escucha el primer sonido de expert.", "Expert empieza con sonido de vocal. Usamos an expert. En cambio, a university empieza con sonido consonántico, como «y».", true)
  ],
  indirect: [
    choice("indirect-many-people", "En «She sent her friends a message», ¿quién recibe algo?", "her friends", ["She", "a message", "sent"], "¿Quién termina con el mensaje?", "Her friends son los destinatarios. El objeto indirecto puede referirse a varias personas.", true),
    write("indirect-meet-chat", "Escribe el objeto directo de «I will meet my friends at the shopping mall tomorrow».", ["my friends"], "¿A quién me encontraré?", "My friends recibe directamente la acción de meet. El lugar y el momento son otras piezas.", true),
    write("indirect-cook-for", "Completa con una palabra: «I cooked dinner ___ my family».", ["for"], "¿La cena se envía o se prepara para alguien?", "For señala que cocinaste para beneficiar a tu familia."),
    write("indirect-send-to", "Completa con una palabra: «She sent a message ___ her mother».", ["to"], "Imagina el mensaje viajando hasta su destinataria.", "To indica quién recibe el mensaje."),
    order("indirect-order-explain", "Ordena: «Le expliqué la regla a mi amigo».", ["I", "explained", "the rule", "to", "my friend"], "Después de explained pon la cosa y después to + persona.", "Explain the rule to my friend sigue el patrón explain + cosa + to + persona."),
    order("indirect-order-buy", "Ordena: «Le compré un café a mi amigo». Pon primero la cosa y luego for + persona.", ["I", "bought", "a coffee", "for", "my friend"], "La cosa es a coffee. My friend viene después de for.", "Buy something for someone indica a quién va destinado lo que compras."),
    choice("indirect-coffee-thing", "En «They offered us some coffee», ¿qué ofrecieron?", "some coffee", ["us", "offered", "They"], "Busca la cosa ofrecida.", "Some coffee es el objeto directo. Us indica quién recibe la oferta."),
    listen("indirect-audio-coffee", "I bought you a coffee.", ["i bought you a coffee"], "Empieza con I bought. ¿Para quién fue?", "You es la persona beneficiada y a coffee es lo que compré."),
    choice("indirect-describe-rule", "¿Cómo dices «Le describí el lugar»?", "I described the place to her.", ["I described her the place.", "I described the place at her.", "I described to her the place to."], "Describe sigue un patrón parecido a explain.", "Usamos describe + la cosa + to + la persona.")
  ],
  gerund: [
    write("gerund-practice-chat", "Completa con una palabra: «I practice ___ them» (use).", ["using"], "Practice pide -ing. Use pierde la e antes de añadir -ing.", "Se escribe using. Using them completo nombra lo que practicas.", true),
    order("gerund-improve-chat", "Ordena: «Quiero mejorar mi inglés».", ["I", "want", "to improve", "my English"], "Want pide to + verbo e improve lleva directamente lo que mejoras.", "I want to improve my English. English siempre lleva mayúscula.", true),
    write("gerund-enjoy-football", "Completa «I enjoy ___ football» con play.", ["playing"], "Enjoy pide una forma en -ing.", "Enjoy playing es la forma que corrigieron en el chat.", true),
    write("gerund-plan-study", "Completa «We plan ___ tonight» con study.", ["to study"], "Plan pertenece al grupo de want, hope y decide.", "Plan to study lleva to + verbo base."),
    choice("gerund-remember-past", "Tienes el recuerdo de haber cerrado la puerta. ¿Qué dices?", "I remember locking the door.", ["I remember to lock the door.", "I remember lock the door.", "I stopped to lock the door."], "La acción ya pasó y ahora la recuerdas.", "Remember + -ing evoca algo que hiciste. Remember to lock significa acordarte de cerrar."),
    choice("gerund-stop-goal", "Dejaste de caminar para tomar agua. ¿Qué dices?", "I stopped to drink some water.", ["I stopped drinking water.", "I stopped drink some water.", "I finished to drink water."], "Beber agua es el motivo por el que te detuviste.", "Stop to drink significa detenerte para beber. Stop drinking significa dejar de beber."),
    choice("gerund-try-method", "Aconsejas probar el método de reiniciar un teléfono. ¿Qué encaja?", "Try restarting your phone.", ["Try restart your phone.", "Enjoy to restart your phone.", "Remember restarted your phone."], "Para sugerir un método, prueba try + -ing.", "Try restarting sugiere que pruebes ese método para resolver el problema."),
    choice("gerund-continuous-check", "¿En qué frase la forma en -ing forma parte del presente continuo?", "I am studying now.", ["I enjoy studying.", "I practice speaking.", "I finished reading."], "Busca una forma de be antes del verbo en -ing.", "Am studying forma el presente continuo. En los otros ejemplos el grupo en -ing va después de otro verbo."),
    listen("gerund-listen-reading", "She enjoys reading.", ["she enjoys reading"], "Escucha la -s del primer verbo y la terminación del segundo.", "She enjoys lleva -s. Enjoys va seguido de reading."),
    choice("gerund-both-like", "¿Qué dos formas aceptamos con like para este ejemplo?", "I like reading. / I like to read.", ["I like read. / I like reading.", "I like to reading. / I like read.", "I like reads. / I like to reading."], "Like admite -ing y to + verbo base.", "Ambas se pueden usar para decir que te gusta leer.")
  ],
  modals: [
    order("modals-order-request", "Ordena la petición cortés «¿Podrías abrir la ventana, por favor?».", ["Could", "you", "open", "the window", "please"], "En una pregunta empieza por el modal.", "Could + sujeto + verbo base es el orden de la pregunta."),
    write("modals-write-advice", "Completa con el modal de consejo: «You ___ rest».", ["should"], "Piensa en «deberías» como recomendación.", "Should da un consejo. Rest queda en forma base."),
    write("modals-past-obligation", "Completa «I ___ work yesterday» con el pasado de have to.", ["had to"], "Yesterday indica que la obligación ya pasó.", "Have to y has to se convierten en had to en pasado."),
    write("modals-she-obligation", "Completa «She ___ wear a uniform» con la forma de have to para she.", ["has to"], "Con she, have cambia.", "En presente decimos she has to wear."),
    choice("modals-permission-formal", "¿Cuál es una forma formal de pedir permiso para entrar?", "May I come in?", ["I should come in.", "Must you come in?", "Do I may come in?"], "La frase es una pregunta y empieza por may.", "May I come in? es una forma formal de preguntar «¿puedo pasar?»."),
    choice("modals-optional-class", "Mañana la asistencia es opcional. ¿Qué dices?", "You don't have to come tomorrow.", ["You mustn't come tomorrow.", "You can't come tomorrow.", "You have to come tomorrow."], "Quien escucha es libre de decidir.", "Don't have to indica que no es necesario. Mustn't indica que está prohibido."),
    choice("modals-possible-rain", "Elige la frase que dice que tal vez llueva.", "It might rain.", ["It must rain.", "It rains every day.", "It might to rain."], "Usa el modal de posibilidad más el verbo base.", "Might rain expresa una posibilidad."),
    write("modals-imaginary-trip", "Completa «I ___ travel more if I had time».", ["would"], "En español dirías «viajaría».", "Would travel expresa el resultado imaginario condicionado por if I had time."),
    listen("modals-listen-ability", "She can speak English.", ["she can speak english"], "Escucharás una habilidad. La última palabra es English.", "Can va seguido de speak, la forma base."),
    choice("modals-could-child", "¿Qué frase expresa habilidad en la infancia?", "I could swim when I was five.", ["I can swim right now.", "I should swim tomorrow.", "I might swim later."], "Busca could y una referencia al pasado.", "En ese contexto, could indica que ya sabías nadar a esa edad.")
  ],
  expand: [
    write("expand-duration-chat", "Completa: «I will stay in Spain ___ two weeks» (durante dos semanas).", ["for"], "Two weeks mide cuánto dura la estancia.", "For two weeks indica duración.", true),
    choice("expand-next-year-chat", "¿Cómo dices «Viajaré a España el año que viene»?", "I will travel to Spain next year.", ["I will travel to Spain for next year.", "I will travel to Spain to next year.", "I will travel for Spain next year."], "Usa to para el destino. Next year funciona por sí solo.", "Next year dice cuándo. To Spain dice adónde.", true),
    write("expand-within-chat", "Completa con una palabra: «I will buy a laptop ___ three months» (antes de que pasen tres meses).", ["within"], "Piensa en un plazo máximo.", "Within three months permite comprarlo en cualquier momento antes de que termine el plazo.", true),
    order("expand-library-order", "Ordena «Estudio inglés en la biblioteca después del trabajo». Pon el lugar antes del momento.", ["I", "study", "English", "at the library", "after work"], "Primero la idea base. Luego responde «¿dónde?» y «¿cuándo?».", "At the library es el lugar y after work es el momento."),
    order("expand-why-order", "Ordena «Trabajo en casa porque me gusta la tranquilidad».", ["I", "work", "at home", "because", "I like the quiet"], "Because une la acción con una razón completa.", "I work at home da la acción y el lugar. Because I like the quiet añade el motivo."),
    choice("expand-who-detail", "¿Qué añadido responde «¿con quién?»?", "with my friends", ["at the cinema", "on Saturday", "very quietly"], "Busca la pieza que nombra a otras personas.", "With my friends indica compañía."),
    write("expand-day-monday", "Completa «I study ___ Monday» con la preposición del día.", ["on"], "Usa on con un día de la semana.", "On Monday indica el día. Si dices next Monday, omite la preposición."),
    choice("expand-time-start", "¿Cuál amplía «I work» con un lugar y un motivo?", "I work at home because my office is closed.", ["I work after lunch.", "I work at home quietly.", "I work with Ana on Mondays."], "Busca una ubicación y una parte que empiece con because.", "At home indica lugar y because my office is closed explica el motivo."),
    listen("expand-listen-work", "I study English after work.", ["i study english after work"], "Escucha cuándo estudio inglés.", "After work indica cuándo sucede la acción."),
    choice("expand-time-spend", "¿Cuál dice «Paso dos horas estudiando»?", "I spend two hours studying.", ["I spend two hours to studying.", "I spend on two hours study.", "I spend two hours study."], "En este caso la actividad va en -ing después del tiempo.", "Spend + tiempo + verbo-ing explica qué haces durante ese tiempo.", true)
  ],
  adjectives: [
    write("adjectives-exam-chat", "Completa con good o well: «You did ___ in the exam».", ["well"], "¿Qué se describe, you o cómo te fue en el examen?", "Well cuenta cómo te fue en el examen. You es el sujeto y did es el verbo.", true),
    write("adjectives-tastes-chat", "Completa con good o well: «The food tastes ___».", ["good"], "La palabra que falta describe el sabor de la comida.", "Good describe al sujeto the food a través del verbo de enlace tastes.", true),
    write("adjectives-soft-chat", "Completa con soft o carefully: «The fabric feels ___».", ["soft"], "Estás describiendo la textura de la tela.", "Soft es un adjetivo que describe fabric.", true),
    write("adjectives-touch-chat", "Completa con soft o carefully: «She felt the fabric ___».", ["carefully"], "Aquí felt significa que ella tocó la tela.", "Carefully indica cómo la tocó.", true),
    order("adjectives-black-dogs-chat", "Ordena: «Veo dos perros negros».", ["I", "see", "two", "black", "dogs"], "En inglés el color va antes del nombre y queda igual en plural.", "Two black dogs. Dogs lleva el plural; black conserva su forma.", true),
    choice("adjectives-good-smell", "¿En qué frase smells enlaza el sujeto con una descripción?", "The flower smells good.", ["She smells the flower carefully.", "She bought a flower.", "He speaks clearly."], "Busca la frase que nos diga algo sobre la flor misma.", "The flower smells good describe cómo huele la flor. Si alguien la huele, es una acción."),
    choice("adjectives-adverbial-place", "¿Qué pieza está formada por varias palabras y dice dónde juegan?", "in the garden", ["happily", "play", "they"], "Imagina la respuesta a «¿dónde?».", "In the garden es un grupo con preposición que funciona como circunstancial de lugar.", true),
    write("adjectives-fluency", "Cambia fluent para completar «She speaks English ___».", ["fluently"], "Lo que falta describe cómo habla. Añade -ly.", "Fluently indica la manera en que habla.", true),
    choice("adjectives-hard-meaning", "¿Cómo dices «Él trabaja mucho»?", "He works hard.", ["He hardly works.", "He works hardly.", "He works hardily."], "Hard funciona como adverbio. Hardly significa otra cosa.", "Works hard es trabajar mucho o con esfuerzo. Hardly works es que casi no trabaja."),
    listen("adjectives-listen-idea", "Your idea sounds great.", ["your idea sounds great"], "Estás oyendo una descripción de una idea.", "Great describe your idea. Sounds es un verbo de enlace en este ejemplo.", true)
  ]
};

const earlierExercises = questions.map((question) => ({ ...question, type: "choice" }));
export const practiceByLesson = Object.fromEntries(
  Object.entries(byLesson).map(([lessonId, added]) => [
    lessonId,
    [...earlierExercises.filter((item) => item.lessonId === lessonId), ...added.map((item) => ({ ...item, lessonId }))]
  ])
);

export const exercises = Object.values(practiceByLesson).flat();
