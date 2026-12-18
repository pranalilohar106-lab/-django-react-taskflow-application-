
import { useState, useEffect } from 'react'
import styles from './TaskForm.module.css'

const TaskForm = ({ task, onUpdate, onSuccess }) => {

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [dueDate, setDueDate] = useState("")
    const [status, setStatus] = useState("Pending")

    useEffect(() => {

        if (task) {
            setTitle(task.title)
            setDescription(task.description || "")
            setDueDate(task.due_date || "")
            setStatus(task.status)
        } else {
            setTitle("")
            setDescription("")
            setDueDate("")
            setStatus("Pending")
        }

    }, [task])

    const handleSubmit = async (e) => {

        e.preventDefault()

        const updatedData = {
            title,
            description,
            due_date: dueDate || null,
            status
        }

        if (task) {

            await onUpdate(task.id, updatedData)

        } else {

            const token = localStorage.getItem("access")

            const response = await fetch(
                "http://127.0.0.1:8000/api/tasks/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify(updatedData)
                }
            )

            if (response.ok) {
                alert("Task added successfully!")
                onSuccess()
            } else {
                const data = await response.json()
                alert(JSON.stringify(data))
            }
        }
    }

    return (
        <div className={styles.container}>

            <h2 className={styles.title}>
                {task ? "Update Task" : "Add Task"}
            </h2>

            <form className={styles.form} onSubmit={handleSubmit}>

                <input
                    className={styles.input}
                    type="text"
                    placeholder="Task Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <textarea
                    className={styles.textarea}
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <input
                    className={styles.input}
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />

                <select
                    className={styles.select}
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>

                <button className={styles.button} type="submit">
                    {task ? "Save Changes" : "Add Task"}
                </button>

            </form>
        </div>
    )
}

export default TaskForm
