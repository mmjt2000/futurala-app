import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_QUESTIONS } from '../../data/questions/bank';
import type { Question, SubjectId } from '../../data/types';

const SUBJECTS: { subjectId: SubjectId; name: string; count: number }[] = [
  { subjectId: 'lengua-espanola', name: 'Lengua Española', count: 42 },
  { subjectId: 'matematicas', name: 'Matemática', count: 42 },
  { subjectId: 'ciencias-sociales', name: 'Ciencias Sociales', count: 42 },
  { subjectId: 'ciencias-naturaleza', name: 'Ciencias de la Naturaleza', count: 42 },
];

const FULL_DURATION_SECONDS = 4 * 60 * 60; // 4 horas

export function SimulacroPage() {
  const [mode, setMode] = useState<'menu' | 'exam'>('menu');
  const [modeType, setModeType] = useState<'full' | 'mini' | null>(null);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [duration, setDuration] = useState(FULL_DURATION_SECONDS);

  const questions: Question[] = useMemo(() => {
    if (modeType === 'full') {
      const pool: Question[] = [];
      for (const s of SUBJECTS) {
        const qs = ALL_QUESTIONS.filter((q) => q.subjectId === s.subjectId);
        const shuffled = [...qs].sort(() => Math.random() - 0.5).slice(0, s.count);
        pool.push(...shuffled);
      }
      return pool.sort(() => Math.random() - 0.5);
    }
    if (modeType === 'mini') {
      const pool: Question[] = [];
      for (const s of SUBJECTS) {
        const qs = ALL_QUESTIONS.filter((q) => q.subjectId === s.subjectId).slice(0, 10);
        pool.push(...qs);
      }
      return pool;
    }
    return [];
  }, [modeType]);

  const remaining = startedAt
    ? Math.max(0, duration - Math.floor((now - startedAt) / 1000))
    : duration;

  useEffect(() => {
    if (mode !== 'exam' || !startedAt) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [mode, startedAt]);

  useEffect(() => {
    if (remaining === 0 && mode === 'exam' && !submitted) {
      setSubmitted(true);
    }
  }, [remaining, mode, submitted]);

  function startFull() {
    setModeType('full');
    setDuration(FULL_DURATION_SECONDS);
    setMode('exam');
    setStartedAt(Date.now());
    setNow(Date.now());
    setIndex(0);
    setAnswers({});
    setSubmitted(false);
  }

  function startMini() {
    setModeType('mini');
    setDuration(60 * 60);
    setMode('exam');
    setStartedAt(Date.now());
    setNow(Date.now());
    setIndex(0);
    setAnswers({});
    setSubmitted(false);
  }

  function submit() {
    setSubmitted(true);
  }

  function backToMenu() {
    setMode('menu');
    setModeType(null);
    setStartedAt(null);
    setIndex(0);
    setAnswers({});
    setSubmitted(false);
  }

  const availableBySubject = SUBJECTS.map((s) => ({
    ...s,
    available: ALL_QUESTIONS.filter((q) => q.subjectId === s.subjectId).length,
  }));

  if (mode === 'menu') {
    return (
      <div className="p-5 space-y-5 pb-24 max-w-md mx-auto">
        <Link to="/" className="text-sm text-sky-600 font-medium">← Volver</Link>
        <h1 className="text-2xl font-bold text-ink-900">📝 Simulacro</h1>
        <p className="text-sm text-ink-700">Pruebas Nacionales · práctica</p>

        <section className="rounded-2xl border border-sky-200 bg-white p-4 space-y-2">
          <h2 className="text-sm font-bold text-ink-900">Preguntas disponibles por materia</h2>
          {availableBySubject.map((s) => (
            <div key={s.subjectId} className="flex justify-between text-sm">
              <span className="text-ink-700">{s.name}</span>
              <span className="font-bold text-ink-900">{s.available}</span>
            </div>
          ))}
        </section>

        <section className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          ⚠️ Ejercicio de práctica. No reproduce el formato oficial de las Pruebas Nacionales.
        </section>

        <button
          onClick={startFull}
          disabled={availableBySubject.some((s) => s.available < s.count)}
          className="w-full rounded-2xl bg-sky-600 py-4 text-white font-bold shadow-md active:scale-[0.99] transition disabled:opacity-40"
        >
          Examen completo · 168 preguntas · 4 horas
        </button>

        <button
          onClick={startMini}
          className="w-full rounded-2xl border border-sky-300 bg-white py-4 text-sky-700 font-bold shadow-sm active:scale-[0.99] transition"
        >
          Mini-simulacro · 40 preguntas · 1 hora
        </button>

        {availableBySubject.some((s) => s.available < s.count) && (
          <p className="text-[11px] text-amber-700 text-center">
            El examen completo requiere al menos 42 preguntas por materia. Faltan algunas.
          </p>
        )}
      </div>
    );
  }

  if (submitted) {
    const correct = questions.filter((q) => answers[q.id] === q.correctOptionId).length;
    const bySubject = SUBJECTS.map((s) => {
      const qs = questions.filter((q) => q.subjectId === s.subjectId);
      const ok = qs.filter((q) => answers[q.id] === q.correctOptionId).length;
      return { ...s, total: qs.length, ok };
    });

    return (
      <div className="p-5 space-y-4 pb-24 max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-ink-900">Resultado del simulacro</h1>
        <p className="text-lg font-bold text-sky-700">
          {correct} / {questions.length} ({Math.round((correct / questions.length) * 100)}%)
        </p>

        <section className="rounded-2xl border border-sky-200 bg-white p-4 space-y-2">
          <h2 className="text-sm font-bold text-ink-900">Por materia</h2>
          {bySubject.map((s) => (
            <div key={s.subjectId} className="flex justify-between text-sm">
              <span className="text-ink-700">{s.name}</span>
              <span className="font-bold text-ink-900">
                {s.ok} / {s.total}
              </span>
            </div>
          ))}
        </section>

        <button
          onClick={backToMenu}
          className="w-full rounded-2xl bg-sky-600 py-4 text-white font-bold shadow-md"
        >
          Volver al menú
        </button>
      </div>
    );
  }

  const q = questions[index];
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  return (
    <div className="p-5 space-y-4 pb-24 max-w-md mx-auto">
      <div className="flex justify-between text-xs text-ink-600">
        <span>Pregunta {index + 1} de {questions.length}</span>
        <span>
          Tiempo restante: {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </span>
      </div>

      <h1 className="text-lg font-bold text-ink-900">{q.prompt}</h1>

      <div className="space-y-2">
        {q.options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setAnswers({ ...answers, [q.id]: opt.id })}
            className={`w-full text-left rounded-xl border p-3 text-sm transition ${
              answers[q.id] === opt.id
                ? 'border-sky-500 bg-sky-50 font-semibold'
                : 'border-slate-200 bg-white hover:bg-slate-50'
            }`}
          >
            {opt.text}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setIndex(Math.max(0, index - 1))}
          disabled={index === 0}
          className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold disabled:opacity-40"
        >
          Anterior
        </button>
        {index < questions.length - 1 ? (
          <button
            onClick={() => setIndex(index + 1)}
            className="flex-1 rounded-xl bg-sky-600 py-3 text-sm font-semibold text-white"
          >
            Siguiente
          </button>
        ) : (
          <button
            onClick={submit}
            className="flex-1 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white"
          >
            Finalizar
          </button>
        )}
      </div>
    </div>
  );
}