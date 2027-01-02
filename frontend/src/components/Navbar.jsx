
import { Search, Bell, ChevronDown } from 'lucide-react';

function Navbar() {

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
                        A
                    </div>

                    <div className="profile-info">
                        <h4>Admin</h4>
                        <p>Administrator</p>
                    </div>

                    <ChevronDown size={16} />

                </div>

            </div>

        </header>
    );
}

export default Navbar;
