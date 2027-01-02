
import { useState, useEffect } from 'react';
import api from '../services/api';

function EditUser({ user, onUserUpdated, onCancel }) {

    const [formData, setFormData] = useState({
        username: '',
        first_name: '',
        last_name: '',
        email: '',
        role: ''
    });

    const [error, setError] = useState('');

    useEffect(() => {
        if (user) {
            setFormData({
                username: user.username || '',
                first_name: user.first_name || '',
                last_name: user.last_name || '',
                email: user.email || '',
                role: user.role || 'DEVELOPER'
            });
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) {
    setError(
        'Username can only contain letters, numbers and underscores.'
    );
    return;
}

        try {
            setError('');

            const response = await api.patch(
                `users/${user.id}/`,
                formData
            );

            onUserUpdated(response.data);

        } catch (error) {
            console.error('Error updating user:', error);
            setError('Unable to update user.');
        }
    };

    return (
        <div>
            <h2>Edit User: {user.username}</h2>

            {error && <p>{error}</p>}

            <form onSubmit={handleSubmit}>

                <input
    name="username"
    value={formData.username}
    onChange={handleChange}
    placeholder="Username"
    pattern="[a-zA-Z0-9_]+"
    title="Only letters, numbers and underscores are allowed."
    required
/>

                <input
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleChange}
                    placeholder="First Name"
                />

                <input
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleChange}
                    placeholder="Last Name"
                />

                <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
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
                    Save Changes
                </button>

                <button type="button" onClick={onCancel}>
                    Cancel
                </button>

            </form>
        </div>
    );
}

export default EditUser;
