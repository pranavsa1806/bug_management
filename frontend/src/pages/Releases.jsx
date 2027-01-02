
import { useState, useEffect } from 'react';
import api from '../services/api';
import CreateRelease from '../components/CreateRelease';

function Releases() {

    const [releases, setReleases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [refreshKey, setRefreshKey] = useState(0);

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

    return (
        <div>

            <h1>Releases</h1>

            <CreateRelease
                onReleaseCreated={() => {
                    setRefreshKey((current) => current + 1);
                }}
            />

            <hr />

            <h2>All Releases</h2>

            {loading && <p>Loading releases...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (
                <div>

                    <p>Total Releases: {releases.length}</p>

                    {releases.map((release) => (

                        <div key={release.id}>

                            <h3>Version: {release.version}</h3>

                            <p>Description: {release.description}</p>

                            <p>Release Date: {release.release_date}</p>

                            <p>Status: {release.status}</p>

                            <hr />

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
}

export default Releases;
