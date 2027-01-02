
import { useState } from 'react';
import api from '../services/api';

function CreateUser({ onUserCreated }) {

    const [formData, setFormData] = useState({
        username: '',
        password: '',
        first_name: '',
        last_name: '',
        email: '',
        role: 'DEVELOPER'
    });

    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setError('');

            await api.post('users/', formData);

            setFormData({
                username: '',
                password: '',
                first_name: '',
                last_name: '',
                email: '',
                role: 'DEVELOPER'
            });

            if (onUserCreated) {
                onUserCreated();
            }

        } catch (error) {
            console.error('Error creating user:', error);
            setError(
                error.response?.data?.username?.[0] ||
                error.response?.data?.email?.[0] ||
                'Unable to create user.'
            );
        }
    };

    return (
        <div>
            <h2>Create User</h2>

            {error && <p>{error}</p>}

            <form onSubmit={handleSubmit}>

                <input
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <input
                    name="first_name"
                    placeholder="First Name"
                    value={formData.first_name}
                    onChange={handleChange}
                />

                <input
                    name="last_name"
                    placeholder="Last Name"
                    value={formData.last_name}
                    onChange={handleChange}
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                >
                    <option value="ADMIN">Admin</option>
                    <option value="DEVELOPER">Developer</option>
                    <option value="TESTER">Tester</option>
                </select>

                <button type="submit">
                    Create User
                </button>

            </form>
        </div>
    );
}

export default CreateUser;
