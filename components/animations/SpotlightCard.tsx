'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import './SpotlightCard.css';

interface SpotlightCardProps {
    title: string;
    description: string;
    tags?: string[];
    imageUrl?: string;
}

export default function SpotlightCard({
    title,
    description,
    tags = [],
    imageUrl
}: SpotlightCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setMousePosition({ x, y });
    };

    return (
        <motion.div
            ref={cardRef}
            className="spotlight-card"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -8 }}
        >
            {/* Spotlight Effect */}
            {isHovered && (
                <div
                    className="spotlight"
                    style={{
                        left: `${mousePosition.x}px`,
                        top: `${mousePosition.y}px`,
                    }}
                />
            )}

            {/* Card Content */}
            <div className="spotlight-card-inner">
                {imageUrl && (
                    <div className="spotlight-card-image">
                        <img src={imageUrl} alt={title} />
                    </div>
                )}

                <div className="spotlight-card-content">
                    <h3 className="spotlight-card-title">{title}</h3>
                    <p className="spotlight-card-description">{description}</p>

                    {tags.length > 0 && (
                        <div className="spotlight-card-tags">
                            {tags.map((tag, index) => (
                                <span key={index} className="tag">{tag}</span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Iridescent Border */}
            <div className="spotlight-card-border"></div>
        </motion.div>
    );
}
