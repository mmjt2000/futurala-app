import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_QUESTIONS } from '../../data/questions/bank';
import { useProgress } from '../../store/progressStore';
import type { Question, SubjectId } from '../../data/types';

// Structure Pruebas Nacionales 4to: 4 pruebas × 42 preguntas = 168
// Pour le MVP on fait un mini-simulacro: 4 × 10 = 40 questions, 60 min.
// On passera à 42/168 quand la banque aura assez de questions par matière.
const DISTRIBUTION: { subjectId: SubjectId; count: number; name: string }[] = [
  { subjectId: 'lengua-espanola', count: 10, name: 'Lengua Española' },
  { subjectId: 'matematicas', count: 10, name: 'Matemática' },
  { subjectId: 'ciencias-sociales', count: 10, name: 'Ciencias Sociales' },
  { subjectId: 'ciencias-naturaleza', count: 10, name: 'Ciencias de la Naturaleza' },
];

const DURATION_SECONDS = 60 * 60; // 1h pour le mini-simulacro

export function SimulacroPage() {
  const [mode, setMode] = useState<'menu' | 'exam'>('menu');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const registerErrors = useProgress((s) => s.registerErrors);

  const questions = useMemo<Question[]>(() => {
    if (mode !== 'exam' || !startedAt) return [];
    const selected: Question[] = [];
    DISTRIBUTION.forEach(({ subjectId, count }) => {
      const pool = ALL_QUESTIONS.filter((q) => q.subjectId === subjectId);
      const shuffled = [...pool].sort(() => Math.random() - 0.5);
      selected.push(...shuffled.slice(0, count));
    });
    return selected.sort(() => Math.random() - 0.5);
  }, [mode, startedAt]);

  useEffect(() => {
    if (!startedAt) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [startedAt]);

  const remaining = startedAt
    ? Math.max(0, DURATION_SECONDS - Math.floor((now - startedAt) / 1000))
    : DURATION_SECONDS;
  const timeUp = startedAt !== null && remaining <= 0 && !submitted;

  useEffect(() => {
    if (timeUp) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeUp]);

  function start() {
    setMode('exam');
    setStartedAt(Date.now());
    setNow(Date.now());
  }

  function finish() {
    const errors = questions
      .filter((q) => answers[q.id] !== q.correctOptionId)
      .map((q) => ({ questionId: q.id, subjectId: q.subjectId, tags: q.tags }));
    if (errors.length > 0) registerErrors(errors);
    setSubmitted(true);
  }

  function reset() {
    setMode('menu');
    setStartedAt(null);
    setSubmitted(false);
    setAnswers({});
    setIndex(0);
  }

  // ----- MENU -----
  if (mode === 'menu') {
    return (
      <div className="p-4 space-y-6 pb-24 max-w-md mx-auto">
        <Link to="/" className="text-sm text-sky-600 font-medium">← Volver</Link>

        <div className="text-center mt-4">
          <div className="text-5xl mb-3">📝</div>
          <h1 className="text-3xl font-bold text-ink-900">Simulacro</h1>
          <p className="text-sm text-ink-500 mt-2">Pruebas Nacionales — práctica</p>
        </div>

        <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
          <h2 className="font-bold text-ink-900 text-sm mb-3">Distribución de preguntas</h2>
          <div className="space-y-2 text-sm text-ink-700">
            {DISTRIBUTION.map((d) => (
              <div key={d.subjectId} className="flex justify-between">
                <span>{d.name}</span>
                <span className="font-bold">{d.count}</span>
              </div>
            ))}
            <div className="border-t border-slate-200 pt-2 flex justify-between font-bold">
              <span>Total</span>
              <span>{DISTRIBUTION.reduce((s, d) => s + d.count, 0)}</span>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 text-amber-800 text-xs p-4 rounded-xl border border-amber-200">
          ⚠️ Ejercicio de práctica. No reproduce el formato oficial de las Pruebas Nacionales.
        </div>

        <button
          onClick={start}
          className="w-full min-h-[44px] py-4 bg-sky-500 text-white font-bold rounded-xl active:bg-sky-600 transition text-lg shadow-lg shadow-sky-200"
        >
          Comenzar simulacro
        </button>
      </div>
    );
  }

  // ----- RÉSULTATS -----
  if (submitted) {
    const correctCount = questions.filter((q) => answers[q.id] === q.correctOptionId).length;
    const pct = Math.round((correctCount / questions.length) * 100);
    const isGood = pct >= 80;
    const isAverage = pct >= 50 && pct < 80;

    return (
      <div className="p-4 space-y-6 pb-24 max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-ink-900 text-center">Resultados</h1>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 text-center">
          <div className={`text-6xl font-bold mb-2 ${isGood ? 'text-emerald-500' : isAverage ? 'text-amber-500' : 'text-red-500'}`}>
            {pct}%
          </div>
          <p className="text-sm font-medium text-ink-700">{correctCount} de {questions.length} correctas</p>
          <p className="text-xs text-ink-500 mt-2">
            {isGood ? '¡Excelente trabajo!' : isAverage ? '¡Buen intento! Sigue practicando.' : 'No te rindas, repasa los errores.'}
          </p>
        </div>

        <div className="space-y-3">
          {questions.map((q, i) => {
            const chosen = answers[q.id];
            const ok = chosen === q.correctOptionId;
            return (
              <div key={q.id} className={`p-4 rounded-2xl border-2 ${ok ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'}`}>
                <p className="text-sm font-semibold text-ink-900 mb-2">{i + 1}. {q.prompt}</p>
                <p className="text-xs mt-1 font-medium">
                  {ok ? (
                    <span className="text-emerald-700">✅ Correcto</span>
                  ) : (
                    <span className="text-red-700">
                      ❌ Tu respuesta: {q.options.find((o) => o.id === chosen)?.text ?? '—'}
                      <br />
                      ✅ Correcta: {q.options.find((o) => o.id === q.correctOptionId)?.text}
                    </span>
                  )}
                </p>
                <p className="text-xs text-ink-600 mt-2 bg-white/50 p-2 rounded-lg">{q.explanation}</p>
              </div>
            );
          })}
        </div>

        <button onClick={reset} className="w-full py-4 bg-slate-700 text-white font-bold rounded-xl">
          Hacer otro simulacro
        </button>
        <Link to="/" className="block text-center text-sm text-sky-600 font-medium mt-2">
          Volver al inicio
        </Link>
      </div>
    );
  }

  // ----- CHARGEMENT -----
  if (questions.length === 0) {
    return <div className="p-4">Cargando preguntas...</div>;
  }

  // ----- EXAMEN -----
  const q = questions[index];
  const chosen = answers[q.id];
  const mm = String(Math.floor(remaining / 60)).padStart(2, '0');
  const ss = String(remaining % 60).padStart(2, '0');

  return (
    <div className="p-4 space-y-5 pb-24 max-w-md mx-auto">
      <div className="flex justify-between items-center bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
        <span className="text-sm font-bold text-ink-700">Pregunta {index + 1}/{questions.length}</span>
        <span className={`text-sm font-mono font-bold px-3 py-1 rounded-lg ${remaining < 60 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-sky-100 text-sky-700'}`}>
          ⏱ {mm}:{ss}
        </span>
      </div>

      <h2 className="text-lg font-semibold text-ink-900 leading-snug">{q.prompt}</h2>

      <div className="space-y-3">
        {q.options.map((o) => (
          <button
            key={o.id}
            onClick={() => setAnswers((a) => ({ ...a, [q.id]: o.id }))}
            className={`w-full text-left min-h-[50px] p-4 rounded-2xl border-2 transition-all ${
              chosen === o.id ? 'border-sky-500 bg-sky-50 shadow-sm' : 'border-slate-200 bg-white'
            }`}
          >
            <span className="font-medium text-ink-900">{o.text}</span>
          </button>
        ))}
      </div>

      <div className="flex gap-3 pt-2">
        <button
          disabled={index === 0}
          onClick={() => setIndex((i) => i - 1)}
          className="flex-1 min-h-[44px] py-3 bg-slate-200 text-slate-700 font-bold rounded-xl disabled:opacity-50"
        >
          Anterior
        </button>
        {index < questions.length - 1 ? (
          <button
            onClick={() => setIndex((i) => i + 1)}
            className="flex-1 min-h-[44px] py-3 bg-sky-500 text-white font-bold rounded-xl active:bg-sky-600"
          >
            Siguiente
          </button>
        ) : (
          <button
            onClick={finish}
            className="flex-1 min-h-[44px] py-3 bg-amber-500 text-white font-bold rounded-xl active:bg-amber-600"
          >
            Terminar
          </button>
        )}
      </div>
    </div>
  );
}