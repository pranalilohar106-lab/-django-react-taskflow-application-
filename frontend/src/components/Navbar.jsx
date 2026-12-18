
import { useNavigate } from 'react-router-dom'
import styles from './Navbar.module.css'

const Navbar = () => {

    const navigate = useNavigate()

    const logout = () => {
        localStorage.removeItem("access")
        localStorage.removeItem("refresh")
        navigate("/")
    }

    return (
        <nav className={styles.navbar}>

            <h2 className={styles.logo}>TaskFlow</h2>

            <div className={styles.navLinks}>

                <button onClick={() => navigate("/tasks/add")}>
                    Add Task
                </button>

                <button onClick={() => navigate("/tasks")}>
                    View Tasks
                </button>

                <button
                    className={styles.logoutButton}
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

        </nav>
    )
}

export default Navbar
