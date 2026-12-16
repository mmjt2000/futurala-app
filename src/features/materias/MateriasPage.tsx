import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SUBJECTS } from '../../data/subjects';
import { getLessonsBySubject } from '../../data/lessons';
import type { Lesson, Subject } from '../../data/types';

// ⚠️ Vérifie ces 2 chemins d'import selon l'emplacement réel du fichier.
// Si ton fichier est ailleurs, ajuste '../../data/...' en conséquence.

// Classes Tailwind en DUR (pas dynamiques) → sinon Tailwind les purge et ça disparaît.
const colorMap: Record<string, { bar: string; chip: string; text: string }> = {
  emerald: { bar: 'bg-emerald-500', chip: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-700' },
  blue:    { bar: 'bg-blue-500',    chip: 'bg-blue-50 border-blue-200',       text: 'text-blue-700' },
  amber:   { bar: 'bg-amber-500',   chip: 'bg-amber-50 border-amber-200',     text: 'text-amber-700' },
  violet:  { bar: 'bg-violet-500',  chip: 'bg-violet-50 border-violet-200',   text: 'text-violet-700' },
};

export function MateriasPage() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const color = selectedSubject ? colorMap[selectedSubject.color] : colorMap.emerald;

  // ===== VUE 3 : détail d'une leçon =====
  if (selectedLesson) {
    return (
      <div className="p-4 space-y-6 pb-24">
        <button
          onClick={() => setSelectedLesson(null)}
          className="text-sm text-emerald-600 font-medium"
        >
          ← Volver a las lecciones
        </button>

        <div className="text-center">
          <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full border ${color.chip} ${color.text}`}>
            {selectedLesson.grade} · Lección {selectedLesson.order}
          </span>
          <h1 className="text-2xl font-bold text-ink-900 mt-2">{selectedLesson.title}</h1>
          <p className="text-sm text-ink-500 mt-1">{selectedLesson.objective}</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
          <h2 className="font-bold text-ink-900 text-sm">📚 Explicación</h2>
          {selectedLesson.explanation.map((p, i) => (
            <p key={i} className="text-sm text-ink-700 leading-relaxed">{p}</p>
          ))}
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-3">
          <h2 className="font-bold text-ink-900 text-sm">🔑 Conceptos clave</h2>
          {selectedLesson.keyConcepts.map((k, i) => (
            <div key={i} className="text-sm">
              <span className="font-bold text-ink-900">{k.term}:</span>{' '}
              <span className="text-ink-600">{k.definition}</span>
            </div>
          ))}
        </div>

        {selectedLesson.workedExample && (
          <div className="bg-amber-50 p-5 rounded-2xl border border-amber-200 space-y-2">
            <h2 className="font-bold text-amber-900 text-sm">✏️ Ejemplo resuelto</h2>
            <p className="text-sm font-medium text-ink-900">{selectedLesson.workedExample.statement}</p>
            <ol className="text-sm text-ink-700 list-decimal pl-5 space-y-1">
              {selectedLesson.workedExample.steps.map((s, i) => <li key={i}>{s}</li>)}
            </ol>
            <p className="text-sm font-bold text-emerald-700">✅ {selectedLesson.workedExample.result}</p>
          </div>
        )}

        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
          <h2 className="font-bold text-ink-900 text-sm">📌 Resumen</h2>
          <ul className="text-sm text-ink-700 list-disc pl-5 space-y-1">
            {selectedLesson.summary.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>

        <Link
          to="/simulacro"
          className="block w-full py-3 bg-emerald-500 text-white font-bold rounded-xl text-center active:bg-emerald-600 transition"
        >
          🎯 Practicar con preguntas
        </Link>
      </div>
    );
  }

  // ===== VUE 2 : leçons d'une matière =====
  if (selectedSubject) {
    const lessons = getLessonsBySubject(selectedSubject.id);
    return (
      <div className="p-4 space-y-6 pb-24">
        <button
          onClick={() => setSelectedSubject(null)}
          className="text-sm text-emerald-600 font-medium"
        >
          ← Volver a materias
        </button>

        <div className="text-center">
          <div className="text-4xl mb-2">{selectedSubject.icon}</div>
          <h1 className="text-2xl font-bold text-ink-900">{selectedSubject.name}</h1>
          <p className="text-sm text-ink-500 mt-1">{selectedSubject.description}</p>
        </div>

        <div className="space-y-3">
          {lessons.length === 0 ? (
            <p className="text-center text-sm text-ink-400 py-6">Próximamente… 🚧</p>
          ) : (
            lessons.map((l) => (
              <button
                key={l.id}
                onClick={() => setSelectedLesson(l)}
                className="w-full text-left bg-white p-4 rounded-2xl shadow-sm border border-slate-100 active:scale-95 transition flex items-center gap-3"
              >
                <div className={`w-1 h-10 rounded-full ${color.bar}`} />
                <div className="flex-1">
                  <h3 className="font-bold text-ink-900 text-sm">{l.title}</h3>
                  <p className="text-xs text-ink-500 mt-0.5">{l.objective}</p>
                </div>
                <span className="text-ink-300">→</span>
              </button>
            ))
          )}
        </div>
      </div>
    );
  }

  // ===== VUE 1 : les 4 matières =====
  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="pt-2">
        <h1 className="text-2xl font-bold text-ink-900">Materias</h1>
        <p className="text-sm text-ink-500 mt-1">Pruebas Nacionales · 4to de Secundaria</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {SUBJECTS.map((s) => (
          <button
            key={s.id}
            onClick={() => setSelectedSubject(s)}
            className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 active:scale-95 transition text-left"
          >
            <div className="text-3xl mb-2">{s.icon}</div>
            <h3 className="font-bold text-ink-900 text-sm leading-tight">{s.name}</h3>
            <p className="text-[11px] text-ink-500 mt-1">{getLessonsBySubject(s.id).length} lecciones</p>
          </button>
        ))}
      </div>

      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center">
        <p className="text-xs text-blue-900">
          📅 5to y 6to de Secundaria se añadirán cada año.
        </p>
      </div>
    </div>
  );
}