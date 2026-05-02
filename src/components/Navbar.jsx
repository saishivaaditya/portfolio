import { useState, useEffect } from 'react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <a href="#" className="logo">
                    <span>Ettaboina</span>
                </a>
                <nav>
                    <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                        <li>
                            <a href="#hero" className="nav-link" onClick={closeMenu}>
                                About
                            </a>
                        </li>
                        <li>
                            <a href="#focus" className="nav-link" onClick={closeMenu}>
                                Focus
                            </a>
                        </li>
                        <li>
                            <a href="#education" className="nav-link" onClick={closeMenu}>
                                Education
                            </a>
                        </li>
                        <li>
                            <a href="#profiles" className="nav-link" onClick={closeMenu}>
                                Profiles
                            </a>
                        </li>
                        <li>
                            <a href="#courses" className="nav-link" onClick={closeMenu}>
                                Courses
                            </a>
                        </li>
                        <li>
                            <a href="#projects" className="nav-link" onClick={closeMenu}>
                                Projects
                            </a>
                        </li>
                        <li>
                            <a href="/CV.pdf" target="_blank" rel="noopener noreferrer" className="nav-link" onClick={closeMenu}>
                                Resume
                            </a>
                        </li>
                        <li>
                            <a href="#contact" className="nav-link btn-primary" onClick={closeMenu}>
                                Let's Talk
                            </a>
                        </li>
                    </ul>
                    <div
                        className={`hamburger ${isMenuOpen ? 'active' : ''}`}
                        onClick={toggleMenu}
                    >
                        <span className="bar"></span>
                        <span className="bar"></span>
                        <span className="bar"></span>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
