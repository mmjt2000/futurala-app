import { createContext, useContext, useState, type ReactNode } from 'react';

export type Grade = '4to' | '5to' | '6to';

interface GradeContextType {
  grade: Grade;
  setGrade: (g: Grade) => void;
}

const GradeContext = createContext<GradeContextType>({
  grade: '4to',
  setGrade: () => {},
});

export function GradeProvider({ children }: { children: ReactNode }) {
  const [grade, setGradeState] = useState<Grade>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('futurala_grade');
      if (saved === '4to' || saved === '5to' || saved === '6to') return saved;
    }
    return '4to';
  });

  const setGrade = (g: Grade) => {
    setGradeState(g);
    if (typeof window !== 'undefined') localStorage.setItem('futurala_grade', g);
  };

  return (
    <GradeContext.Provider value={{ grade, setGrade }}>
      {children}
    </GradeContext.Provider>
  );
}

export function useGrade() {
  return useContext(GradeContext);
}