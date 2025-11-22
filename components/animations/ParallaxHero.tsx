'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './ParallaxHero.css';

interface ParallaxHeroProps {
    children: React.ReactNode;
}

export default function ParallaxHero({ children }: ParallaxHeroProps) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start start', 'end start'],
    });

    const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0]);

    return (
        <div ref={ref} className="parallax-hero">
            {/* Animated Background Layers */}
            <motion.div className="parallax-layer layer-1" style={{ y: y1 }}>
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
            </motion.div>

            <motion.div className="parallax-layer layer-2" style={{ y: y2 }}>
                <div className="gradient-orb orb-3"></div>
            </motion.div>

            {/* Grid Pattern */}
            <div className="grid-pattern"></div>

            {/* Content */}
            <motion.div className="parallax-content" style={{ opacity }}>
                {children}
            </motion.div>
        </div>
    );
}
