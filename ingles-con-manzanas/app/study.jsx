"use client";

import { useState } from "react";
import { lessons } from "../data/lessons";
import { exercises, practiceByLesson } from "../data/practice";
import { studyNotes } from "../data/study-notes";

const exerciseLabels = {
  choice: "Elige la respuesta",
  write: "Escribe en inglés",
  order: "Ordena las piezas",
  listen: "Escucha y escribe"
};

function normalize(answer) {
  return answer.toLowerCase().trim().replace(/[‘’]/g, "'").replace(/[.!?;,]+$/g, "").trim().replace(/\s+/g, " ");
}

function shuffleWords(words) {
  // Keep the order stable across server rendering and hydration.
  const shuffled = words.map((word, index) => ({ word, index }));
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swap = (words[index].length + index * 3) % (index + 1);
    [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
  }
  if (shuffled.every((piece, index) => piece.word === words[index])) shuffled.push(shuffled.shift());
  return shuffled;
}

function Exercise({ exercise, onResult, speak, onNext, last }) {
  const [written, setWritten] = useState("");
  const [chosen, setChosen] = useState(null);
  const [ordered, setOrdered] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const { type } = exercise;
  const finished = feedback === "correct" || feedback === "revealed";
  const correctAnswer = type === "choice" ? exercise.options[exercise.answer]
    : type === "order" ? exercise.words.join(" ") : exercise.answers[0];
  const hint = exercise.hint || "Lee otra vez qué pide la pregunta y busca esa pieza en la oración.";

  function checkAnswer(event) {
    event.preventDefault();
    if (finished || !canCheck) return;
    let correct;
    if (type === "choice") correct = chosen === exercise.answer;
    else if (type === "order") correct = ordered.every((piece, index) => piece.word === exercise.words[index]);
    else correct = exercise.answers.some((answer) => normalize(answer) === normalize(written));
    setFeedback(correct ? "correct" : "incorrect");
    onResult(exercise.id, correct);
  }

  function reveal() {
    setFeedback("revealed");
    onResult(exercise.id, false);
  }

  const canCheck = type === "choice" ? chosen !== null
    : type === "order" ? ordered.length === exercise.words.length : written.trim().length > 0;

  return (
    <form className="quiz-card exercise-card" onSubmit={checkAnswer}>
      <div className="exercise-label">
        <span>{exerciseLabels[type]}</span>
        {exercise.fromChat && <span className="chat-label">Del chat</span>}
      </div>
      <h3 className="quiz-prompt">{exercise.prompt}</h3>
      {type === "listen" && (
        <div className="exercise-audio">
          <button type="button" className="sound-button" onClick={() => setAudioUnavailable(!speak(exercise.audio))}>🔊 Escuchar</button>
          <button type="button" className="sound-button" onClick={() => setAudioUnavailable(!speak(exercise.audio, 0.65))}>Más despacio</button>
          {audioUnavailable && <p role="status">Este navegador no tiene voz disponible. Puedes ver la respuesta o pasar al siguiente ejercicio.</p>}
        </div>
      )}
      {type === "choice" && (
        <div className="answer-list" role="group" aria-label="Respuestas">
          {exercise.options.map((option, index) => (
            <button type="button" key={option} disabled={finished} aria-pressed={chosen === index}
              className={"answer-option" + (chosen === index ? " answer-selected" : "") + (finished && index === exercise.answer ? " answer-right" : "")}
              onClick={() => setChosen(index)}>
              <span className="answer-letter" aria-hidden="true">{String.fromCharCode(65 + index)}</span>{option}
            </button>
          ))}
        </div>
      )}
      {type === "order" && (
        <div className="order-exercise">
          <div className="word-tray" role="group" aria-label="Tu oración. Pulsa una pieza para retirarla.">
            {ordered.length === 0 && <span>Tu oración aparecerá aquí. Pulsa las piezas de abajo.</span>}
            {ordered.map((piece) => (
              <button type="button" key={piece.index} className="word-chip" lang="en" disabled={finished}
                onClick={() => setOrdered((current) => current.filter((token) => token.index !== piece.index))}>{piece.word}</button>
            ))}
          </div>
          <div className="word-bank" role="group" aria-label="Piezas disponibles">
            {shuffleWords(exercise.words).map((piece) => (
              <button type="button" key={piece.index} className="word-chip" lang="en"
                disabled={finished || ordered.some((token) => token.index === piece.index)}
                onClick={() => setOrdered((current) => [...current, piece])}>{piece.word}</button>
            ))}
          </div>
        </div>
      )}
      {(type === "write" || type === "listen") && (
        <label className="exercise-input">
          <span>Tu respuesta</span>
          <input lang="en" value={written} onChange={(event) => setWritten(event.target.value)} readOnly={finished}
            spellCheck={false} autoComplete="off" autoCorrect="off" autoCapitalize="none" maxLength={240} />
        </label>
      )}
      <div aria-live="polite">
        {showHint && !feedback && <p className="exercise-hint"><strong>Pista.</strong> {hint}</p>}
        {feedback === "incorrect" && <div className="answer-feedback feedback-wrong"><strong>Todavía no. Puedes volver a intentarlo.</strong><span>{hint}</span></div>}
        {finished && (
          <div className={"answer-feedback " + (feedback === "correct" ? "feedback-right" : "feedback-wrong")}>
            <strong>{feedback === "correct" ? "¡Correcto!" : "Respuesta"}</strong>
            <span lang="en">{correctAnswer}</span>
            <span>{exercise.explain}</span>
          </div>
        )}
      </div>
      <div className="exercise-actions">
        {finished ? (
          <button type="button" className="button button-dark" onClick={onNext}>{last ? "Ver resultado" : "Siguiente ejercicio"}</button>
        ) : (
          <>
            <button type="submit" className="button button-dark" disabled={!canCheck}>Comprobar</button>
            <button type="button" className="text-link" onClick={() => setShowHint(!showHint)}>{showHint ? "Ocultar pista" : "Ver pista"}</button>
            <button type="button" className="text-link" onClick={reveal}>Ver respuesta</button>
            <button type="button" className="text-link exercise-skip" onClick={onNext}>{last ? "Terminar tanda" : "Saltar"}</button>
          </>
        )}
      </div>
    </form>
  );
}

