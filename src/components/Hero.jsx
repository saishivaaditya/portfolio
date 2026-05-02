import { useScrollReveal } from '../hooks/useScrollReveal';

const Hero = () => {
    const subtitleRef = useScrollReveal();
    const titleRef = useScrollReveal({ threshold: 0.1 });
    const descRef = useScrollReveal();
    const actionsRef = useScrollReveal();
    const visualRef = useScrollReveal();

    return (
        <section id="hero" className="hero-section">
            <div className="hero-content">
                <p ref={subtitleRef} className="subtitle animate-on-scroll">
                    Introduction
                </p>
                <h1 ref={titleRef} className="main-title animate-on-scroll">
                    Hi, I'm <span className="highlight">Sai Shiva Aditya.</span>
                </h1>
                <p ref={descRef} className="hero-desc animate-on-scroll">
                    I design and build <span className="highlight-text">software experiences</span> that blend theoretical knowledge, imagination, and efficient algorithms. I am also an exploring Data Science (ML) Enthusiast.
                </p>
                <div ref={actionsRef} className="hero-actions animate-on-scroll">
                    <a href="#projects" className="btn btn-primary">
                        View Projects <i className="fa-solid fa-arrow-right"></i>
                    </a>
                    <a href="/CV.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                        <i className="fa-solid fa-download"></i> Download CV
                    </a>
                    <a href="#contact" className="btn btn-secondary">
                        Contact Me
                    </a>
                </div>
            </div>
            <div
                ref={visualRef}
                className="hero-visual animate-on-scroll"
                style={{ '--animation-delay': '0.2s' }}
            >
                <div className="visual-element visual-1"></div>
                <div className="visual-element visual-2"></div>
                <div className="visual-element profile-img-card">
                    <img src="/image.png" alt="Sai Shiva Aditya Ettaboina" className="profile-img" />
                </div>
            </div>
        </section>
    );
};

export default Hero;
