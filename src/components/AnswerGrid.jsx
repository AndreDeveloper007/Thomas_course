import React from 'react';

const AnswerGrid = ({ options, onSelect, type = 'text', disabled = false }) => {
    return (
        <div
            className="answer-grid"
            style={{
                display: 'grid',
                gridTemplateColumns: type === 'image' ? 'repeat(2, 1fr)' : 'repeat(2, 1fr)',
                gap: '1rem',
                width: '100%'
            }}
        >
            {options.map((option) => (
                <button
                    key={option.id}
                    onClick={() => !disabled && onSelect(option.id)}
                    disabled={disabled}
                    className="answer-card glass-panel"
                    style={{
                        padding: type === 'image' ? '1rem' : '1.5rem',
                        textAlign: 'center',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px',
                        transition: 'transform 0.2s, background 0.2s',
                        cursor: disabled ? 'default' : 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                    onMouseEnter={(e) => !disabled && (e.currentTarget.style.transform = 'translateY(-4px)', e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                    onMouseLeave={(e) => !disabled && (e.currentTarget.style.transform = 'translateY(0)', e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
                >
                    {type === 'image' ? (
                        <img
                            src={option.image}
                            alt={option.commonName}
                            style={{
                                width: '100%',
                                aspectRatio: '1/1',
                                objectFit: 'cover',
                                borderRadius: '8px',
                                marginBottom: '0.5rem'
                            }}
                        />
                    ) : (
                        <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>{option.commonName}</span>
                    )}
                </button>
            ))}
        </div>
    );
};

export default AnswerGrid;
