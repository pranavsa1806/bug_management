
import { useState } from 'react';
import api from '../services/api';

function CreateBug({ onBugCreated }) {

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [severity, setSeverity] = useState('MEDIUM');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError('');
            setSuccess('');

            const response = await api.post('bugs/', {
                title: title,
                description: description,
                severity: severity
            });

            setSuccess('Bug created successfully!');

            setTitle('');
            setDescription('');
            setSeverity('MEDIUM');

            if (onBugCreated) {
                onBugCreated(response.data);
            }

        } catch (error) {
            console.error('Error creating bug:', error.response?.data);
            setError('Unable to create bug.');

        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Create New Bug</h2>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Bug Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter bug title"
                        required
                    />
                </div>

                <div>
                    <label>Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Describe the bug"
                        required
                    />
                </div>

                <div>
                    <label>Severity</label>
                    <select
                        value={severity}
                        onChange={(e) => setSeverity(e.target.value)}
                    >
                        <option value="CRITICAL">Critical</option>
                        <option value="HIGH">High</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="LOW">Low</option>
                    </select>
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Creating...' : 'Create Bug'}
                </button>

            </form>

            {error && <p>{error}</p>}
            {success && <p>{success}</p>}

        </div>
    );
}

export default CreateBug;
