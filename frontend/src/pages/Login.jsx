import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

function Login() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const { setUser } = useContext(AuthContext);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {

            // Step 1: Authenticate the user
            const response = await api.post('token/', {
                username: username,
                password: password
            });

            // Step 2: Store JWT tokens
            localStorage.setItem(
                'access_token',
                response.data.access
            );

            localStorage.setItem(
                'refresh_token',
                response.data.refresh
            );

            // Step 3: Fetch the logged-in user's details
            const userResponse = await api.get('users/me/');

            // Step 4: Update global authentication state
            setUser(userResponse.data);

            // Step 5: Navigate to dashboard
            navigate('/dashboard');

        } catch (error) {

            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');

            setUser(null);

            console.error(
                'Login failed:',
                error.response?.data || error.message
            );
        }
    };

    return (
        <div>
            <h1>DevTrack Login</h1>

            <form onSubmit={handleLogin}>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">
                    Login
                </button>

            </form>
        </div>
    );
}

export default Login;