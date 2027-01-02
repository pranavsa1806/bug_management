
import { useContext } from 'react';
import { NavLink } from 'react-router-dom';

import {
    LayoutDashboard,
    Bug,
    Package,
    Users,
    Settings,
    Code
} from 'lucide-react';

import { AuthContext } from '../context/AuthContext';

function Sidebar() {

    const { user } = useContext(AuthContext);

    const menuItems = [
        {
            name: 'Dashboard',
            path: '/dashboard',
            icon: LayoutDashboard
        },
        {
            name: 'Bugs',
            path: '/bugs',
            icon: Bug
        },
        {
            name: 'Releases',
            path: '/releases',
            icon: Package
        },
        {
            name: 'Users',
            path: '/users',
            icon: Users
        }
    ];

    const visibleMenuItems = menuItems.filter(item =>
        item.name !== 'Users' || user?.role === 'ADMIN'
    );

    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <div className="logo-icon">
                    <Code size={22} />
                </div>

                <h2>DevTrack</h2>
            </div>

            <div className="sidebar-section">
                <p className="sidebar-label">MENU</p>

                <nav className="sidebar-nav">

                    {visibleMenuItems.map((item) => {

                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                className={({ isActive }) =>
                                    isActive
                                        ? 'nav-link active'
                                        : 'nav-link'
                                }
                            >
                                <Icon size={19} />
                                <span>{item.name}</span>
                            </NavLink>
                        );

                    })}

                </nav>
            </div>

            <div className="sidebar-bottom">

                <NavLink to="/settings" className="nav-link">
                    <Settings size={19} />
                    <span>Settings</span>
                </NavLink>

                <div className="sidebar-version">
                    DevTrack v1.0
                </div>

            </div>

        </aside>
    );
}

export default Sidebar;
