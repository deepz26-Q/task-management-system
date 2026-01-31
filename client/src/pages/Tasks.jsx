import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getTasks, reset } from '../store/taskSlice';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';

const Tasks = () => {
    const dispatch = useDispatch();
    const { tasks, isLoading, isError, message } = useSelector((state) => state.tasks);

    const [showModal, setShowModal] = useState(false);
    const [currentTask, setCurrentTask] = useState(null);

    useEffect(() => {
        if (isError) {
            console.error(message);
        }
        dispatch(getTasks());
        return () => {
            dispatch(reset());
        };
    }, [isError, message, dispatch]);

    const handleAdd = () => {
        setCurrentTask(null);
        setShowModal(true);
    };

    const handleEdit = (task) => {
        setCurrentTask(task);
        setShowModal(true);
    };

    const handleClose = () => {
        setShowModal(false);
        setCurrentTask(null);
    };

    if (isLoading) {
        return <div className="text-center mt-5"><div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div></div>;
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>My Tasks</h2>
                <button className="btn btn-primary" onClick={handleAdd}>+ Add New Task</button>
            </div>

            <div className="row">
                {tasks.length > 0 ? (
                    tasks.map((task) => (
                        <div key={task.id} className="col-md-4">
                            <TaskCard task={task} onEdit={handleEdit} />
                        </div>
                    ))
                ) : (
                    <div className="col-12 text-center">
                        <p className="text-muted">No tasks found.</p>
                    </div>
                )}
            </div>

            {/* Bootstrap Modal */}
            {showModal && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">{currentTask ? 'Edit Task' : 'Add Task'}</h5>
                                <button type="button" className="btn-close" onClick={handleClose}></button>
                            </div>
                            <div className="modal-body">
                                <TaskForm currentTask={currentTask} onClose={handleClose} />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Tasks;
