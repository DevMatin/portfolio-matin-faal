import ScrollReveal from '../animations/ScrollReveal';
import BounceCard from '../animations/BounceCards';
import BlurText from '../animations/BlurText';
import './AboutSection.css';

export default function AboutSection() {
    const skills = [
        { title: 'Webflow', icon: 'W', color: '#4353FF' },
        { title: 'WordPress', icon: 'WP', color: '#21759B' },
        { title: 'n8n', icon: '⚡', color: '#EA4B71' },
        { title: 'Automation', icon: '⚙️', color: '#FF9F1C' },
        { title: 'Figma', icon: '🎨', color: '#F24E1E' },
        { title: 'UI/UX', icon: '✨', color: '#A855F7' },
        { title: 'React', icon: '⚛️', color: '#61DAFB' },
        { title: 'Next.js', icon: '▲', color: '#ffffff' },
    ];

    return (
        <section id="about" className="section about-section">
            <div className="container">
                <ScrollReveal>
                    <h2 className="section-title gradient-text">About Me</h2>
                </ScrollReveal>

                <div className="about-content">
                    <ScrollReveal delay={0.2}>
                        <div className="iridescent-border">
                            <div className="iridescent-border-inner">
                                <div className="about-text">
                                    <BlurText
                                        text="Hallo! Ich bin Matin Faal, ein erfahrener Web Designer & Automation Expert. Ich baue nicht nur Websites, sondern effiziente digitale Systeme."
                                        animateBy="words"
                                        delay={0.1}
                                    />
                                    <br /><br />
                                    <BlurText
                                        text="Mit Webflow und WordPress erstelle ich visuell beeindruckende Frontends, während ich im Hintergrund mit n8n komplexe Workflows automatisiere. So sparen Sie Zeit und Ihr Business läuft auf Autopilot."
                                        animateBy="words"
                                        delay={0.2}
                                    />
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.4}>
                        <h3 className="skills-title">Core Expertise & Tech Stack</h3>
                        <div className="skills-grid">
                            {skills.map((skill, index) => (
                                <BounceCard
                                    key={index}
                                    title={skill.title}
                                    icon={skill.icon}
                                    color={skill.color}
                                    delay={index * 0.1}
                                />
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
