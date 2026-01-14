import React from 'react';

const QuizImage = ({ image, alt }) => {
    return (
        <div className="quiz-image-container" style={{ marginBottom: '2rem' }}>
            <img
                src={image}
                alt={alt || "Bird"}
                style={{
                    width: '100%',
                    maxHeight: '400px',
                    objectFit: 'cover',
                    borderRadius: '16px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                    border: '2px solid rgba(255,255,255,0.1)'
                }}
            />
        </div>
    );
};

export default QuizImage;
