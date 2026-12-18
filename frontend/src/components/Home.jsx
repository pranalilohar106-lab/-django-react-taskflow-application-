
import React from 'react'
import pic from '../assets/home.png'
import styles from './Home.module.css'

const Home = () => {
    return (
        <div className={styles.container}>

            <nav className={styles.navbar}>
                <h2>TaskFlow</h2>

                <div>
                    <button onClick={() => window.location.href = '/login'}>
                        Login
                    </button>

                    <button onClick={() => window.location.href = '/register'}>
                        Register
                    </button>
                </div>
            </nav>

            <div className={styles.hero}>

                <div className={styles.content}>
                    <h1>Organize Your Tasks.<br />Achieve Your Goals.</h1>

                    <p>
                        Manage your daily tasks, track your deadlines
                        and stay productive with TaskFlow.
                    </p>

                    <button
                        className={styles.startButton}
                        onClick={() => window.location.href = '/register'}
                    >
                        Get Started
                    </button>
                </div>

                <div className={styles.image}>
                    <img src={pic} alt="Task Management" />
                </div>

            </div>

            <footer>
                Stay Focused. Stay Productive. © 2026 TaskFlow
            </footer>

        </div>
    )
}

export default Home
