'use client';

import { motion } from 'framer-motion';
import './BounceCards.css';

interface BounceCardProps {
    title: string;
    icon?: string;
    color?: string;
    delay?: number;
}

export default function BounceCard({
    title,
    icon,
    color = 'var(--color-accent-purple)',
    delay = 0
}: BounceCardProps) {
    return (
        <motion.div
            className="bounce-card"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: delay
            }}
            whileHover={{
                scale: 1.1,
                rotate: Math.random() * 10 - 5,
                transition: { type: "spring", stiffness: 400, damping: 10 }
            }}
            whileTap={{ scale: 0.9 }}
            style={{ '--card-color': color } as React.CSSProperties}
        >
            <div className="bounce-card-content">
                {icon && <span className="bounce-card-icon">{icon}</span>}
                <span className="bounce-card-title">{title}</span>
            </div>
            <div className="bounce-card-bg"></div>
        </motion.div>
    );
}
