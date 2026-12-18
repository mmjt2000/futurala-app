import { useState } from 'react';
import { SUBJECTS } from '../../data/subjects';
import { PRUEBAS_NACIONALES } from '../../data/pruebas-nacionales';
import { useProgress } from '../../store/progressStore';
import { Link } from 'react-router-dom';
import { motivationalPhrases } from '../../data/motivation';
import { GradeSelector } from '../../components/GradeSelector';
import { ALL_LESSONS } from '../../data/lessons';

function ProgressBar({ value }: { value: number }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full h-2.5 bg-sky-100 rounded-full overflow-hidden">
      <div className="h-full bg-sky-500 transition-all" style={{ width: `${v}%` }} />
    </div>
  );
}

export function Dashboard() {
  const { studentName, dailyGoalMinutes, lessons } = useProgress();
  const completed = Object.values(lessons).filter((l) => l.completed).length;
  const totalLessons = ALL_LESSONS.length;
  const globalPct = Math.round((completed / totalLessons) * 100);
  const [showGuide, setShowGuide] = useState(false);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return '¡Buenos días';
    if (hour < 19) return '¡Buenas tardes';
    return '¡Buenas noches';
  };

  const getPhraseOfTheDay = () => {
    const dayOfYear = Math.floor(
      (new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    );
    return motivationalPhrases[dayOfYear % motivationalPhrases.length];
  };

  return (
    <div className="p-4 space-y-6 pb-24 max-w-md mx-auto">
      {/* En-tête avec photo de Laeticia */}
      <header className="pt-2 flex items-center gap-4">
        <img
          src="/laeticia.jpg"
          alt="Laeticia"
          className="w-20 h-20 rounded-full object-cover border-4 border-sky-200 shadow-md"
        />
        <div className="flex-1">
          <p className="text-sky-700 text-sm font-medium">{getGreeting()}, {studentName}!</p>
          <h1 className="text-2xl font-bold text-ink-900 leading-tight">
            Tu futuro empieza hoy ✨
          </h1>
          <p className="text-ink-500 text-xs mt-1">
            Mi camino hacia la universidad.
          </p>
          <div className="mt-2">
            <GradeSelector />
          </div>
        </div>
      </header>

      {/* Frase del día */}
      <section className="bg-gradient-to-br from-purple-50 to-white p-4 rounded-2xl border border-purple-100 shadow-sm">
        <p className="text-xs font-bold text-purple-700 uppercase tracking-wider mb-1">💡 Frase del día</p>
        <p className="text-sm text-ink-800 font-medium italic">
          "{getPhraseOfTheDay()}"
        </p>
      </section>

      {/* Bouton Guide */}
      <button
        onClick={() => setShowGuide(!showGuide)}
        className="w-full bg-blue-50 text-blue-700 p-4 rounded-2xl border border-blue-100 flex justify-between items-center active:scale-[0.98] transition"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">🎓</span>
          <div className="text-left">
            <h2 className="font-bold">¿Cómo usar FUTURALA?</h2>
            <p className="text-xs text-blue-600">Tu guía para prepararte para las Pruebas Nacionales</p>
          </div>
        </div>
        <span className="text-xl">{showGuide ? '▲' : '▼'}</span>
      </button>

      {showGuide && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 space-y-4 animate-in fade-in slide-in-from-top-2">
          <div className="space-y-2">
            <h3 className="font-bold text-ink-900 text-sm">🎯 El objetivo</h3>
            <p className="text-xs text-ink-600 leading-relaxed">
              FUTURALA está diseñada para prepararte para las <strong>Pruebas Nacionales</strong> de 4to de secundaria en República Dominicana. Aquí no solo memorizas: practicas, corriges tus errores y descubres cómo mejorar.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-ink-900 text-sm">🧭 ¿Cómo usar cada sección?</h3>

            <div className="flex gap-3 items-start">
              <span className="text-xl">📚</span>
              <div>
                <p className="text-xs font-bold text-ink-800">Materias</p>
                <p className="text-[11px] text-ink-500">Estudia las lecciones a tu ritmo. Cada una tiene un curso corto, ejemplos resueltos y 5 preguntas para practicar.</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <span className="text-xl">⏱️</span>
              <div>
                <p className="text-xs font-bold text-ink-800">Simulacro</p>
                <p className="text-[11px] text-ink-500">Haz exámenes cronometrados con preguntas de las 4 materias de las Pruebas Nacionales.</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <span className="text-xl">📈</span>
              <div>
                <p className="text-xs font-bold text-ink-800">Progreso</p>
                <p className="text-[11px] text-ink-500">Revisa qué materias dominas y cuáles necesitas reforzar. La app guarda tus errores para que sepas dónde enfocarte.</p>
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100 mt-2">
            <p className="text-xs text-emerald-800 font-medium text-center">
              💡 Consejo: Estudia 45 minutos al día, 5 días a la semana. ¡La constancia es la clave!
            </p>
          </div>
        </div>
      )}

      {/* Progression */}
      <section className="bg-gradient-to-br from-sky-50 to-white rounded-3xl p-5 shadow-sm border border-sky-100">
        <div className="flex justify-between text-sm mb-3">
          <span className="text-sky-900 font-semibold">Progreso general</span>
          <span className="font-bold text-sky-700">{globalPct}%</span>
        </div>
        <ProgressBar value={globalPct} />
        <p className="text-xs text-sky-700/70 mt-3 font-medium">
          Meta diaria: {dailyGoalMinutes} min · {completed} de {totalLessons} lecciones
        </p>
      </section>

      {/* Accès rapide Simulacro */}
      <Link
        to="/simulacro"
        className="block bg-gradient-to-r from-sky-500 to-sky-600 text-white rounded-3xl p-5 shadow-lg shadow-sky-200 active:scale-95 transition"
      >
        <h2 className="font-bold text-lg flex items-center gap-2">
          <span>📝</span> Simulacro de práctica
        </h2>
        <p className="text-sky-50 text-sm mt-1">
          Pruebas Nacionales: {PRUEBAS_NACIONALES.totalQuestions} preguntas.
        </p>
      </Link>

      {/* Grille des matières */}
      <section>
        <h2 className="font-bold text-ink-900 mb-3 text-lg">Materias</h2>
        <div className="grid grid-cols-2 gap-3">
          {SUBJECTS.map((s) => (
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
            </Link>
          ))}
        </div>
      </section>

      {/* Avertissement */}
      <div className="bg-slate-100 p-4 rounded-2xl">
        <p className="text-[11px] text-ink-500 leading-snug">
          {PRUEBAS_NACIONALES.disclaimer}
        </p>
      </div>
    </div>
  );
}