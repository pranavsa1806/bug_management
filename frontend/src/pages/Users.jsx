
import { useState, useEffect } from 'react';
import api from '../services/api';
import CreateUser from '../components/CreateUser';
import EditUser from '../components/EditUser';

function Users() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [refreshKey, setRefreshKey] = useState(0);
    const [editingUser, setEditingUser] = useState(null);

    useEffect(() => {

        const fetchUsers = async () => {

            try {
                setLoading(true);
                setError('');

                const response = await api.get('users/');

                setUsers(response.data);

            } catch (error) {
                console.error('Error fetching users:', error);
                setError('Unable to load users.');

            } finally {
                setLoading(false);
            }
        };

        fetchUsers();

    }, [refreshKey]);

    const handleUserCreated = () => {
        setRefreshKey(previous => previous + 1);
    };

    const handleUserUpdated = (updatedUser) => {

        setUsers(previousUsers =>
            previousUsers.map(user =>
                user.id === updatedUser.id ? updatedUser : user
            )
        );

        setEditingUser(null);
    };

    const handleDeleteUser = async (userId) => {

    const confirmDelete = window.confirm(
        'Are you sure you want to delete this user?'
    );

    if (!confirmDelete) {
        return;
    }

    try {

        await api.delete(`users/${userId}/`);

        setUsers(previousUsers =>
            previousUsers.filter(user => user.id !== userId)
        );

        if (editingUser?.id === userId) {
            setEditingUser(null);
        }

    } catch (error) {

        console.error('Error deleting user:', error);
        setError('Unable to delete user.');

    }
};

    return (
        <div>

            <h1>Users</h1>

            <CreateUser onUserCreated={handleUserCreated} />

            <hr />

            {editingUser && (
                <EditUser
                    user={editingUser}
                    onUserUpdated={handleUserUpdated}
                    onCancel={() => setEditingUser(null)}
                />
            )}

            <h2>User List</h2>

            {loading && <p>Loading users...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (

                <div>

                    <p>Total Users: {users.length}</p>

                    {users.map((user) => (

                        <div key={user.id}>

                            <h3>{user.username}</h3>

                            <p>
                                Name: {user.first_name} {user.last_name}
                            </p>

                            <p>Email: {user.email}</p>

                            <p>Role: {user.role}</p>

                            <button
                                onClick={() => setEditingUser(user)}
                            >
                                Edit User
                            </button>

                            <button
    onClick={() => handleDeleteUser(user.id)}
>
    Delete User
</button>

                            <hr />

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default Users;
