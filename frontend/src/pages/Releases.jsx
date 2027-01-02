
import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import CreateRelease from '../components/CreateRelease';
import EditRelease from '../components/EditRelease';
import { AuthContext } from '../context/AuthContext';

function Releases() {

    const { user } = useContext(AuthContext);

    const isAdmin = user?.role === 'ADMIN';

    const [releases, setReleases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [refreshKey, setRefreshKey] = useState(0);
    const [editingRelease, setEditingRelease] = useState(null);

    useEffect(() => {

        const fetchReleases = async () => {

            try {
                setLoading(true);
                setError('');

                const response = await api.get('releases/');
                setReleases(response.data);

            } catch (error) {
                console.error('Error fetching releases:', error);
                setError('Unable to load releases.');

            } finally {
                setLoading(false);
            }
        };

        fetchReleases();

    }, [refreshKey]);

    const handleReleaseUpdated = (updatedRelease) => {

        setReleases((currentReleases) =>
            currentReleases.map((release) =>
                release.id === updatedRelease.id
                    ? updatedRelease
                    : release
            )
        );

        setEditingRelease(null);
    };

    const handleDeleteRelease = async (releaseId) => {

        const confirmed = window.confirm(
            'Are you sure you want to delete this release?'
        );

        if (!confirmed) {
            return;
        }

        try {

            await api.delete(`releases/${releaseId}/`);

            setReleases((currentReleases) =>
                currentReleases.filter(
                    (release) => release.id !== releaseId
                )
            );

        } catch (error) {

            console.error('Error deleting release:', error);
            setError('Unable to delete release.');

        }
    };

    return (
        <div>

            <h1>Releases</h1>

            {isAdmin && (
                <CreateRelease
                    onReleaseCreated={() => {
                        setRefreshKey((current) => current + 1);
                    }}
                />
            )}

            <hr />

            <h2>All Releases</h2>

            {loading && <p>Loading releases...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (
                <div>

                    <p>Total Releases: {releases.length}</p>

                    {releases.map((release) => (

                        <div key={release.id}>

                            {editingRelease?.id === release.id && isAdmin ? (

                                <EditRelease
                                    release={release}
                                    onReleaseUpdated={handleReleaseUpdated}
                                    onCancel={() => setEditingRelease(null)}
                                />

                            ) : (

                                <div>

                                    <h3>Version: {release.version}</h3>

                                    <p>Description: {release.description}</p>

                                    <p>Release Date: {release.release_date}</p>

                                    <p>Status: {release.status}</p>

                                    {isAdmin && (
                                        <>
                                            <button
                                                onClick={() => setEditingRelease(release)}
                                            >
                                                Edit Release
                                            </button>

                                            <button
                                                onClick={() => handleDeleteRelease(release.id)}
                                            >
                                                Delete Release
                                            </button>
                                        </>
                                    )}

                                </div>

                            )}

                            <hr />

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
}

export default Releases;
