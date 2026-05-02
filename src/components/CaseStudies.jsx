import { useScrollReveal } from '../hooks/useScrollReveal';

const CaseStudies = () => {
    const headerRef = useScrollReveal();
    const project1Ref = useScrollReveal();
    const project2Ref = useScrollReveal();

    return (
        <section id="projects" className="projects-section section-padding">
            <div ref={headerRef} className="section-header animate-on-scroll">
                <h2 className="section-title">
                    Case <span className="highlight">Studies</span>
                </h2>
                <p className="section-subtitle">
                    A selection of my recent academic and personal work.
                </p>
            </div>

            <div className="projects-container">
                {/* Project 1 */}
                <div ref={project1Ref} className="project-card animate-on-scroll">
                    <div className="project-info">
                        <span className="project-number">01</span>
                        <h3 className="project-title">Uberised agriculture system</h3>
                        <p className="project-desc">
                            A smart digital platform that enables farmers to access agricultural
                            equipment such as tractors and machinery on a pay-per-use basis. The system integrates live GPS
                            tracking and an AI-driven billing system that automatically calculates charges based on actual
                            usage time. It also provides real-time machine health analytics, ensuring efficient equipment
                            utilization and reliable farm operations.
                        </p>
                        <div className="tech-stack">
                            <span>React</span>
                            <span>Firebase</span>
                            <span>TensorFlow</span>
                            <span>Arduino</span>
                        </div>
                    </div>
                    <div className="project-visual glass-card hover-glow">
                        <img src="/project1.png" alt="Uberised agriculture system Interface" className="project-img" />
                    </div>
                </div>

                {/* Project 2 */}
                <div
                    ref={project2Ref}
                    className="project-card reverse animate-on-scroll"
                >
                    <div className="project-info">
                        <span className="project-number">02</span>
                        <h3 className="project-title">Echo Core</h3>
                        <p className="project-desc">
                            A distributed system monitoring tool. Designed to aggregate logs
                            from microservices using advanced networking concepts.
                        </p>
                        <div className="tech-stack">
                            <span>Python</span>
                            <span>Docker</span>
                            <span>Redis</span>
                        </div>
                    </div>
                    <div className="project-visual glass-card hover-glow">
                        <div className="visual-placeholder">Project Image</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CaseStudies;
