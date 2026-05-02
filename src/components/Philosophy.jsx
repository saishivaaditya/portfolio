import { useScrollReveal } from '../hooks/useScrollReveal';

const Philosophy = () => {
    const contentRef = useScrollReveal();
    const visualRef = useScrollReveal();

    return (
        <section id="philosophy" className="philosophy-section section-padding">
            <div className="container layout-split">
                <div ref={contentRef} className="split-content animate-on-scroll">
                    <h2 className="section-title">
                        My <span className="highlight">Philosophy</span>
                    </h2>
                    <p className="philosophy-text">
                        I believe great software isn’t built by waiting for perfect conditions — it’s built by starting, experimenting, and improving along the way. Code is not just instructions; it's the{' '}
                        <span className="highlight-text">architecture</span> of ideas turning into real solutions.
                    </p>
                    <p className="philosophy-text">
                        When solving complex problems, I focus on building first, learning fast, and iterating constantly. Progress in software development often comes from taking bold steps, testing ideas quickly, and refining them through experience.
                    </p>
                    <p className="philosophy-text">
                        The best systems are created by developers who are willing to move forward even before everything is fully figured out, because innovation happens in motion, not hesitation.
                    </p>
                    <p className="philosophy-quote highlight">
                        Sometimes you gotta run before you can walk.
                    </p>
                </div>
                <div
                    ref={visualRef}
                    className="split-visual animate-on-scroll"
                    style={{ '--animation-delay': '0.2s' }}
                >
                    <div className="binary-bg">
                        <span className="binary-digit bin-1">01101001</span>
                        <span className="binary-digit bin-2">10010110</span>
                        <span className="binary-digit bin-3">11100011</span>
                        <span className="binary-digit bin-4">00011100</span>
                        <span className="binary-digit bin-5">10101010</span>
                        <span className="binary-digit bin-6">01010101</span>
                        <span className="binary-digit bin-7">1100</span>
                        <span className="binary-digit bin-8">0011</span>
                    </div>
                    <div className="code-window glass-card">
                        <div className="window-header">
                            <span className="dot red"></span>
                            <span className="dot yellow"></span>
                            <span className="dot green"></span>
                        </div>
                        <pre>
                            <code>
                                <span className="keyword">function</span>{' '}
                                <span className="function">solveProblem</span>(challenge) {'{\n'}
                                {'    '}
                                <span className="keyword">const</span> solution ={' '}
                                <span className="keyword">new</span> <span className="class">Architecture</span>();
                                {'\n    '}
                                solution.<span className="method">optimize</span>(challenge);
                                {'\n    '}
                                <span className="keyword">return</span> solution.
                                <span className="method">deploy</span>();
                                {'\n}'}
                            </code>
                        </pre>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Philosophy;
