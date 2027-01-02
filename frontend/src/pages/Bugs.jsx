
import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import CreateBug from '../components/CreateBug';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Bugs() {
    const { user } = useContext(AuthContext);

const canCreateBug =
    user?.role === 'ADMIN' ||
    user?.role === 'TESTER';

    const navigate = useNavigate();

    const [bugs, setBugs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [status, setStatus] = useState('');
    const [search, setSearch] = useState('');
    const [severity, setSeverity] = useState('');
    const [ordering, setOrdering] = useState('-created_at');
    const [refreshKey, setRefreshKey] = useState(0);


    useEffect(() => {

    const fetchBugs = async () => {

        try {
            setLoading(true);
            setError('');

          const response = await api.get('bugs/', {
    params: {
        search: search,
        status: status,
        severity: severity,
         ordering: ordering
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

}, [search, status, severity, ordering, refreshKey]);

   
return (
    <div>
        <h1>Bugs</h1>

       {canCreateBug && (
    <CreateBug onBugCreated={() => {
        setSearch('');
        setStatus('');
        setSeverity('');
        setOrdering('-created_at');
        setRefreshKey((current) => current + 1);
    }} />
)}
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

<select
    value={severity}
    onChange={(e) => setSeverity(e.target.value)}
>
    <option value="">All Severities</option>
    <option value="CRITICAL">Critical</option>
    <option value="HIGH">High</option>
    <option value="MEDIUM">Medium</option>
    <option value="LOW">Low</option>
</select>

<select
    value={ordering}
    onChange={(e) => setOrdering(e.target.value)}
>
    <option value="-created_at">Newest First</option>
    <option value="created_at">Oldest First</option>
    <option value="severity">Severity (Ascending)</option>
    <option value="-severity">Severity (Descending)</option>
    <option value="status">Status (Ascending)</option>
    <option value="-status">Status (Descending)</option>
</select>


        
        <p>Total Bugs: {bugs.length}</p>

{loading && <p>Loading bugs...</p>}

{error && <p>{error}</p>}

{!loading && !error && bugs.map((bug) => (
    <div
        key={bug.id}
        onClick={() => navigate(`/bugs/${bug.id}`)}
        style={{ cursor: 'pointer' }}
    >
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