export function ExerciseSession({ items, progress, onResult, speak, resume = true }) {
  const [index, setIndex] = useState(() => {
    // Continue at the first unanswered exercise. Each set can be restarted.
    const pending = items.findIndex((item) => !progress.correctAnswers.includes(item.id));
    return !resume || pending < 0 ? 0 : pending;
  });
  const [solved, setSolved] = useState([]);
  if (items.length === 0) {
    return <p className="content-card">Aún no tienes errores pendientes. Los ejercicios que falles o cuya respuesta mires aparecerán aquí.</p>;
  }

  function recordAnswer(id, correct) {
    if (correct) setSolved((current) => current.includes(id) ? current : [...current, id]);
    onResult(id, correct);
  }

  if (index >= items.length) {
    return (
      <section className="content-card exercise-summary">
        <h3>Tanda terminada</h3>
        <p>Resolviste {solved.length} {solved.length === 1 ? "ejercicio" : "ejercicios"} en esta tanda.</p>
        <button className="button button-dark" onClick={() => { setIndex(0); setSolved([]); }}>Practicar desde el principio</button>
      </section>
    );
  }

  const exercise = items[index];
  const lesson = lessons.find((item) => item.id === exercise.lessonId);
  return (
    <>
      <div className="practice-question-count">
        {index + 1} de {items.length} <span className={"topic-pill tone-" + lesson.tone}>{lesson.title}</span>
      </div>
      <Exercise key={exercise.id} exercise={exercise} onResult={recordAnswer} speak={speak}
        onNext={() => setIndex(index + 1)} last={index === items.length - 1} />
    </>
  );
}

const chatExercises = exercises.filter((exercise) => exercise.fromChat);
const filters = [
  { id: "all", label: "Todos los temas" },
  { id: "chat", label: "Ejercicios del chat" },
  { id: "mistakes", label: "Mis errores" },
  ...lessons.map(({ id, title }) => ({ id, label: title }))
];

