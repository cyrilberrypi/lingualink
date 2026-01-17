const Profile = () => {
    // Mock user
    const user = {
        full_name: "Jane Doe",
        email: "jane@example.com",
        bio: "Language enthusiast learning Spanish and teaching English.",
        languages: [
            { code: 'ES', name: 'Spanish', proficiency: 'Intermediate', type: 'Learner' },
            { code: 'EN', name: 'English', proficiency: 'Native', type: 'Teacher' }
        ]
    };

    return (
        <div className="container">
            <header style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '3rem' }}>
                <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 'bold' }}>
                    {user.full_name.charAt(0)}
                </div>
                <div>
                    <h1>{user.full_name}</h1>
                    <p style={{ color: 'var(--color-text-muted)' }}>{user.bio}</p>
                </div>
                <button className="btn btn-primary" style={{ marginLeft: 'auto' }}>Edit Profile</button>
            </header>

            <section>
                <h2>Languages</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                    {user.languages.map((lang, idx) => (
                        <div key={idx} className="card">
                            <h3>{lang.name}</h3>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                                <span style={{ padding: '0.25rem 0.5rem', borderRadius: '4px', background: 'var(--color-bg-base)', fontSize: '0.875rem' }}>{lang.proficiency}</span>
                                <span style={{ padding: '0.25rem 0.5rem', borderRadius: '4px', background: lang.type === 'Teacher' ? 'var(--color-secondary)' : 'var(--color-accent)', color: 'var(--color-bg-base)', fontSize: '0.875rem', fontWeight: 'bold' }}>{lang.type}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Profile;
