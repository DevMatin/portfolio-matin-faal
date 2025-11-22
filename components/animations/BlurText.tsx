'use client';

import { useRef, useEffect } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import './BlurText.css';

interface BlurTextProps {
    text: string;
    className?: string;
    delay?: number;
    animateBy?: 'words' | 'letters';
}

export default function BlurText({
    text,
    className = '',
    delay = 0,
    animateBy = 'words'
}: BlurTextProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });
    const controls = useAnimation();

    useEffect(() => {
        if (isInView) {
            controls.start('visible');
        }
    }, [isInView, controls]);

    const elements = animateBy === 'words' ? text.split(' ') : text.split('');

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.05, delayChildren: delay * i },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            transition: {
                duration: 0.4,
            },
        },
        hidden: {
            opacity: 0,
            filter: 'blur(10px)',
            y: 20,
            transition: {
                duration: 0.4,
            },
        },
    };

    return (
        <motion.div
            ref={ref}
            className={`blur-text-container ${className}`}
            variants={container}
            initial="hidden"
            animate={controls}
        >
            {elements.map((el, index) => (
                <motion.span
                    variants={child}
                    key={index}
                    className="blur-text-element"
                    style={{ display: 'inline-block', marginRight: '0.25em' }}
                >
                    {el === ' ' ? '\u00A0' : el}
                </motion.span>
            ))}
        </motion.div>
    );
}
