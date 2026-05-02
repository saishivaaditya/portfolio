import { useScrollReveal } from '../hooks/useScrollReveal';

const Education = () => {
    const headerRef = useScrollReveal();
    const item1Ref = useScrollReveal();
    const item2Ref = useScrollReveal();
    const item3Ref = useScrollReveal();

    return (
        <section id="education" className="education-section section-padding">
            <div ref={headerRef} className="section-header center animate-on-scroll">
                <h2 className="section-title">
                    My <span className="highlight">Education</span>
                </h2>
                <p className="section-subtitle">The theoretical foundation of my journey.</p>
            </div>

            <div className="container">
                <div className="timeline">
                    {/* Education Item 1 */}
                    <div ref={item1Ref} className="timeline-item animate-on-scroll">
                        <div className="timeline-dot"></div>
                        <div className="timeline-content glass-card">
                            <span className="timeline-date">2024 - 2028 (Expected)</span>
                            <h3 className="timeline-title">B.Tech in Computer Science Engineering</h3>
                            <h4 className="timeline-subtitle">VNRVJIET</h4>
                            <p>
                                Focusing on core programming principles, software architecture, and algorithm design. Actively exploring Data Science and Machine Learning as complementary fields of study.
                            </p>
                            <div className="education-stats">
                                <span className="stat-label">CGPA:</span> <span className="stat-value">7.9 / 10.0</span>
                            </div>
                        </div>
                    </div>

                    {/* Education Item 2 */}
                    <div
                        ref={item2Ref}
                        className="timeline-item animate-on-scroll"
                        style={{ '--animation-delay': '0.1s' }}
                    >
                        <div className="timeline-dot"></div>
                        <div className="timeline-content glass-card">
                            <span className="timeline-date">2022 - 2024</span>
                            <h3 className="timeline-title">Pre-University</h3>
                            <h4 className="timeline-subtitle">Bansal junior college</h4>
                            <p>
                                Developed a strong foundation in Mathematics, Physics, and analytical problem solving, paving the way for advanced engineering studies.
                            </p>
                            <div className="education-stats">
                                <span className="stat-label">Percentage:</span> <span className="stat-value">96.9%</span>
                            </div>
                        </div>
                    </div>

                    {/* Education Item 3 */}
                    <div
                        ref={item3Ref}
                        className="timeline-item animate-on-scroll"
                        style={{ '--animation-delay': '0.2s' }}
                    >
                        <div className="timeline-dot"></div>
                        <div className="timeline-content glass-card">
                            <span className="timeline-date">2017 - 2022</span>
                            <h3 className="timeline-title">Secondary School</h3>
                            <h4 className="timeline-subtitle">JAWAHAR NAVODAYA VIDYALAYA</h4>
                            <p>
                                Built the preliminary academic discipline and curiosity required for technical and scientific pursuits.
                            </p>
                            <div className="education-stats">
                                <span className="stat-label">Percentage:</span> <span className="stat-value">84.4%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
