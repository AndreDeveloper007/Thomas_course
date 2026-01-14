import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';

const QuizAudio = ({ audio }) => {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const togglePlay = () => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    const handleEnded = () => {
        setIsPlaying(false);
    };

    return (
        <div className="quiz-audio-container" style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div
                className="audio-visualizer"
                style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    background: isPlaying ? 'var(--color-accent)' : 'rgba(255,255,255,0.1)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginBottom: '1.5rem',
                    transition: 'all 0.3s ease',
                    boxShadow: isPlaying ? '0 0 30px var(--color-accent)' : 'none',
                    cursor: 'pointer'
                }}
                onClick={togglePlay}
            >
                {isPlaying ? <Pause size={48} color="#fff" /> : <Play size={48} color="#fff" style={{ marginLeft: '8px' }} />}
            </div>

            <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>
                {isPlaying ? 'Listening...' : 'Tap to listen to the song'}
            </p>

            <audio
                ref={audioRef}
                src={audio}
                onEnded={handleEnded}
                style={{ display: 'none' }}
            />
        </div>
    );
};

export default QuizAudio;
