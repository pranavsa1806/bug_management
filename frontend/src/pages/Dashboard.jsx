import { useState, useEffect } from 'react';
import api from '../services/api';

function Dashboard() {

    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {

        const fetchDashboard = async () => {

            try {
                const response = await api.get('dashboard/');

                setStats(response.data);

            } catch (error) {
                console.error('Dashboard error:', error);
                setError('Unable to load dashboard data.');

            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();

    }, []);

    if (loading) {
        return <p>Loading dashboard...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>

            <h1>Dashboard</h1>

            {/* Overall Statistics */}
            <section>
                <h2>Overview</h2>

                <p>Total Bugs: {stats.total_bugs}</p>

                <p>Total Releases: {stats.total_releases}</p>
            </section>

            <hr />

            {/* Bug Status */}
            <section>
                <h2>Bugs by Status</h2>

                {stats.status_counts.map((item) => (
                    <p key={item.status}>
                        {item.status}: {item.count}
                    </p>
                ))}
            </section>

            <hr />

            {/* Bug Severity */}
            <section>
                <h2>Bugs by Severity</h2>

                {stats.severity_counts.map((item) => (
                    <p key={item.severity}>
                        {item.severity}: {item.count}
                    </p>
                ))}
            </section>

            <hr />

            {/* Developer Workload */}
            <section>
                <h2>Developer Workload</h2>

                {stats.developer_counts.map((item) => (
                    <p key={item.assigned_to__id}>
                        {item.assigned_to__username}: {item.count} bugs
                    </p>
                ))}
            </section>

            <hr />

            {/* Release Information */}
            <section>
                <h2>Release Overview</h2>

                {stats.release_counts.map((release) => (
                    <div key={release.id}>
                        <h3>{release.version}</h3>

                        <p>Status: {release.status}</p>

                        <p>Bugs: {release.bug_count}</p>
                    </div>
                ))}
            </section>

        </div>
    );
}

export default Dashboard;