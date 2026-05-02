import { useScrollReveal } from '../hooks/useScrollReveal';

const CreativeFocus = () => {
    const headerRef = useScrollReveal();
    const card1Ref = useScrollReveal();
    const card2Ref = useScrollReveal();
    const card3Ref = useScrollReveal();
    const card4Ref = useScrollReveal();

    return (
        <section id="focus" className="focus-section section-padding">
            <div ref={headerRef} className="section-header center animate-on-scroll">
                <h2 className="section-title">
                    Creative <span className="highlight">Focus</span>
                </h2>
                <p className="section-subtitle">Bridging theory and practical application.</p>
            </div>
            <div className="focus-grid">
                <div ref={card1Ref} className="focus-card animate-on-scroll">
                    <i className="fa-solid fa-code focus-icon"></i>
                    <h3>Core Programming</h3>
                    <p>
                        Strong foundation in <strong>C, C++, Java, and Python</strong> for
                        building robust applications and solving algorithmic challenges.
                    </p>
                </div>
                <div
                    ref={card2Ref}
                    className="focus-card animate-on-scroll"
                    style={{ '--animation-delay': '0.1s' }}
                >
                    <i className="fa-solid fa-layer-group focus-icon"></i>
                    <h3>Web Development</h3>
                    <p>
                        Creating responsive and interactive web experiences from the ground up
                        using modern web technologies.
                    </p>
                </div>
                <div
                    ref={card3Ref}
                    className="focus-card animate-on-scroll"
                    style={{ '--animation-delay': '0.2s' }}
                >
                    <i className="fa-solid fa-brain focus-icon"></i>
                    <h3>Exploring Data Science & ML</h3>
                    <p>
                        Curious and actively exploring the fields of Data Science and Machine
                        Learning to build intelligent systems.
                    </p>
                </div>
                <div
                    ref={card4Ref}
                    className="focus-card animate-on-scroll"
                    style={{ '--animation-delay': '0.3s' }}
                >
                    <i className="fa-solid fa-database focus-icon"></i>
                    <h3>Data & Analytics</h3>
                    <p>
                        Proficient in database management using <strong>SQL and Oracle</strong>,
                        alongside <strong>Tableau</strong> for business intelligence and data visualization.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default CreativeFocus;
