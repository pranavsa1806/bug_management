
import { useState } from 'react';
import api from '../services/api';

function EditBug({ bug, onBugUpdated }) {

    const [title, setTitle] = useState(bug.title);
    const [description, setDescription] = useState(bug.description);
    const [severity, setSeverity] = useState(bug.severity);
    const [status, setStatus] = useState(bug.status);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError('');
            setSuccess('');

            const response = await api.patch(`bugs/${bug.id}/`, {
                title,
                description,
                severity,
                status
            });

            setSuccess('Bug updated successfully!');

            if (onBugUpdated) {
                onBugUpdated(response.data);
            }

        } catch (error) {
            console.error('Error updating bug:', error.response?.data);
            setError('Unable to update bug. Check your permissions.');

        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Edit Bug</h2>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Bug Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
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

                <div>
                    <label>Status</label>
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="OPEN">Open</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="RESOLVED">Resolved</option>
                        <option value="CLOSED">Closed</option>
                    </select>
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Updating...' : 'Update Bug'}
                </button>

            </form>

            {error && <p>{error}</p>}
            {success && <p>{success}</p>}
        </div>
    );
}

export default EditBug;
