import { useDispatch } from 'react-redux';
import { deleteTask } from '../store/taskSlice';

const TaskCard = ({ task, onEdit }) => {
    const dispatch = useDispatch();

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            dispatch(deleteTask(task.id));
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Completed': return 'bg-success';
            case 'In Progress': return 'bg-warning text-dark';
            default: return 'bg-secondary';
        }
    };

    return (
        <div className="card mb-3 shadow-sm">
            <div className="card-body">
                <div className="d-flex justify-content-between align-items-start">
                    <h5 className="card-title">{task.title}</h5>
                    <span className={`badge ${getStatusBadge(task.status)}`}>{task.status}</span>
                </div>
                <p className="card-text text-muted small">ID: {task.id}</p>
                <div className="d-flex justify-content-end gap-2">
                    <button className="btn btn-sm btn-outline-primary" onClick={() => onEdit(task)}>Edit</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={handleDelete}>Delete</button>
                </div>
            </div>
        </div>
    );
};

export default TaskCard;
