import { Routes, Route, Navigate } from 'react-router-dom';

import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Bugs from './pages/Bugs';
import Releases from './pages/Releases';
import Users from './pages/Users';
import BugDetails from './components/BugDetails';

function App() {

    return (
        <Routes>

            <Route
                path="/"
                element={<Navigate to="/dashboard" replace />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                element={
                    <ProtectedRoute>
                        <Layout />
                    </ProtectedRoute>
                }
            >
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/bugs" element={<Bugs />} />
                <Route path="/releases" element={<Releases />} />
                <Route
    path="/users"
    element={
        <ProtectedRoute allowedRoles={['ADMIN']}>
            <Users />
        </ProtectedRoute>
    }
/>

<Route path="/bugs/:id" element={<BugDetails />} />
            </Route>

        </Routes>
    );
}

export default App;