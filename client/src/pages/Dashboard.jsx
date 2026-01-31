import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getTasks, reset } from '../store/taskSlice';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
    const dispatch = useDispatch();
    const { tasks, isLoading, isError, message } = useSelector((state) => state.tasks);
    const { user } = useSelector((state) => state.auth);

    useEffect(() => {
        if (isError) {
            console.error(message);
        }
        dispatch(getTasks());
        return () => {
            dispatch(reset());
        };
    }, [isError, message, dispatch]);

    const todoCount = tasks.filter(t => t.status === 'Todo').length;
    const inProgressCount = tasks.filter(t => t.status === 'In Progress').length;
    const completedCount = tasks.filter(t => t.status === 'Completed').length;

    const data = {
        labels: ['Todo', 'In Progress', 'Completed'],
        datasets: [
            {
                label: '# of Tasks',
                data: [todoCount, inProgressCount, completedCount],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(75, 192, 192, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    if (isLoading) {
        return <div className="text-center mt-5"><div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div></div>;
    }

    return (
        <div className="row">
            <div className="col-md-12 mb-4">
                <h2>Welcome, {user && user.username}</h2>
                <p className="lead">Here is your task overview.</p>
            </div>

            <div className="col-md-6 mb-4">
                <div className="card shadow-sm h-100">
                    <div className="card-header bg-primary text-white">Statistics</div>
                    <div className="card-body d-flex justify-content-center align-items-center">
                        {tasks.length > 0 ? (
                            <div style={{ width: '300px', height: '300px' }}>
                                <Doughnut data={data} options={{ maintainAspectRatio: false }} />
                            </div>
                        ) : (
                            <p>No tasks found. Create some tasks to see statistics.</p>
                        )}
                    </div>
                </div>
            </div>

            <div className="col-md-6 mb-4">
                <div className="card shadow-sm h-100">
                    <div className="card-header bg-success text-white">Summary</div>
                    <div className="card-body">
                        <ul className="list-group list-group-flush">
                            <li className="list-group-item d-flex justify-content-between align-items-center">
                                Total Tasks
                                <span className="badge bg-primary rounded-pill">{tasks.length}</span>
                            </li>
                            <li className="list-group-item d-flex justify-content-between align-items-center">
                                Todo
                                <span className="badge bg-secondary rounded-pill">{todoCount}</span>
                            </li>
                            <li className="list-group-item d-flex justify-content-between align-items-center">
                                In Progress
                                <span className="badge bg-warning text-dark rounded-pill">{inProgressCount}</span>
                            </li>
                            <li className="list-group-item d-flex justify-content-between align-items-center">
                                Completed
                                <span className="badge bg-success rounded-pill">{completedCount}</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
