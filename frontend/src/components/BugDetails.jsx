
import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import api from '../services/api';
import EditBug from './EditBug';
import { AuthContext } from '../context/AuthContext';

function BugDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const { user } = useContext(AuthContext);

    const [bug, setBug] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [activities, setActivities] = useState([]);
    const [activityLoading, setActivityLoading] = useState(true);
    const [activityError, setActivityError] = useState('');

    const [deleting, setDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState('');

    const canEdit =
        user?.role === 'ADMIN' ||
        (
            user?.role === 'DEVELOPER' &&
            bug?.assigned_to === user?.id
        );

    const canDelete = user?.role === 'ADMIN';

    // Fetch bug details
    useEffect(() => {

        const fetchBugDetails = async () => {

            try {
                setLoading(true);
                setError('');

                const response = await api.get(`bugs/${id}/`);

                setBug(response.data);

            } catch (error) {

                console.error('Error fetching bug details:', error);

                setError('Unable to load bug details.');

            } finally {

                setLoading(false);

            }
        };

        fetchBugDetails();

    }, [id]);


    // Fetch activity history
    const fetchActivities = async () => {

        try {

            setActivityLoading(true);
            setActivityError('');

            const response = await api.get(`bugs/${id}/activities/`);

            setActivities(response.data);

        } catch (error) {

            console.error('Error fetching activities:', error);

            setActivityError('Unable to load activity history.');

        } finally {

            setActivityLoading(false);

        }
    };


    // Load activity history
    useEffect(() => {

        fetchActivities();

    }, [id]);


    // Delete bug
    const handleDelete = async () => {

        const confirmed = window.confirm(
            `Are you sure you want to delete "${bug.title}"?`
        );

        if (!confirmed) {
            return;
        }

        try {

            setDeleting(true);
            setDeleteError('');

            await api.delete(`bugs/${id}/`);

            navigate('/bugs');

        } catch (error) {

            console.error('Error deleting bug:', error);

            setDeleteError(
                'Unable to delete bug. Check your permissions.'
            );

        } finally {

            setDeleting(false);

        }
    };


    // Loading state
    if (loading) {
        return <p>Loading bug details...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!bug) {
        return <p>Bug not found.</p>;
    }


    return (

        <div>

            <h1>{bug.title}</h1>

            <p><strong>Bug ID:</strong> {bug.id}</p>

            <p><strong>Description:</strong> {bug.description}</p>

            <p><strong>Severity:</strong> {bug.severity}</p>

            <p><strong>Status:</strong> {bug.status}</p>

            <p><strong>Reported By:</strong> {bug.reported_by}</p>

            <p>
                <strong>Assigned To:</strong>{' '}
                {bug.assigned_to ?? 'Unassigned'}
            </p>

            <p>
                <strong>Release:</strong>{' '}
                {bug.release ?? 'Not assigned'}
            </p>

            <p><strong>Created At:</strong> {bug.created_at}</p>

            <p><strong>Last Updated:</strong> {bug.updated_at}</p>

            <hr />

            {canEdit && (

                <EditBug
                    key={`${bug.id}-${bug.updated_at}`}
                    bug={bug}
                    onBugUpdated={async (updatedBug) => {

                        setBug(updatedBug);

                        await fetchActivities();

                    }}
                />

            )}

            {/* Delete button - Admin only */}
            {canDelete && (

                <div>

                    <hr />

                    <h3>Delete Bug</h3>

                    <button
                        onClick={handleDelete}
                        disabled={deleting}
                    >
                        {deleting ? 'Deleting...' : 'Delete Bug'}
                    </button>

                    {deleteError && (
                        <p>{deleteError}</p>
                    )}

                </div>

            )}

            <hr />

            <h2>Activity History</h2>

            {activityLoading && (
                <p>Loading activity history...</p>
            )}

            {activityError && (
                <p>{activityError}</p>
            )}

            {!activityLoading &&
                !activityError &&
                activities.length === 0 && (

                    <p>No activity recorded yet.</p>

                )}

            {!activityLoading &&
                !activityError &&
                activities.map((activity) => (

                    <div key={activity.id}>

                        <p>
                            <strong>Action:</strong> {activity.action}
                        </p>

                        <p>
                            <strong>Details:</strong> {activity.details}
                        </p>

                        <p>
                            <strong>Performed By:</strong>{' '}
                            {activity.performed_by ?? 'Unknown'}
                        </p>

                        <p>
                            <strong>Date:</strong> {activity.created_at}
                        </p>

                        <hr />

                    </div>

                ))}

        </div>

    );
}

export default BugDetails;
