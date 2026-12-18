
import { useState, useEffect } from 'react'

import {
    BrowserRouter,
    Routes,
    Route,
    useNavigate,
    useParams,
    Navigate
} from 'react-router-dom'

import Home from './components/Home'
import Login from './components/Login'
import Register from './components/Register'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import Navbar from './components/Navbar'


// Add Task Page
const AddTaskPage = () => {

    const navigate = useNavigate()

    return (
        <div>

            <Navbar />

            <TaskForm
                task={null}
                onSuccess={() => navigate("/tasks")}
            />

        </div>
    )
}


// Task List Page
const TaskPage = () => {

    const [tasks, setTasks] = useState([])
    const navigate = useNavigate()

    const getTasks = async () => {

        const token = localStorage.getItem("access")

        const response = await fetch(
            "http://127.0.0.1:8000/api/tasks/",
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        )

        const data = await response.json()

        if (response.ok) {
            setTasks(data)
        }
    }

    useEffect(() => {
        getTasks()
    }, [])

    const deleteTask = async (id) => {

        const token = localStorage.getItem("access")

        const response = await fetch(
            `http://127.0.0.1:8000/api/tasks/${id}/`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        )

        if (response.ok) {
            alert("Task deleted successfully!")
            getTasks()
        }
    }

    return (
        <div>

            <Navbar />

            <TaskList
                tasks={tasks}
                onUpdate={(task) => navigate(`/tasks/${task.id}/edit`)}
                onDelete={deleteTask}
            />

        </div>
    )
}


// Update Task Page
const UpdateTaskPage = () => {

    const { id } = useParams()
    const navigate = useNavigate()

    const [task, setTask] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {

        const getTask = async () => {

            const token = localStorage.getItem("access")

            const response = await fetch(
                `http://127.0.0.1:8000/api/tasks/${id}/`,
                {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                }
            )

            const data = await response.json()

            if (response.ok) {
                setTask(data)
            } else {
                alert("Task not found")
                navigate("/tasks")
            }

            setLoading(false)
        }

        getTask()

    }, [id])

    const updateTask = async (taskId, updatedData) => {

        const token = localStorage.getItem("access")

        const response = await fetch(
            `http://127.0.0.1:8000/api/tasks/${taskId}/`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(updatedData)
            }
        )

        if (response.ok) {
            alert("Task updated successfully!")
            navigate("/tasks")
        } else {
            const data = await response.json()
            alert(JSON.stringify(data))
        }
    }

    if (loading) {
        return <p>Loading...</p>
    }

    return (
        <div>

            <Navbar />

            {task && (
                <TaskForm
                    task={task}
                    onUpdate={updateTask}
                />
            )}

        </div>
    )
}


// Application Routing
const AppRoutes = () => {

    const navigate = useNavigate()

    return (
        <Routes>

            <Route path="/" element={<Home />} />

            <Route
                path="/register"
                element={
                    <Register
                        onRegistered={() => navigate("/login")}
                    />
                }
            />

            <Route
                path="/login"
                element={
                    <Login
                        onLogin={() => navigate("/tasks/add")}
                        onRegister={() => navigate("/register")}
                    />
                }
            />

            <Route
                path="/tasks/add"
                element={<AddTaskPage />}
            />

            <Route
                path="/tasks"
                element={<TaskPage />}
            />

            <Route
                path="/tasks/:id/edit"
                element={<UpdateTaskPage />}
            />

            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />

        </Routes>
    )
}


function App() {

    return (
        <BrowserRouter>
            <AppRoutes />
        </BrowserRouter>
    )
}

export default App
