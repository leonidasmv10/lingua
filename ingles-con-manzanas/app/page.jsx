"use client";

import { useEffect, useState } from "react";
import { lessons } from "../data/lessons";
import { practiceByLesson } from "../data/practice";
import { studyNotes } from "../data/study-notes";
import { ExerciseSession, LessonGuide, LessonRecall, PracticeScreen, RecallScreen } from "./study";

const navItems = [
  { id: "home", label: "Inicio", icon: "⌂" },
  { id: "lessons", label: "Lecciones", icon: "▤" },
  { id: "practice", label: "Práctica", icon: "✦" },
  { id: "progress", label: "Progreso", icon: "◔" }
];

const progressKey = "ingles-con-manzanas-progress";
const initialProgress = { completed: [], correctAnswers: [], points: 0, mistakes: [], drafts: {} };

function speak(text, rate = 0.88) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) return false;
  window.speechSynthesis.cancel();
  const line = new SpeechSynthesisUtterance(text);
  line.lang = "en-US";
  line.rate = rate;
  window.speechSynthesis.speak(line);
  return true;
}

function safeProgress(raw) {
  try {
    const parsed = JSON.parse(raw);
    return {
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      correctAnswers: Array.isArray(parsed.correctAnswers) ? parsed.correctAnswers : [],
      points: Number.isFinite(parsed.points) ? parsed.points : 0,
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
      drafts: parsed.drafts && typeof parsed.drafts === "object" ? parsed.drafts : {}
    };
  } catch {
    return initialProgress;
  }
}

function AppNav({ activeTab, onChange, mobile = false }) {
  return (
    <nav className={mobile ? "mobile-nav" : "side-nav"} aria-label="Navegación principal">
      {navItems.map((item) => (
        <button
          className={"nav-item " + (activeTab === item.id ? "active" : "")}
          key={item.id}
          onClick={() => onChange(item.id)}
          aria-current={activeTab === item.id ? "page" : undefined}
        >
          <span className="nav-icon" aria-hidden="true">{item.icon}</span>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

function ProgressBar({ value, total }) {
  const percent = total ? Math.round((value / total) * 100) : 0;
  return (
    <div className="progress-track" aria-label={percent + "% completado"}>
      <span style={{ width: percent + "%" }} />
    </div>
  );
}

function LessonCard({ lesson, done, onClick, compact = false }) {
  return (
    <button className={"lesson-card tone-" + lesson.tone + (compact ? " compact" : "")} onClick={onClick}>
      <span className="lesson-icon" aria-hidden="true">{lesson.icon}</span>
      <span className="lesson-card-main">
        <span className="lesson-meta">LECCIÓN {lesson.number} · {practiceByLesson[lesson.id].length} EJERCICIOS</span>
        <strong>{lesson.title}</strong>
        <span className="lesson-subtitle">{lesson.subtitle}</span>
      </span>
      <span className={"lesson-status " + (done ? "done" : "")} aria-label={done ? "Completada" : "Pendiente"}>
        {done ? "✓" : "→"}
      </span>
    </button>
  );
}

function HomeScreen({ completed, points, correctCount, onOpenLesson, onGoTo }) {
  const next = lessons.find((lesson) => !completed.includes(lesson.id)) || lessons[0];
  const completedCount = completed.length;
  return (
    <div className="screen">
      <section className="welcome-hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> TU ESPACIO PARA APRENDER</p>
          <h1>El inglés se aprende <em>pasito a pasito.</em></h1>
          <p className="hero-description">Entiende las frases pieza por pieza y practica con los ejemplos y las correcciones de tu chat.</p>
          <button className="button button-dark" onClick={() => onOpenLesson(next.id)}>
            {completedCount ? "Seguir aprendiendo" : "Empezar con lo básico"}
            <span aria-hidden="true">↗</span>
          </button>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="sun-shape" />
          <div className="hero-apple">🍎</div>
          <div className="floating-note note-top">one bite at a time</div>
          <div className="floating-note note-bottom">¡Tú puedes!</div>
          <span className="sparkle sparkle-one">✳</span>
          <span className="sparkle sparkle-two">✦</span>
        </div>
      </section>

      <section className="home-stats">
        <div className="stat-card">
          <span className="stat-icon stat-green">▤</span>
          <div><strong>{completedCount}<small> / {lessons.length}</small></strong><span>lecciones listas</span></div>
        </div>
        <div className="stat-card">
          <span className="stat-icon stat-peach">✦</span>
          <div><strong>{points}</strong><span>puntos ganados</span></div>
        </div>
        <div className="stat-card">
          <span className="stat-icon stat-lilac">✓</span>
          <div><strong>{correctCount}</strong><span>respuestas acertadas</span></div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div><p className="eyebrow">TU CAMINO</p><h2>Elige una lección</h2></div>
          <button className="text-link" onClick={() => onGoTo("lessons")}>Ver todas <span>→</span></button>
        </div>
        <div className="lesson-list">
          {lessons.slice(0, 3).map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} done={completed.includes(lesson.id)} onClick={() => onOpenLesson(lesson.id)} />
          ))}
        </div>
      </section>
      <section className="tip-banner">
        <span className="tip-bulb">✳</span>
        <div><strong>Recordatorio del chat</strong><p>Repasa las pistas y correcciones que te ayudaron con las oraciones.</p></div>
        <button className="text-link" onClick={() => onGoTo("recall")}>Abrir recordatorio</button>
      </section>
    </div>
  );
}

function LessonsScreen({ completed, onOpenLesson }) {
  return (
    <div className="screen">
      <div className="page-intro">
        <p className="eyebrow">HECHAS PARA IR CON CALMA</p>
        <h1>Tus lecciones</h1>
        <p>Lee los ejemplos resueltos y practica el tema con preguntas, dictados y frases para ordenar.</p>
      </div>
      <div className="lesson-list lesson-list-large">
        {lessons.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} done={completed.includes(lesson.id)} onClick={() => onOpenLesson(lesson.id)} />
        ))}
      </div>
      <p className="source-note">Las explicaciones combinan tus apuntes y las pistas que aparecieron en el chat.</p>
    </div>
  );
}

