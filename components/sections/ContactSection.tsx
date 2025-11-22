import ScrollReveal from '../animations/ScrollReveal';
import { motion } from 'framer-motion';
import './ContactSection.css';

export default function ContactSection() {
    const socialLinks = [
        { name: 'GitHub', url: '#', icon: '💻' },
        { name: 'LinkedIn', url: '#', icon: '💼' },
        { name: 'Email', url: 'mailto:contact@matinfaal.com', icon: '📧' }
    ];

    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <ScrollReveal>
                    <h2 className="section-title gradient-text">Let's Connect</h2>
                    <p className="section-subtitle">
                        Haben Sie ein Projekt im Kopf? Lassen Sie uns darüber sprechen!
                    </p>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                    <div className="contact-content">
                        <div className="contact-card glass-card">
                            <h3>Get In Touch</h3>
                            <p>
                                Ich bin immer offen für neue Projekte und spannende
                                Zusammenarbeiten. Kontaktieren Sie mich gerne!
                            </p>

                            <div className="social-links">
                                {socialLinks.map((link, index) => (
                                    <motion.a
                                        key={index}
                                        href={link.url}
                                        className="social-link"
                                        whileHover={{ scale: 1.05, y: -3 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <span className="social-icon">{link.icon}</span>
                                        <span className="social-name">{link.name}</span>
                                    </motion.a>
                                ))}
                            </div>

                            <a href="mailto:contact@matinfaal.com" className="btn btn-primary contact-cta">
                                Send Message
                            </a>
                        </div>
                    </div>
                </ScrollReveal>
            </div>

            <div className="footer">
                <p>© 2025 Matin Faal. All rights reserved.</p>
            </div>
        </section>
    );
}
