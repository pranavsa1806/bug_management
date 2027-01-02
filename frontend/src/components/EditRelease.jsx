
import { useState } from 'react';
import api from '../services/api';

function EditRelease({ release, onReleaseUpdated, onCancel }) {

    const [version, setVersion] = useState(release.version);
    const [description, setDescription] = useState(release.description);
    const [releaseDate, setReleaseDate] = useState(release.release_date);
    const [status, setStatus] = useState(release.status);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {
            setLoading(true);
            setError('');

            const updatedData = {
                version: version,
                description: description,
                release_date: releaseDate,
                status: status
            };

            const response = await api.patch(
                `releases/${release.id}/`,
                updatedData
            );

            if (onReleaseUpdated) {
                onReleaseUpdated(response.data);
            }

        } catch (error) {
            console.error('Error updating release:', error);

            if (error.response?.data) {
                setError(JSON.stringify(error.response.data));
            } else {
                setError('Unable to update release.');
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div>

            <h2>Edit Release</h2>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Version</label>
                    <input
                        type="text"
                        value={version}
                        onChange={(e) => setVersion(e.target.value)}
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
                    {loading ? 'Updating...' : 'Save Changes'}
                </button>

                <button
                    type="button"
                    onClick={onCancel}
                    disabled={loading}
                >
                    Cancel
                </button>

            </form>

            {error && <p>{error}</p>}

        </div>
    );
}

export default EditRelease;
