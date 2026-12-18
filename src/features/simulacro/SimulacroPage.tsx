import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_QUESTIONS } from '../../data/questions/bank';
import { useGrade } from '../../store/gradeStore';
import type { Question, SubjectId } from '../../data/types';

const SUBJECTS: { subjectId: SubjectId; name: string }[] = [
  { subjectId: 'lengua-espanola', name: 'Lengua Española' },
  { subjectId: 'matematicas', name: 'Matemática' },
  { subjectId: 'ciencias-sociales', name: 'Ciencias Sociales' },
  { subjectId: 'ciencias-naturaleza', name: 'Ciencias de la Naturaleza' },
];

const QUESTIONS_PER_SUBJECT = 10;
const DURATION_SECONDS = 60 * 60;

export function SimulacroPage() {
  const { grade } = useGrade();

  const [mode, setMode] = useState<'menu' | 'exam'>('menu');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const poolByGrade = useMemo(
    () => ALL_QUESTIONS.filter((q) => q.grade === grade),
    [grade]
  );

  const distribution = useMemo(
    () =>
      SUBJECTS.map((s) => {
        const available = poolByGrade.filter((q) => q.subjectId === s.subjectId).length;
        return { ...s, available, count: Math.min(QUESTIONS_PER_SUBJECT, available) };
      }),
    [poolByGrade]
  );

  const totalInDistribution = distribution.reduce((acc, d) => acc + d.count, 0);

  const questions: Question[] = useMemo(() => {
    const pool: Question[] = [];
    for (const d of distribution) {
      const qs = poolByGrade.filter((q) => q.subjectId === d.subjectId).slice(0, d.count);
      pool.push(...qs);
    }
    return pool;
  }, [distribution, poolByGrade]);

  const remaining = startedAt
    ? Math.max(0, DURATION_SECONDS - Math.floor((now - startedAt) / 1000))
    : DURATION_SECONDS;

  useEffect(() => {
    if (mode !== 'exam' || !startedAt) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [mode, startedAt]);

  function start() {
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
    setStartedAt(null);
    setIndex(0);
    setAnswers({});
    setSubmitted(false);
  }

  if (mode === 'menu') {
    return (
      <div className="p-5 space-y-5 pb-24 max-w-md mx-auto">
        <Link to="/" className="text-sm text-sky-600 font-medium">← Volver</Link>
        <h1 className="text-2xl font-bold text-ink-900">📝 Simulacro</h1>
        <p className="text-sm text-ink-700">Pruebas Nacionales · práctica · nivel {grade}</p>

        <section className="rounded-2xl border border-sky-200 bg-white p-4 space-y-2">
          <h2 className="text-sm font-bold text-ink-900">Distribución de preguntas</h2>
          {distribution.map((d) => (
            <div key={d.subjectId} className="flex justify-between text-sm">
              <span className="text-ink-700">{d.name}</span>
              <span className="font-bold text-ink-900">
                {d.count} <span className="text-xs text-ink-500">/ {d.available}</span>
              </span>
            </div>
          ))}
          <div className="border-t border-slate-200 pt-2 flex justify-between text-sm font-bold">
            <span>Total del simulacro</span>
            <span>{totalInDistribution}</span>
          </div>
          <p className="text-xs text-ink-500">
            Preguntas en el banco para {grade}: {poolByGrade.length}
          </p>
        </section>

        <section className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          ⚠️ Ejercicio de práctica. No reproduce el formato oficial de las Pruebas Nacionales.
        </section>

        <button
          onClick={start}
          disabled={totalInDistribution === 0}
          className="w-full rounded-2xl bg-sky-600 py-4 text-white font-bold shadow-md active:scale-[0.99] transition disabled:opacity-40"
        >
          Comenzar simulacro
        </button>
      </div>
    );
  }

  if (submitted) {
    const correct = questions.filter((q) => answers[q.id] === q.correctOptionId).length;
    return (
      <div className="p-5 space-y-4 pb-24 max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-ink-900">Resultado del simulacro</h1>
        <p className="text-sm text-ink-700">
          Acertaste {correct} de {questions.length} preguntas.
        </p>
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

  return (
    <div className="p-5 space-y-4 pb-24 max-w-md mx-auto">
      <div className="flex justify-between text-xs text-ink-600">
        <span>Pregunta {index + 1} de {questions.length}</span>
        <span>
          Tiempo restante: {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')}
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