'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './GlitchText.css';

interface GlitchTextProps {
    text: string;
    className?: string;
}

export default function GlitchText({ text, className = '' }: GlitchTextProps) {
    const [isGlitching, setIsGlitching] = useState(false);

    useEffect(() => {
        // Random glitch intervals
        const glitchInterval = setInterval(() => {
            setIsGlitching(true);
            setTimeout(() => setIsGlitching(false), 200);
        }, 3000 + Math.random() * 2000);

        return () => clearInterval(glitchInterval);
    }, []);

    return (
        <div className={`glitch-container ${className}`}>
            <motion.h1
                className={`glitch-text ${isGlitching ? 'glitching' : ''}`}
                data-text={text}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
            >
                {text}
            </motion.h1>
        </div>
    );
}
