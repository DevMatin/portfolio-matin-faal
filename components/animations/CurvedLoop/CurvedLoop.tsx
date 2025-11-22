import { motion } from 'framer-motion';
import './CurvedLoop.css';

interface CurvedLoopProps {
    text?: string;
    className?: string;
    radius?: number;
    fontSize?: string;
}

export default function CurvedLoop({
    text = 'Developer • Designer • Creator • ',
    className = '',
    radius = 100,
    fontSize = '16px'
}: CurvedLoopProps) {
    const chars = text.split('');

    return (
        <div className={`curved-loop ${className}`} style={{ width: radius * 2, height: radius * 2 }}>
            {chars.map((char, i) => (
                <motion.span
                    key={i}
                    className="curved-loop-char"
                    style={{
                        transform: `rotate(${i * (360 / chars.length)}deg)`,
                        transformOrigin: `0 ${radius}px`,
                        fontSize: fontSize,
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.02 }}
                >
                    {char}
                </motion.span>
            ))}
        </div>
    );
}
