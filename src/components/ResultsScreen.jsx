import React from 'react';
import { useQuiz } from '../store/QuizContext';
import { Trophy, Award, Meh } from 'lucide-react';

const ResultsScreen = () => {
    const { state, resetQuiz } = useQuiz();
    const { score, questions } = state;
    const percentage = (score / questions.length) * 100;

    let message = "";
    let icon = null;

    if (percentage === 100) {
        message = "Ornithologist Expert!";
        icon = <Trophy size={80} color="#FFD700" />;
    } else if (percentage >= 60) {
        message = "Bird Enthusiast!";
        icon = <Award size={80} color="var(--color-secondary)" />;
    } else {
        message = "Fledgling Bird Watcher";
        icon = <Meh size={80} color="var(--color-light)" />;
    }

    return (
        <div className="results-screen animate-fade-in">
            <div style={{ marginBottom: '2rem' }}>
                {icon}
            </div>

            <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{score} / {questions.length}</h1>
            <h2 style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2rem' }}>{message}</h2>

            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem', display: 'inline-block' }}>
                <p>You correctly identified {score} birds.</p>
            </div>

            <div>
                <button
                    onClick={resetQuiz}
                    style={{
                        background: 'var(--color-primary)',
                        color: '#fff',
                        padding: '1rem 3rem',
                        fontSize: '1.2rem',
                        borderRadius: '50px',
                        boxShadow: '0 4px 15px rgba(44, 95, 45, 0.4)'
                    }}
                >
                    Play Again
                </button>
            </div>
        </div>
    );
};

export default ResultsScreen;
