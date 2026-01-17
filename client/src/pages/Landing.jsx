import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <div className="landing-page" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
            <header style={{ marginBottom: '4rem' }}>
                <h1>Connect Globally, Speak Locally.</h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', maxWidth: '600px', margin: '1rem auto' }}>
                    LinguaLink connects you with language partners around the world for immersive practice and cultural exchange.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
                    <Link to="/register" className="btn btn-primary">Get Started</Link>
                    <Link to="/login" className="btn btn-ghost">Login</Link>
                </div>
            </header>

            <section className="features container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <div className="card">
                    <h3>Smart Matching</h3>
                    <p>Find partners based on language goals, proficiency, and interests.</p>
                </div>
                <div className="card">
                    <h3>Real-time Chat</h3>
                    <p>Practice via text and voice messages instantly.</p>
                </div>
                <div className="card">
                    <h3>Track Progress</h3>
                    <p>Monitor your fluency journey with detailed stats.</p>
                </div>
            </section>
        </div>
    );
};

export default Landing;