const builderOptions = [
  { id: "how", label: "¿Cómo?", options: ["quietly", "carefully", "with enthusiasm"] },
  { id: "withWhom", label: "¿Con quién?", options: ["with my friend", "with my sister", "with my teacher"] },
  { id: "where", label: "¿Dónde?", options: ["at the library", "at home", "in a café"] },
  { id: "when", label: "¿Cuándo?", options: ["after work", "every evening", "on Saturdays"] },
  { id: "why", label: "¿Por qué?", options: ["because I want to travel", "because it is fun", "because I need English at work"] }
];

function SentenceBuilder() {
  const [parts, setParts] = useState({});
  const details = builderOptions.map(({ id }) => parts[id]).filter(Boolean);
  const sentence = ["I study English", ...details].join(" ") + ".";
  return (
    <section className="builder-card">
      <div className="builder-title-row"><span className="builder-icon">🧱</span><div><p className="eyebrow">TALLER DE FRASES</p><h3>Arma tu oración por capas</h3></div></div>
      <p className="builder-copy">Empieza con la idea base y añade solo los detalles que quieras.</p>
      <div className="builder-base"><span>BASE</span><strong>I study English.</strong><button onClick={() => speak("I study English.")} aria-label="Escuchar I study English">🔊</button></div>
      <div className="builder-selects">
        {builderOptions.map((group) => (
          <label className="builder-field" key={group.id}>
            <span>{group.label}</span>
            <select value={parts[group.id] || ""} onChange={(event) => setParts({ ...parts, [group.id]: event.target.value })}>
              <option value="">Elige un detalle</option>
              {group.options.map((option) => <option value={option} key={option}>{option}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div className="builder-result">
        <div><span>TU FRASE</span><p>{sentence}</p></div>
        <button className="round-arrow" aria-label="Escuchar tu frase" onClick={() => speak(sentence)}>🔊</button>
      </div>
      <div className="builder-footer"><span>{details.length ? "Lee en voz alta la frase que formaste." : "Una frase también puede ser corta."}</span><button className="text-link" onClick={() => setParts({})}>Reiniciar</button></div>
    </section>
  );
}

function LessonScreen({ lesson, progress, onBack, onComplete, onResult, onDraft }) {
  const note = studyNotes[lesson.id];
  const completed = progress.completed.includes(lesson.id);
  return (
    <div className="screen lesson-screen">
      <button className="back-button" onClick={onBack}><span>←</span> Volver</button>
      <div className={"lesson-hero tone-" + lesson.tone}>
        <div className="lesson-hero-copy">
          <p className="eyebrow">LECCIÓN {lesson.number} · {practiceByLesson[lesson.id].length} EJERCICIOS</p>
          <h1>{lesson.title}</h1>
          <p>{lesson.intro}</p>
          <div className="lesson-shortcuts">
            <a className="sound-button" href="#ejercicios">Ir a los ejercicios</a>
            <a className="sound-button" href="#recordatorio">Ver recordatorio</a>
          </div>
        </div>
        <div className="lesson-hero-emoji" aria-hidden="true">{lesson.icon}</div>
      </div>

      <div className="lesson-content-grid">
        <div className="lesson-main-column">
          <section className="content-card apple-analogy">
            <div className="content-card-heading"><span className="mini-apple">🍎</span><div><p className="eyebrow">CON MANZANAS</p><h2>Imagínalo así</h2></div></div>
            <p>{lesson.analogy}</p>
          </section>

          <section className="content-card example-card">
            <div className="example-top"><div><p className="eyebrow">EJEMPLO</p><h2>{lesson.example}</h2><p>{lesson.translation}</p></div><button className="sound-icon" onClick={() => speak(lesson.example)} aria-label="Escuchar ejemplo">🔊</button></div>
            <div className="formula-strip"><span>FÓRMULA</span><strong>{lesson.formula}</strong></div>
          </section>

          {lesson.roles.length > 0 && (
            <section className="content-card">
              <div className="section-heading compact-heading"><div><p className="eyebrow">PIEZA POR PIEZA</p><h2>¿Qué hace cada parte?</h2></div></div>
              <div className="role-list">
                {lesson.roles.map((role, index) => (
                  <div className="role-row" key={role.name}>
                    <span className="role-number">{String(index + 1).padStart(2, "0")}</span>
                    <div><strong>{role.name}</strong><p className="role-phrase">{role.phrase}</p><p>{role.clue}</p></div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <LessonGuide note={note} speak={speak} />

          {lesson.id === "expand" && <SentenceBuilder />}
          <details className="content-card lesson-blocks lesson-details">
            <summary>Más reglas y ejemplos</summary>
            {lesson.blocks.map((block, index) => (
              <article className="explain-block" key={block.title}>
                <span className="block-count">{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{block.title}</h3><p>{block.text}</p></div>
              </article>
            ))}
          </details>

          <div className="teacher-tip"><span aria-hidden="true">💡</span><div><strong>Un truco para acordarte</strong><p>{lesson.tip}</p></div></div>
          <section id="ejercicios" className="lesson-practice">
            <h2>Practica esta lección</h2>
            <ExerciseSession items={practiceByLesson[lesson.id]} progress={progress} onResult={onResult} speak={speak} />
          </section>
          <LessonRecall lessonId={lesson.id} note={note} savedDraft={progress.drafts[lesson.id]} onDraft={onDraft} speak={speak} />
          <button className={"complete-button " + (completed ? "is-complete" : "")} onClick={() => onComplete(lesson.id)} disabled={completed}>
            <span aria-hidden="true">✓</span>{completed ? "Lección completada" : "Marcar como aprendido"}
          </button>
        </div>
        <aside className="lesson-aside">
          <div className="aside-card">
            <span className="aside-badge">TU META</span>
            <div className="aside-apple">🍎</div>
            <h3>Un poquito también cuenta.</h3>
            <p>Lee una idea, intenta el ejercicio y vuelve mañana si quieres.</p>
          </div>
          <div className="aside-card source-aside">
            <span className="aside-badge">RECUERDA</span>
            <p>Si te confundes, vuelve a la pregunta más simple: <strong>¿quién?, ¿qué?, ¿a quién?, ¿dónde?, ¿cuándo?</strong></p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function ProgressScreen({ completed, points, correctCount, onOpenLesson }) {
  const percent = Math.round((completed.length / lessons.length) * 100);
  return (
    <div className="screen">
      <div className="page-intro">
        <p className="eyebrow">CADA PASO SUMA</p>
        <h1>Tu progreso</h1>
        <p>Tu avance se guarda en este dispositivo para que puedas volver a tu ritmo.</p>
      </div>
      <div className="progress-overview">
        <div className="progress-ring" style={{ "--progress": percent + "%" }}><div><strong>{percent}%</strong><span>del camino</span></div></div>
        <div className="progress-overview-copy"><p className="eyebrow">VAS MUY BIEN</p><h2>{completed.length} de {lessons.length} lecciones completadas</h2><p>{percent === 100 ? "¡Terminaste todas las lecciones! Puedes seguir practicando cuando quieras." : "No tienes que aprenderlo todo hoy. Una lección clara vale más que diez a medias."}</p></div>
      </div>
      <section className="section-block progress-lessons">
        <div className="section-heading"><div><p className="eyebrow">TU LISTA</p><h2>Lecciones</h2></div><span className="points-pill">✦ {points} puntos</span></div>
        <p>{correctCount} ejercicios resueltos</p>
        <div className="lesson-list">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} done={completed.includes(lesson.id)} onClick={() => onOpenLesson(lesson.id)} compact />
          ))}
        </div>
      </section>
    </div>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [progress, setProgress] = useState(initialProgress);
  const [ready, setReady] = useState(false);
  const lesson = lessons.find((item) => item.id === selectedLesson);
  const navTab = selectedLesson ? "lessons" : activeTab === "recall" ? "practice" : activeTab;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(progressKey);
      if (saved) setProgress(safeProgress(saved));
    } catch { /* Storage can be unavailable in private browsing. */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(progressKey, JSON.stringify(progress));
    } catch { /* The current session can still be used. */ }
  }, [progress, ready]);

  function changeTab(tab) {
    setSelectedLesson(null);
    setActiveTab(tab);
    window.scrollTo(0, 0);
  }

  function recordResult(questionId, correct) {
    setProgress((current) => {
      if (!correct) {
        if (current.mistakes.includes(questionId)) return current;
        return { ...current, mistakes: [...current.mistakes, questionId] };
      }
      const alreadySolved = current.correctAnswers.includes(questionId);
      return {
        ...current,
        mistakes: current.mistakes.filter((id) => id !== questionId),
        correctAnswers: alreadySolved ? current.correctAnswers : [...current.correctAnswers, questionId],
        points: current.points + (alreadySolved ? 0 : 10)
      };
    });
  }

  function saveDraft(lessonId, draft) {
    setProgress((current) => ({ ...current, drafts: { ...current.drafts, [lessonId]: draft } }));
  }

  function completeLesson(lessonId) {
    setProgress((current) => {
      if (current.completed.includes(lessonId)) return current;
      return { ...current, completed: [...current.completed, lessonId], points: current.points + 20 };
    });
  }

  function openLesson(lessonId) {
    setSelectedLesson(lessonId);
    window.scrollTo(0, 0);
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => changeTab("home")} aria-label="Ir al inicio">
          <span className="brand-apple">🍎</span><span>inglés<span className="brand-light">con</span><br />manzanas</span>
        </button>
        <div className="sidebar-caption">TU ESPACIO</div>
        <AppNav activeTab={navTab} onChange={changeTab} />
        <div className="sidebar-progress">
          <div className="sidebar-progress-title"><span>Tu caminito</span><span>{progress.completed.length}/{lessons.length}</span></div>
          <ProgressBar value={progress.completed.length} total={lessons.length} />
          <p>Ve a tu ritmo. Todo suma.</p>
        </div>
        <div className="sidebar-note"><span>✿</span><p>Aprender un idioma no es una carrera.</p></div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="mobile-brand"><span>🍎</span><strong>inglés con manzanas</strong></div>
          <div className="breadcrumb">{selectedLesson ? "LECCIONES  /  " + (lesson ? lesson.title.toUpperCase() : "") : "APRENDE CON CALMA"}</div>
          <div className="topbar-points"><span>✦</span>{progress.points} pts</div>
        </header>

        {lesson ? (
          <LessonScreen
            key={lesson.id}
            lesson={lesson}
            progress={progress}
            onBack={() => changeTab(activeTab)}
            onComplete={completeLesson}
            onResult={recordResult}
            onDraft={saveDraft}
          />
        ) : activeTab === "home" ? (
          <HomeScreen
            completed={progress.completed}
            points={progress.points}
            correctCount={progress.correctAnswers.length}
            onOpenLesson={openLesson}
            onGoTo={changeTab}
          />
        ) : activeTab === "lessons" ? (
          <LessonsScreen completed={progress.completed} onOpenLesson={openLesson} />
        ) : activeTab === "practice" ? (
          <PracticeScreen
            progress={progress}
            onResult={recordResult}
            speak={speak}
            onRecall={() => changeTab("recall")}
          />
        ) : activeTab === "recall" ? (
          <RecallScreen onPractice={() => changeTab("practice")} onOpenLesson={openLesson} />
        ) : (
          <ProgressScreen
            completed={progress.completed}
            points={progress.points}
            correctCount={progress.correctAnswers.length}
            onOpenLesson={openLesson}
          />
        )}
      </div>

      <AppNav mobile activeTab={navTab} onChange={changeTab} />
    </main>
  );
}
