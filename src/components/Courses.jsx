import { useScrollReveal } from '../hooks/useScrollReveal';

const Courses = () => {
    const headerRef = useScrollReveal();
    const card1Ref = useScrollReveal();
    const card2Ref = useScrollReveal();
    const card3Ref = useScrollReveal();
    const card4Ref = useScrollReveal();

    return (
        <section id="courses" className="courses-section section-padding">
            <div ref={headerRef} className="section-header center animate-on-scroll">
                <h2 className="section-title">
                    Courses <span className="highlight">Completed</span>
                </h2>
                <p className="section-subtitle">Certifications and learning milestones.</p>
            </div>
            <div className="courses-container">
                <div ref={card1Ref} className="course-item glass-card animate-on-scroll">
                    <i className="fa-solid fa-certificate course-icon"></i>
                    <div className="course-info">
                        <h3>NPTEL: IoT & Reliability Engineering</h3>
                        <p>Specialized training certificates from NPTEL in Internet of Things and system reliability.</p>
                    </div>
                </div>
                <div ref={card2Ref} className="course-item glass-card animate-on-scroll" style={{ '--animation-delay': '0.1s' }}>
                    <i className="fa-solid fa-chart-column course-icon"></i>
                    <div className="course-info">
                        <h3>Tableau Desktop Specialist</h3>
                        <p>Visualization and analytics using Tableau for data-driven insights.</p>
                    </div>
                </div>
                <div ref={card3Ref} className="course-item glass-card animate-on-scroll" style={{ '--animation-delay': '0.2s' }}>
                    <i className="fa-solid fa-robot course-icon"></i>
                    <div className="course-info">
                        <h3>Introduction to Generative AI</h3>
                        <p>IBM SkillsBuild certification covering foundational concepts of GenAI.</p>
                    </div>
                </div>
                <div ref={card4Ref} className="course-item glass-card animate-on-scroll" style={{ '--animation-delay': '0.3s' }}>
                    <i className="fa-solid fa-microchip course-icon"></i>
                    <div className="course-info">
                        <h3>Digital Application Fundamentals (STEM)</h3>
                        <p>NASSCOM certification focusing on core digital and STEM applications.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Courses;
