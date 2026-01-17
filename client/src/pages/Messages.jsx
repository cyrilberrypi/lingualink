const Messages = () => {
    return (
        <div className="container" style={{ height: 'calc(100vh - 4rem)', display: 'flex', gap: '1rem' }}>
            <div className="card" style={{ width: '300px', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ marginBottom: '1rem' }}>Conversations</h3>
                <div style={{ flex: 1, overflowY: 'auto' }}>
                    {/* Mock List */}
                    <div style={{ padding: '0.75rem', borderBottom: '1px solid var(--color-border)', cursor: 'pointer' }}>
                        <strong>User 1</strong>
                        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Hello! How are you?</p>
                    </div>
                </div>
            </div>
            <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)', marginBottom: '1rem' }}>
                    <h3>User 1</h3>
                </div>
                <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ alignSelf: 'flex-start', background: 'var(--color-bg-base)', padding: '0.75rem', borderRadius: '8px 8px 8px 0', maxWidth: '70%' }}>
                        Hello! How are you?
                    </div>
                    <div style={{ alignSelf: 'flex-end', background: 'var(--color-primary)', color: 'white', padding: '0.75rem', borderRadius: '8px 8px 0 8px', maxWidth: '70%' }}>
                        I'm doing great, thanks! And you?
                    </div>
                </div>
                <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                    <input type="text" placeholder="Type a message..." style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--color-border)', background: 'var(--color-bg-base)', color: 'white' }} />
                    <button className="btn btn-primary">Send</button>
                </div>
            </div>
        </div>
    );
};

export default Messages;
