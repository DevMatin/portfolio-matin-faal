'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './CurvedText.css';

interface CurvedTextProps {
    text: string;
    radius?: number;
    fontSize?: string;
    letterSpacing?: number;
}

export default function CurvedText({
    text,
    radius = 100,
    fontSize = '1rem',
    letterSpacing = 10
}: CurvedTextProps) {
    const [rotation, setRotation] = useState(0);
    const characters = text.split('');
    const degree = 360 / characters.length;

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            setRotation(scrollY * 0.2);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div
            className="curved-text-container"
            style={{
                width: radius * 2,
                height: radius * 2,
            }}
        >
            <motion.div
                className="curved-text-inner"
                animate={{ rotate: rotation }}
                transition={{ type: "spring", stiffness: 0, damping: 0 }}
                style={{
                    width: '100%',
                    height: '100%',
                }}
            >
                {characters.map((char, i) => (
                    <span
                        key={i}
                        className="curved-char"
                        style={{
                            height: `${radius}px`,
                            transform: `rotate(${i * degree}deg)`,
                            transformOrigin: `0 ${radius}px`,
                            fontSize: fontSize,
                        }}
                    >
                        {char}
                    </span>
                ))}
            </motion.div>
        </div>
    );
}
