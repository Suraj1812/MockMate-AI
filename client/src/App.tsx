import { useEffect } from 'react';
import { InterviewCoachPage } from './pages/InterviewCoachPage';

export default function App() {
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    document.documentElement.dataset.fontSize = 'comfortable';
  }, []);

  return <InterviewCoachPage />;
}
