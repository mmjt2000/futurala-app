import { useParams, Link } from 'react-router-dom';
import { getLessonsBySubject } from '../../data/lessons';
import { SUBJECTS } from '../../data/subjects';
import { useGrade } from '../../store/gradeStore';

export function MateriasPage() {
  const { subjectId } = useParams();
  const { grade } = useGrade();

  const selectedSubject = subjectId ? SUBJECTS.find((s) => s.id === subjectId) : null;

  if (selectedSubject) {
    const lessons = getLessonsBySubject(selectedSubject.id, grade);

    return (
      <div className="p-5 space-y-5 pb-24 max-w-md mx-auto">
        <Link to="/materias" className="text-sm text-sky-600 font-medium">
          ← Volver a materias
        </Link>

        <header>
          <h1 className="text-2xl font-bold text-ink-900">
            {selectedSubject.icon} {selectedSubject.name}
          </h1>
          <p className="text-xs text-ink-600 mt-1">Nivel: {grade}</p>
        </header>

        {lessons.length === 0 ? (
          <p className="text-sm text-ink-500 bg-slate-50 border border-slate-200 rounded-xl p-4">
            No hay lecciones para este nivel todavía.
          </p>
        ) : (
          <div className="space-y-3">
            {lessons.map((l) => (
              <Link
                key={l.id}
                to={`/leccion/${l.id}`}
                className="block rounded-2xl border border-sky-200 bg-white p-4 shadow-sm active:scale-[0.99] transition"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-ink-900">{l.order}. {l.title}</p>
                    <p className="text-xs text-ink-600 mt-1">{l.objective}</p>
                  </div>
                  <span className="text-sky-600 font-bold text-xs whitespace-nowrap">Ir →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-5 space-y-5 pb-24 max-w-md mx-auto">
      <h1 className="text-2xl font-bold text-ink-900">Materias</h1>
      <p className="text-xs text-ink-600">Nivel: {grade}</p>

      <div className="grid grid-cols-2 gap-3">
        {SUBJECTS.map((s) => {
          const lessons = getLessonsBySubject(s.id, grade);
          return (
            <Link
              key={s.id}
              to={`/materia/${s.id}`}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 active:scale-95 transition flex flex-col items-start gap-2 relative overflow-hidden"
            >
              <div
                className="absolute left-0 top-0 bottom-0 w-1.5"
                style={{ backgroundColor: s.color }}
              />
              <div className="text-3xl">{s.icon}</div>
              <div className="text-sm font-semibold text-ink-900 leading-tight">{s.name}</div>
              <p className="text-[11px] text-ink-500">{lessons.length} lecciones</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}