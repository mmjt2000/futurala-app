import { useGrade, type Grade } from '../store/gradeStore';

export function GradeSelector() {
  const { grade, setGrade } = useGrade();
  return (
    <div className="flex items-center gap-1 rounded-full bg-sky-100 p-1">
      {(['4to', '5to', '6to'] as Grade[]).map((g) => (
        <button
          key={g}
          onClick={() => setGrade(g)}
          className={`px-3 py-1 text-xs font-semibold rounded-full transition ${
            grade === g
              ? 'bg-sky-600 text-white shadow'
              : 'text-sky-700 hover:bg-sky-200'
          }`}
        >
          {g}
        </button>
      ))}
    </div>
  );
}