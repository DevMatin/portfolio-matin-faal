'use client';

import { useEffect, useRef } from 'react';
import './LightRays.css';

export default function LightRays() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const x = (clientX / window.innerWidth) * 100;
            const y = (clientY / window.innerHeight) * 100;

            container.style.setProperty('--mouse-x', `${x}%`);
            container.style.setProperty('--mouse-y', `${y}%`);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div ref={containerRef} className="light-rays-container">
            <div className="light-ray ray-1"></div>
            <div className="light-ray ray-2"></div>
            <div className="light-ray ray-3"></div>
            <div className="light-ray ray-4"></div>
            <div className="light-source"></div>
        </div>
    );
}