export function PracticeScreen({ progress, onResult, speak, onRecall }) {
  const [filter, setFilter] = useState("all");
  const [mistakeSet, setMistakeSet] = useState([]);
  const [round, setRound] = useState(0);
  const sets = { ...practiceByLesson, all: exercises, chat: chatExercises, mistakes: mistakeSet };

  function selectFilter(id) {
    if (id === "mistakes") setMistakeSet(exercises.filter((item) => progress.mistakes.includes(item.id)));
    setFilter(id);
    setRound((current) => current + 1);
  }

  return (
    <div className="screen">
      <div className="page-intro practice-intro">
        <h1>Práctica</h1>
        <p>{exercises.length} ejercicios para elegir, escribir, ordenar frases y entrenar el oído.</p>
      </div>
      <div className="content-card practice-controls">
        <label className="builder-field"><span>Qué quieres practicar</span>
          <select value={filter} onChange={(event) => selectFilter(event.target.value)}>
            {filters.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <div className="exercise-actions">
          <button className="text-link" onClick={() => selectFilter("mistakes")}>Repasar errores ({progress.mistakes.length})</button>
          <button className="text-link" onClick={onRecall}>Recordatorio del chat</button>
        </div>
      </div>
      <ExerciseSession key={round} items={sets[filter]} progress={progress} onResult={onResult} speak={speak} resume={filter !== "mistakes"} />
    </div>
  );
}

function Flashcards({ cards }) {
  return (
    <div className="flashcards">
      {cards.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function RecallScreen({ onPractice, onOpenLesson }) {
  return (
    <div className="screen recall-screen">
      <div className="page-intro">
        <h1>Recordatorio del chat</h1>
        <p>Escribe una frase propia, separa sus piezas y léela en voz alta. Intenta responder cada tarjeta antes de abrirla.</p>
        <button className="button button-dark" onClick={onPractice}>Ir a la práctica</button>
      </div>
      {lessons.map((lesson) => {
        const note = studyNotes[lesson.id];
        return (
          <section className="content-card study-note" key={lesson.id}>
            <h2>{lesson.title}</h2>
            <p>{note.reminder}</p>
            <Flashcards cards={note.recall} />
            <button className="text-link" onClick={() => onOpenLesson(lesson.id)}>Ver explicación</button>
          </section>
        );
      })}
    </div>
  );
}

export function LessonGuide({ note, speak }) {
  return (
    <>
      <section className="content-card study-note">
        <h2>Paso a paso</h2>
        <p>{note.goal}</p>
        <ol className="study-steps">
          {note.steps.map(([title, detail]) => <li key={title}><strong>{title}</strong><p>{detail}</p></li>)}
        </ol>
      </section>
      <section className="content-card study-note">
        <h2>Ejemplos resueltos</h2>
        {note.examples.map(([phrase, translation, explanation]) => (
          <article className="worked-example" key={phrase}>
            <div className="worked-example-top">
              <div><h3 lang="en">{phrase}</h3><p>{translation}</p></div>
              <button className="sound-icon" aria-label={"Escuchar " + phrase} onClick={() => speak(phrase)}>🔊</button>
            </div>
            <p>{explanation}</p>
          </article>
        ))}
      </section>
    </>
  );
}

export function LessonRecall({ note, lessonId, savedDraft, onDraft, speak }) {
  const [draft, setDraft] = useState(savedDraft || "");
  const [saved, setSaved] = useState(false);
  return (
    <section className="content-card study-note" id="recordatorio">
      <h2>Para acordarte</h2>
      <p>{note.reminder}</p>
      <Flashcards cards={note.recall} />
      <div className="write-your-own">
        <h3>Tu propia frase</h3>
        <p>{note.task}</p>
        <label className="exercise-input">
          <span>Tu borrador en inglés</span>
          <textarea lang="en" rows={3} value={draft} maxLength={1000}
            onChange={(event) => { setDraft(event.target.value); setSaved(false); }} />
        </label>
        <div className="exercise-actions">
          <button className="button button-dark" onClick={() => { onDraft(lessonId, draft.trim()); setSaved(true); }}>Guardar borrador</button>
          <button className="text-link" disabled={!draft.trim()} onClick={() => speak(draft.trim())}>Escuchar mi texto</button>
          <span role="status">{saved ? (draft.trim() ? "Borrador guardado" : "Borrador vacío") : ""}</span>
        </div>
        <details><summary>Ver un modelo para comparar</summary><p lang="en">{note.model}</p></details>
      </div>
    </section>
  );
}
