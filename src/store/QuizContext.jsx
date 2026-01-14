import React, { createContext, useContext, useReducer } from 'react';
import { birds } from '../data/birds';

const QuizContext = createContext();

const initialState = {
    isActive: false,
    isFinished: false,
    questions: [],
    currentQuestionIndex: 0,
    score: 0,
    feedback: null, // { isCorrect: boolean, correctAnswer: object }
    config: {
        totalQuestions: 5,
    },
};

function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

function generateQuestions(count) {
    const allBirds = birds;
    const questions = [];

    for (let i = 0; i < count; i++) {
        // Pick a random bird as the correct answer
        const correctBird = allBirds[Math.floor(Math.random() * allBirds.length)];

        // Pick 3 distractors
        const otherBirds = allBirds.filter(b => b.id !== correctBird.id);
        const distractors = shuffle(otherBirds).slice(0, 3);
        const options = shuffle([correctBird, ...distractors]);

        // Randomize question type: 0 = Image->Name, 1 = Sound->Name, 2 = Sound->Image
        const type = Math.floor(Math.random() * 3);
        // Manual override for testing if needed, but random is good.

        questions.push({
            id: i,
            type: type === 0 ? 'image-name' : (type === 1 ? 'sound-name' : 'sound-image'),
            correctAnswer: correctBird,
            options: options
        });
    }

    return questions;
}

function quizReducer(state, action) {
    switch (action.type) {
        case 'START_QUIZ': {
            return {
                ...state,
                isActive: true,
                isFinished: false,
                score: 0,
                currentQuestionIndex: 0,
                feedback: null,
                questions: generateQuestions(state.config.totalQuestions),
            };
        }
        case 'ANSWER_QUESTION': {
            // payload: { selectedId }
            const currentQ = state.questions[state.currentQuestionIndex];
            const isCorrect = action.payload.selectedId === currentQ.correctAnswer.id;
            return {
                ...state,
                score: isCorrect ? state.score + 1 : state.score,
                feedback: {
                    isCorrect,
                    correctAnswer: currentQ.correctAnswer
                }
            };
        }
        case 'NEXT_QUESTION': {
            if (state.currentQuestionIndex + 1 >= state.questions.length) {
                return { ...state, isActive: false, isFinished: true, feedback: null };
            }
            return {
                ...state,
                currentQuestionIndex: state.currentQuestionIndex + 1,
                feedback: null
            };
        }
        case 'SET_CONFIG': {
            return {
                ...state,
                config: { ...state.config, ...action.payload }
            };
        }
        case 'RESET': {
            return initialState;
        }
        default:
            return state;
    }
}

export function QuizProvider({ children }) {
    const [state, dispatch] = useReducer(quizReducer, initialState);

    const startQuiz = () => dispatch({ type: 'START_QUIZ' });
    const answerQuestion = (selectedId) => dispatch({ type: 'ANSWER_QUESTION', payload: { selectedId } });
    const nextQuestion = () => dispatch({ type: 'NEXT_QUESTION' });
    const setTotalQuestions = (count) => dispatch({ type: 'SET_CONFIG', payload: { totalQuestions: count } });
    const resetQuiz = () => dispatch({ type: 'RESET' });

    return (
        <QuizContext.Provider value={{ state, startQuiz, answerQuestion, nextQuestion, setTotalQuestions, resetQuiz }}>
            {children}
        </QuizContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useQuiz() {
    return useContext(QuizContext);
}
