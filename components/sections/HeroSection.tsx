import ColorBends from '../animations/ColorBends/ColorBends';
import GlitchText from '../animations/GlitchText';
import BlurText from '../animations/BlurText';
import CurvedLoop from '../animations/CurvedLoop/CurvedLoop';
import { motion } from 'framer-motion';
import './HeroSection.css';

export default function HeroSection() {
    return (
        <section id="home" className="hero-section">
            <div className="hero-background">
                <ColorBends
                    colors={['#00c2ff', '#33ff8c', '#ffc640', '#e54cff', '#6D28D9', '#4F46E5']}
                    speed={0.15}
                    scale={1.2}
                />
            </div>

            <div className="hero-curved-loop">
                <CurvedLoop
                    text="Developer • Designer • Creator • Innovator • "
                    radius={120}
                    fontSize="14px"
                />
            </div>

            <div className="hero-content">
                <div className="hero-subtitle">
                    <BlurText
                        text="Creative Web Developer & Designer"
                        delay={0.2}
                        className="gradient-text"
                    />
                </div>

                <GlitchText text="Matin Faal" />

                <div className="hero-tagline">
                    <BlurText
                        text="Crafting digital experiences with creativity and precision"
                        delay={0.5}
                        animateBy="words"
                    />
                </div>

                <motion.div
                    className="hero-cta"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                >
                    <a href="#work" className="btn btn-primary">
                        View My Work
                    </a>
                    <a href="#contact" className="btn btn-outline">
                        Get In Touch
                    </a>
                </motion.div>

                <motion.div
                    className="scroll-indicator"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                >
                    <div className="scroll-arrow"></div>
                </motion.div>
            </div>
        </section>
    );
}
