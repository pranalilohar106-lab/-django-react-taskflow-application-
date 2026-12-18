
import styles from './TaskList.module.css'

const TaskList = ({ tasks, onUpdate, onDelete }) => {

    return (
        <div className={styles.container}>

            <h2 className={styles.heading}>My Tasks</h2>

            <div className={styles.tableContainer}>
                <table className={styles.table}>

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Due Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {tasks.length > 0 ? (
                            tasks.map((task) => (
                                <tr key={task.id}>
                                    <td>{task.id}</td>
                                    <td>{task.title}</td>
                                    <td>{task.description || "-"}</td>
                                    <td>{task.due_date || "-"}</td>
                                    <td>
                                        <span className={styles.status}>
                                            {task.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className={styles.updateButton}
                                            onClick={() => onUpdate(task)}
                                        >
                                            Update
                                        </button>

                                        <button
                                            className={styles.deleteButton}
                                            onClick={() => onDelete(task.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className={styles.empty}>
                                    No tasks available
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>
            </div>
        </div>
    )
}

export default TaskList
