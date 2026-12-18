
import { useState } from 'react'
import styles from "./Register.module.css"

const Register = ({ onRegistered }) => {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleRegister = async (e) => {
        e.preventDefault()

        const response = await fetch("http://127.0.0.1:8000/api/register/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, email, password })
        })

        const data = await response.json()

        if (response.ok) {
            alert("Registration successful! Please login.")
            onRegistered()
        } else {
            alert(JSON.stringify(data))
        }
    }

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Register</h2>

            <form className={styles.form} onSubmit={handleRegister}>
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
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    Register
                </button>
            </form>

            <button
                className={styles.backButton}
                type="button"
                onClick={onRegistered}
            >
                Back to Login
            </button>
        </div>
    )
}

export default Register
