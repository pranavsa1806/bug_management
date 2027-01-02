
import { useState } from 'react';
import api from '../services/api';

function CreateRelease({ onReleaseCreated }) {

    const [version, setVersion] = useState('');
    const [description, setDescription] = useState('');
    const [releaseDate, setReleaseDate] = useState('');
    const [status, setStatus] = useState('PLANNED');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {
            setLoading(true);
            setError('');
            setMessage('');

            const releaseData = {
                version: version,
                description: description,
                release_date: releaseDate,
                status: status
            };

            await api.post('releases/', releaseData);

            setMessage('Release created successfully!');

            setVersion('');
            setDescription('');
            setReleaseDate('');
            setStatus('PLANNED');

            if (onReleaseCreated) {
                onReleaseCreated();
            }

        } catch (error) {
            console.error('Error creating release:', error);

            if (error.response?.data) {
                setError(JSON.stringify(error.response.data));
            } else {
                setError('Unable to create release.');
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div>

            <h2>Create Release</h2>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Version</label>
                    <input
                        type="text"
                        value={version}
                        onChange={(e) => setVersion(e.target.value)}
                        placeholder="Example: v1.0.0"
                        required
                    />
                </div>

                <div>
                    <label>Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Enter release description"
                        required
                    />
                </div>

                <div>
                    <label>Release Date</label>
                    <input
                        type="date"
                        value={releaseDate}
                        onChange={(e) => setReleaseDate(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Status</label>

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="PLANNED">Planned</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="RELEASED">Released</option>
                    </select>
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Creating...' : 'Create Release'}
                </button>

            </form>

            {error && <p>{error}</p>}
            {message && <p>{message}</p>}

        </div>
    );
}

export default CreateRelease;
