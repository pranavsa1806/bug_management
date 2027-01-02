import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';

import { Search, Bell, LogOut } from 'lucide-react';

import { AuthContext } from '../context/AuthContext';

function Navbar() {

    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    return (
        <header className="navbar">

            {/* Page Information */}
            <div className="navbar-title">
                <h2>Overview</h2>
                <p>Welcome back to DevTrack</p>
            </div>

            {/* Right Section */}
            <div className="navbar-actions">

                {/* Search */}
                <div className="navbar-search">
                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search anything..."
                    />

                    <span>⌘ K</span>
                </div>

                {/* Notifications */}
                <button className="notification-button">
                    <Bell size={20} />
                    <span className="notification-dot"></span>
                </button>

                {/* User Profile */}
                <div className="navbar-profile">

                    <div className="profile-avatar">
                        {user?.username?.charAt(0).toUpperCase()}
                    </div>

                    <div className="profile-info">
                        <h4>{user?.username}</h4>
                        <p>{user?.role}</p>
                    </div>

                </div>

                {/* Logout */}
                <button
                    className="logout-button"
                    onClick={handleLogout}
                    title="Logout"
                >
                    <LogOut size={18} />
                    Logout
                </button>

            </div>

        </header>
    );
}

export default Navbar;