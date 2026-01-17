import { Outlet, NavLink } from 'react-router-dom';
import { Home, User, Search, MessageSquare, Settings, LogOut } from 'lucide-react';
// Styles are using global index.css now

const Layout = () => {
    return (
        <div className="layout">
            <aside className="sidebar">
                <div className="logo">
                    <h2>LinguaLink</h2>
                </div>
                <nav className="nav-menu">
                    <NavLink to="/dashboard" className={({ isActive }) => "nav-item " + (isActive ? "active" : "")}>
                        <Home size={20} />
                        <span>Dashboard</span>
                    </NavLink>
                    <NavLink to="/discovery" className={({ isActive }) => "nav-item " + (isActive ? "active" : "")}>
                        <Search size={20} />
                        <span>Find Partners</span>
                    </NavLink>
                    <NavLink to="/messages" className={({ isActive }) => "nav-item " + (isActive ? "active" : "")}>
                        <MessageSquare size={20} />
                        <span>Messages</span>
                    </NavLink>
                    <NavLink to="/profile" className={({ isActive }) => "nav-item " + (isActive ? "active" : "")}>
                        <User size={20} />
                        <span>Profile</span>
                    </NavLink>
                </nav>
                <div className="sidebar-footer">
                    <button className="nav-item btn-logout">
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>
            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
