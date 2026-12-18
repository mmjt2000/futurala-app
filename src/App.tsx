import { AppRouter } from './router';
import { GradeProvider } from './store/gradeStore';

function App() {
  return (
    <GradeProvider>
      <AppRouter />
    </GradeProvider>
  );
}

export default App;