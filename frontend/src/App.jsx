
import { Routes, Route, Navigate } from 'react-router-dom';

import Layout from './components/Layout';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Bugs from './pages/Bugs';
import Releases from './pages/Releases';
import Users from './pages/Users';

function App() {

    return (
        <Routes>

            {/* Default route */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* Login page */}
            <Route path="/login" element={<Login />} />

            {/* Main application pages */}
            <Route element={<Layout />}>

                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/bugs" element={<Bugs />} />
                <Route path="/releases" element={<Releases />} />
                <Route path="/users" element={<Users />} />

            </Route>

        </Routes>
    );
}

export default App;
