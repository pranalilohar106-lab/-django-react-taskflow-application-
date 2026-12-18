
import { useState } from 'react'
import styles from './Login.module.css'

const Login = ({ onLogin, onRegister }) => {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const handleLogin = async (e) => {
        e.preventDefault()

        const response = await fetch("http://127.0.0.1:8000/api/login/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, password })
        })

        const data = await response.json()

        if (response.ok) {
            localStorage.setItem("access", data.access)
            localStorage.setItem("refresh", data.refresh)

            alert("Login successful!")
            onLogin()
        } else {
            alert("Invalid username or password")
        }
    }

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Login</h2>

            <form className={styles.form} onSubmit={handleLogin}>
                <input
                    className={styles.input}
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <input
                    className={styles.input}
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button className={styles.button} type="submit">
                    Login
                </button>
            </form>

            <button
                className={styles.registerButton}
                type="button"
                onClick={onRegister}
            >
                Register
            </button>
        </div>
    )
}

export default Login
