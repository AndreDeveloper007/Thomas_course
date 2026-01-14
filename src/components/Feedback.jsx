import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

const Feedback = ({ isCorrect, correctAnswer, onNext }) => {
    return (
        <div
            className="glass-panel"
            style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 100,
                textAlign: 'center',
                border: isCorrect ? '2px solid var(--color-secondary)' : '2px solid var(--color-accent)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                width: '90%',
                maxWidth: '400px'
            }}
        >
            <div style={{ marginBottom: '1rem' }}>
                {isCorrect ? (
                    <CheckCircle size={64} color="var(--color-secondary)" style={{ margin: '0 auto' }} />
                ) : (
                    <XCircle size={64} color="var(--color-accent)" style={{ margin: '0 auto' }} />
                )}
            </div>

            <h2 style={{ color: isCorrect ? 'var(--color-secondary)' : 'var(--color-accent)', marginBottom: '0.5rem' }}>
                {isCorrect ? 'Correct!' : 'Incorrect'}
            </h2>

            <p style={{ marginBottom: '1.5rem', opacity: 0.9 }}>
                That was the <strong>{correctAnswer.commonName}</strong>.
            </p>

            {/* Show image if it wasn't an image quiz, so user sees the bird */}
            <img
                src={correctAnswer.image}
                alt={correctAnswer.commonName}
                style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '50%', marginBottom: '1.5rem', border: '3px solid rgba(255,255,255,0.2)' }}
            />

            <button
                onClick={onNext}
                style={{
                    background: 'var(--color-light)',
                    color: 'var(--color-dark)',
                    padding: '0.8rem 2rem',
                    borderRadius: '25px',
                    fontWeight: 'bold',
                    fontSize: '1rem'
                }}
            >
                Next Question
            </button>
        </div>
    );
};

export default Feedback;
