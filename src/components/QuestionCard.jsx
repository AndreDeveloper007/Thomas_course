import React from 'react';
import { useQuiz } from '../store/QuizContext';
import QuizImage from './QuizImage';
import QuizAudio from './QuizAudio';
import AnswerGrid from './AnswerGrid';
import Feedback from './Feedback';

const QuestionCard = () => {
    const { state, answerQuestion, nextQuestion } = useQuiz();
    const currentQ = state.questions[state.currentQuestionIndex];

    // Destructure for easier access
    const { type, correctAnswer, options } = currentQ;
    const { feedback } = state;

    const handleSelect = (id) => {
        if (feedback) return; // Prevent double clicking
        answerQuestion(id);
    };

    const isAudioQuestion = type === 'sound-name' || type === 'sound-image';
    const isImageOptions = type === 'sound-image';

    return (
        <div className="question-card animate-fade-in" style={{ position: 'relative' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                    {isAudioQuestion ? 'Identify the Bird Sound' : 'Identify this Bird'}
                </h2>
                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
                    <div
                        style={{
                            width: `${((state.currentQuestionIndex) / state.questions.length) * 100}%`,
                            height: '100%',
                            background: 'var(--color-secondary)',
                            borderRadius: '2px',
                            transition: 'width 0.3s ease'
                        }}
                    />
                </div>
            </div>

            {type === 'image-name' && (
                <QuizImage image={correctAnswer.image} alt="Mystery Bird" />
            )}

            {isAudioQuestion && (
                <QuizAudio key={correctAnswer.audio} audio={correctAnswer.audio} />
            )}

            <AnswerGrid
                options={options}
                onSelect={handleSelect}
                type={isImageOptions ? 'image' : 'text'}
                disabled={!!feedback}
            />

            {feedback && (
                <Feedback
                    isCorrect={feedback.isCorrect}
                    correctAnswer={feedback.correctAnswer}
                    onNext={nextQuestion}
                />
            )}
        </div>
    );
};

export default QuestionCard;
