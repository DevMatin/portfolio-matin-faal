import ScrollReveal from '../animations/ScrollReveal';
import SpotlightCard from '../animations/SpotlightCard';
import './WorkSection.css';

export default function WorkSection() {
    const projects = [
        {
            title: 'Project Alpha',
            description: 'Ein innovatives Web-Projekt mit modernen Technologien und beeindruckenden Animationen.',
            tags: ['React', 'Next.js', 'Framer Motion']
        },
        {
            title: 'Design System',
            description: 'Umfassendes Design-System für eine konsistente User Experience über alle Plattformen.',
            tags: ['Figma', 'UI/UX', 'Design Tokens']
        },
        {
            title: 'E-Commerce Platform',
            description: 'Vollständige E-Commerce-Lösung mit Zahlungsintegration und Echtzeit-Updates.',
            tags: ['TypeScript', 'Node.js', 'Stripe']
        },
        {
            title: 'Mobile App',
            description: 'Cross-platform mobile App mit nativer Performance und modernem Design.',
            tags: ['React Native', 'Firebase', 'Animation']
        },
        {
            title: 'Dashboard Analytics',
            description: 'Datenvisualisierungs-Dashboard für komplexe Business-Metriken.',
            tags: ['D3.js', 'Charts', 'Real-time']
        },
        {
            title: 'Brand Identity',
            description: 'Komplette Brand Identity mit Logo, Farbpalette und Design-Guidelines.',
            tags: ['Branding', 'Illustrator', 'Design']
        }
    ];

    return (
        <section id="work" className="section work-section">
            <div className="container">
                <ScrollReveal>
                    <h2 className="section-title gradient-text">Featured Work</h2>
                    <p className="section-subtitle">
                        Eine Auswahl meiner neuesten Projekte und kreatives Arbeiten
                    </p>
                </ScrollReveal>

                <div className="work-grid">
                    {projects.map((project, index) => (
                        <SpotlightCard
                            key={index}
                            title={project.title}
                            description={project.description}
                            tags={project.tags}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
