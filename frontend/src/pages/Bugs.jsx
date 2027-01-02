
import { useState, useEffect } from 'react';
import api from '../services/api';

function Bugs() {

    const [bugs, setBugs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [status, setStatus] = useState('');
    const [search, setSearch] = useState('');

    useEffect(() => {

    const fetchBugs = async () => {

        try {
            setLoading(true);
            setError('');

           const response = await api.get('bugs/', {
    params: {
        search: search,
        status: status
    }
});

            setBugs(response.data);

        } catch (error) {
            console.error('Error fetching bugs:', error);
            setError('Unable to load bugs.');

        } finally {
            setLoading(false);
        }

    };

    fetchBugs();

}, [search, status]);

    

    

   
return (
    <div>
        <h1>Bugs</h1>
        <input
    type="text"
    placeholder="Search bugs by title or description..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
/>
<select
    value={status}
    onChange={(e) => setStatus(e.target.value)}
>
    <option value="">All Statuses</option>
    <option value="OPEN">Open</option>
    <option value="IN_PROGRESS">In Progress</option>
    <option value="RESOLVED">Resolved</option>
    <option value="CLOSED">Closed</option>
</select>

        
        <p>Total Bugs: {bugs.length}</p>

{loading && <p>Loading bugs...</p>}

{error && <p>{error}</p>}

{!loading && !error && bugs.map((bug) => (
    <div key={bug.id}>
        <h3>{bug.title}</h3>
        <p>Bug ID: {bug.id}</p>
        <p>Description: {bug.description}</p>
        <p>Status: {bug.status}</p>
        <p>Severity: {bug.severity}</p>
        <p>Assigned To: {bug.assigned_to ?? 'Unassigned'}</p>
        <p>Reported By: {bug.reported_by}</p>
        <hr />
    </div>
))}
    </div>
);

}

export default Bugs;
