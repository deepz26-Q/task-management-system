import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { createTask, updateTask } from '../store/taskSlice';

const TaskForm = ({ currentTask, onClose }) => {
    const dispatch = useDispatch();

    const formik = useFormik({
        initialValues: {
            title: currentTask ? currentTask.title : '',
            status: currentTask ? currentTask.status : 'Todo'
        },
        validationSchema: Yup.object({
            title: Yup.string().required('Required'),
            status: Yup.string().oneOf(['Todo', 'In Progress', 'Completed']).required('Required')
        }),
        enableReinitialize: true,
        onSubmit: (values) => {
            if (currentTask) {
                dispatch(updateTask({ id: currentTask.id, taskData: values }));
            } else {
                dispatch(createTask(values));
            }
            onClose();
        }
    });

    return (
        <form onSubmit={formik.handleSubmit}>
            <div className="mb-3">
                <label htmlFor="title" className="form-label">Task Title</label>
                <input
                    id="title"
                    type="text"
                    className={`form-control ${formik.touched.title && formik.errors.title ? 'is-invalid' : ''}`}
                    {...formik.getFieldProps('title')}
                />
                {formik.touched.title && formik.errors.title ? (
                    <div className="invalid-feedback">{formik.errors.title}</div>
                ) : null}
            </div>

            <div className="mb-3">
                <label htmlFor="status" className="form-label">Status</label>
                <select
                    id="status"
                    className="form-select"
                    {...formik.getFieldProps('status')}
                >
                    <option value="Todo">Todo</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>
            </div>

            <div className="d-flex justify-content-end gap-2">
                <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                <button type="submit" className="btn btn-primary">{currentTask ? 'Update' : 'Add'} Task</button>
            </div>
        </form>
    );
};

export default TaskForm;
