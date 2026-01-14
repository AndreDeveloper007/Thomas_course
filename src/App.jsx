import React from 'react';
import { QuizProvider, useQuiz } from './store/QuizContext';
import Layout from './components/Layout';
import QuestionCard from './components/QuestionCard';
import ResultsScreen from './components/ResultsScreen';
import { Bird } from 'lucide-react';

function AppContent() {
  const { state, startQuiz, setTotalQuestions } = useQuiz();

  // Temporary Screen Components (will separate later)
  if (state.isFinished) {
    return <ResultsScreen />;
  }

  if (state.isActive) {
    return <QuestionCard />;
  }

  // Start Screen
  return (
    <div className="start-screen animate-fade-in">
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          padding: '1.5rem',
          borderRadius: '50%',
          boxShadow: 'var(--shadow-glass)'
        }}>
          <Bird size={64} color="var(--color-secondary)" />
        </div>
      </div>
      <h1 style={{ marginBottom: '1rem', fontSize: '3rem' }}>
        <span style={{ color: 'var(--color-secondary)' }}>British</span> Birds
      </h1>
      <p style={{ marginBottom: '2rem', fontSize: '1.1rem', opacity: 0.8 }}>Test your ornithology knowledge.</p>

      <div className="glass-panel" style={{ marginBottom: '2rem', padding: '1.5rem', maxWidth: '400px', margin: '0 auto 2rem auto' }}>
        <label style={{ display: 'block', marginBottom: '1rem', fontWeight: 'bold' }}>Number of Questions</label>
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
          {[3, 5, 10].map(num => (
            <button
              key={num}
              onClick={() => setTotalQuestions(num)}
              style={{
                background: state.config.totalQuestions === num ? 'var(--color-primary)' : 'transparent',
                border: state.config.totalQuestions === num ? '1px solid var(--color-primary)' : '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                padding: '0.5rem 1.5rem',
                borderRadius: '8px',
                fontWeight: state.config.totalQuestions === num ? 'bold' : 'normal'
              }}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={startQuiz}
        style={{
          background: 'var(--color-accent)',
          color: '#fff',
          padding: '1rem 3rem',
          fontSize: '1.2rem',
          borderRadius: '50px',
          boxShadow: '0 4px 15px rgba(232, 95, 92, 0.4)',
          fontWeight: 'bold',
          letterSpacing: '0.5px'
        }}
      >
        Start Quiz
      </button>
    </div>
  );
}

function App() {
  return (
    <QuizProvider>
      <Layout>
        <AppContent />
      </Layout>
    </QuizProvider>
  );
}

export default App;
