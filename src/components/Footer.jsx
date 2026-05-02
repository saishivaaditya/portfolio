import { useScrollReveal } from '../hooks/useScrollReveal';

const Footer = () => {
    const contentRef = useScrollReveal();

    return (
        <footer id="contact" className="footer section-padding">
            <div ref={contentRef} className="footer-content animate-on-scroll">
                <h2 className="footer-title">
                    Let's <span className="highlight">Create</span> Together
                </h2>
                <p className="footer-desc">
                    Open for internships, junior dev roles, and collaborative open-source
                    projects.
                </p>
                <p className="footer-tagline">
                    Let's build something that <span className="highlight-text">scales</span>{' '}
                    — inside and out.
                </p>

                <div className="contact-links">
                    <a href="mailto:saishivaaditya@gmail.com" className="contact-link">
                        <i className="fa-regular fa-envelope"></i> saishivaaditya@gmail.com
                    </a>
                    <a
                        href="https://github.com/saishivaaditya"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-link"
                    >
                        <i className="fa-brands fa-github"></i> github.com/saishivaaditya
                    </a>
                    <a
                        href="https://www.linkedin.com/in/saishivaaditya"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-link"
                    >
                        <i className="fa-brands fa-linkedin"></i> linkedin.com/in/saishivaaditya
                    </a>
                </div>
            </div>
            <div className="footer-bottom center">
                <p>&copy; 2026 Sai Shiva Aditya Ettaboina. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
