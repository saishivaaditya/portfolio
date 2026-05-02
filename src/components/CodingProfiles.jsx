import { useScrollReveal } from '../hooks/useScrollReveal';

const CodingProfiles = () => {
    const headerRef = useScrollReveal();
    const card1Ref = useScrollReveal();
    const card2Ref = useScrollReveal();
    const card3Ref = useScrollReveal();

    return (
        <section id="profiles" className="profiles-section section-padding">
            <div ref={headerRef} className="section-header center animate-on-scroll">
                <h2 className="section-title">
                    Coding <span className="highlight">Profiles</span>
                </h2>
                <p className="section-subtitle">Platforms where I hone my algorithmic and problem-solving skills.</p>
            </div>
            <div className="focus-grid">
                <a
                    ref={card1Ref}
                    href="https://leetcode.com/u/saishivaaditya/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-card profile-card animate-on-scroll"
                >
                    <div className="profile-icon icon-leetcode">
                        <i className="fa-solid fa-code"></i>
                    </div>
                    <h3>LeetCode</h3>
                    <p>Solving complex data structure and algorithms problems consistently.</p>
                    <span className="profile-link">View Profile <i className="fa-solid fa-arrow-right"></i></span>
                </a>
                <a
                    ref={card2Ref}
                    href="https://www.codechef.com/users/saishivaaditya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-card profile-card animate-on-scroll"
                    style={{ '--animation-delay': '0.1s' }}
                >
                    <div className="profile-icon icon-codechef">
                        <i className="fa-solid fa-utensils"></i>
                    </div>
                    <h3>CodeChef</h3>
                    <p>Participating in competitive programming contests and challenges.</p>
                    <span className="profile-link">View Profile <i className="fa-solid fa-arrow-right"></i></span>
                </a>
                <a
                    ref={card3Ref}
                    href="https://smartinterviews.in/profile/saishivaaditya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-card profile-card animate-on-scroll"
                    style={{ '--animation-delay': '0.2s' }}
                >
                    <div className="profile-icon icon-smartinterviews">
                        <i className="fa-solid fa-laptop-code"></i>
                    </div>
                    <h3>SmartInterviews</h3>
                    <p>Training intensely on interview-specific problem solving patterns.</p>
                    <span className="profile-link">View Profile <i className="fa-solid fa-arrow-right"></i></span>
                </a>
            </div>
        </section>
    );
};

export default CodingProfiles;
