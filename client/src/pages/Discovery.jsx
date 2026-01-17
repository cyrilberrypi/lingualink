import { Search } from 'lucide-react';

const Discovery = () => {
    return (
        <div className="container">
            <header style={{ marginBottom: '2rem' }}>
                <h1>Find Partners</h1>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                        <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search by name or language..."
                            style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 3rem', borderRadius: '8px', border: '1px solid var(--color-border)', background: 'var(--color-bg-surface)', color: 'white' }}
                        />
                    </div>
                    <button className="btn btn-primary">Filter</button>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                {/* Mock Users */}
                {[1, 2, 3, 4].map(id => (
                    <div key={id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--color-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>U{id}</div>
                            <div>
                                <h4>User {id}</h4>
                                <small style={{ color: 'var(--color-text-muted)' }}>Teaches Spanish • Learns English</small>
                            </div>
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Hey! I'm looking for a partner to practice English conversation.</p>
                        <button className="btn btn-primary" style={{ marginTop: 'auto', width: '100%', justifyContent: 'center' }}>Connect</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Discovery;
