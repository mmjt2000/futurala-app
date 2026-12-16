import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getLessonById } from '../../data/lessons';
import { getQuestionsForLesson } from '../../data/questions/bank';
import { useProgress } from '../../store/progressStore';

export function LessonPage() {
  const { lessonId } = useParams();
  const lesson = getLessonById(lessonId!);
  const { completeLesson, registerErrors, lessons: progress } = useProgress();

  const [mode, setMode] = useState<'read' | 'quiz'>('read');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);

  if (!lesson) return <div className="p-4">Lección no encontrada</div>;

  const isCompleted = progress[lesson.id]?.completed;
  const questions = getQuestionsForLesson(lesson.id);

  // --- MODE LECTURE ---
  if (mode === 'read') {
    return (
      <div className="p-4 space-y-6 pb-24 max-w-md mx-auto">
        <Link to={`/materia/${lesson.subjectId}`} className="text-sm text-sky-600 font-medium flex items-center gap-1">
          ← Volver a la materia
        </Link>

        <header className="space-y-2">
          <h1 className="text-2xl font-bold text-ink-900 leading-tight">{lesson.title}</h1>
          <div className="bg-sky-50 border-l-4 border-sky-500 p-3 rounded-r-lg">
            <p className="text-sm text-sky-900 font-medium">
              <span className="font-bold">Objetivo:</span> {lesson.objective}
            </p>
          </div>
        </header>

        <section className="space-y-4 text-[15px] text-ink-700 leading-relaxed">
          {lesson.explanation.map((p, i) => <p key={i}>{p}</p>)}
        </section>

        <section className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100">
          <h2 className="font-bold text-blue-900 text-lg mb-3 flex items-center gap-2">
            💡 Conceptos clave
          </h2>
          <ul className="space-y-3">
            {lesson.keyConcepts.map((c, i) => (
              <li key={i} className="text-sm">
                <span className="font-bold text-blue-800 block">{c.term}</span>
                <span className="text-ink-700">{c.definition}</span>
              </li>
            ))}
          </ul>
        </section>

        {lesson.workedExample && (
          <section className="bg-white border-2 border-slate-200 rounded-2xl p-5">
            <h2 className="font-bold text-ink-900 text-lg mb-3 flex items-center gap-2">
              📝 Ejemplo resuelto
            </h2>
            <p className="text-sm font-semibold mb-3 text-ink-900">{lesson.workedExample.statement}</p>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-ink-700">
              {lesson.workedExample.steps.map((s, i) => <li key={i}>{s}</li>)}
            </ol>
            <div className="mt-4 p-3 bg-emerald-50 rounded-lg border border-emerald-100">
              <p className="text-sm font-bold text-emerald-800">Resultado: {lesson.workedExample.result}</p>
            </div>
          </section>
        )}

        <button
          onClick={() => setMode('quiz')}
          className="w-full min-h-[44px] py-4 bg-sky-500 text-white font-bold rounded-xl active:bg-sky-600 transition text-lg shadow-lg shadow-sky-200"
        >
          {isCompleted ? 'Repasar ejercicios' : 'Hacer ejercicios'}
        </button>
      </div>
    );
  }

  // --- MODE QUIZ ---
  if (questions.length === 0) {
    return (
      <div className="p-4 space-y-4 pb-24 max-w-md mx-auto">
        <p className="text-sm text-ink-500">Aún no hay ejercicios para esta lección.</p>
        <button onClick={() => setMode('read')} className="w-full py-3 bg-sky-500 text-white font-bold rounded-xl">
          Volver al texto
        </button>
      </div>
    );
  }

  const q = questions[currentQ];
  const selected = answers[q.id];
  const isCorrect = selected === q.correctOptionId;

  function handleValidate() {
    if (!selected) return;
    setShowResult(true);
    if (!isCorrect) {
      registerErrors([{ questionId: q.id, subjectId: lesson!.subjectId, tags: q.tags }]);
    }
  }

  function handleNext() {
    if (currentQ < questions.length - 1) {
      setCurrentQ((i) => i + 1);
      setShowResult(false);
    } else {
      completeLesson(lesson!.id, lesson!.subjectId);
      setMode('read');
      alert('¡Lección completada!');
    }
  }

  return (
    <div className="p-4 space-y-6 pb-24 max-w-md mx-auto">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-ink-500 bg-slate-100 px-3 py-1 rounded-full">
          Ejercicio {currentQ + 1} de {questions.length}
        </span>
        <button onClick={() => setMode('read')} className="text-sm text-ink-500 underline">
          Volver al texto
        </button>
      </div>

      <h2 className="text-xl font-semibold text-ink-900 leading-snug">{q.prompt}</h2>

      <div className="space-y-3">
        {q.options.map((opt) => (
          <button
            key={opt.id}
            disabled={showResult}
            onClick={() => setAnswers((a) => ({ ...a, [q.id]: opt.id }))}
            className={`w-full text-left min-h-[50px] p-4 rounded-2xl border-2 transition-all ${
              selected === opt.id ? 'border-sky-500 bg-sky-50 shadow-sm' : 'border-slate-200 bg-white'
            } ${
              showResult && opt.id === q.correctOptionId ? 'border-emerald-600 bg-emerald-100' : ''
            } ${
              showResult && selected === opt.id && !isCorrect ? 'border-red-500 bg-red-50' : ''
            }`}
          >
            <span className="font-medium text-ink-900">{opt.text}</span>
          </button>
        ))}
      </div>

      {showResult && (
        <div className={`p-5 rounded-2xl text-sm border-2 ${
          isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-red-50 border-red-200 text-red-900'
        }`}>
          <p className="font-bold text-lg mb-2 flex items-center gap-2">
            {isCorrect ? '✅ ¡Correcto!' : '❌ Incorrecto'}
          </p>
          <p className="leading-relaxed">{q.explanation}</p>
        </div>
      )}

      {!showResult ? (
        <button
          onClick={handleValidate}
          disabled={!selected}
          className="w-full min-h-[44px] py-4 bg-sky-500 text-white font-bold rounded-xl active:bg-sky-600 disabled:opacity-50 transition text-lg shadow-lg shadow-sky-200"
        >
          Validar respuesta
        </button>
      ) : (
        <button
          onClick={handleNext}
          className="w-full min-h-[44px] py-4 bg-sky-500 text-white font-bold rounded-xl active:bg-sky-600 transition text-lg shadow-lg shadow-sky-200"
        >
          {currentQ < questions.length - 1 ? 'Siguiente pregunta' : 'Terminar lección'}
        </button>
      )}
    </div>
  );
}