const Dashboard = () => {
    return (
        <div className="dashboard-container">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1>Welcome back, User!</h1>
                    <p style={{ color: 'var(--color-text-muted)' }}>Here's what's happening with your languages today.</p>
                </div>
                <button className="btn btn-primary">Find New Partner</button>
            </header>

            <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card">
                    <h3>Total Connections</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>12</p>
                </div>
                <div className="card">
                    <h3>Minutes Practiced</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-secondary)' }}>340</p>
                </div>
                <div className="card">
                    <h3>Messages Sent</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-accent)' }}>1,204</p>
                </div>
            </div>

            <div className="recent-activity">
                <h3 style={{ marginBottom: '1rem' }}>Recent Messages</h3>
                <div className="card">
                    <p>No new messages.</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
