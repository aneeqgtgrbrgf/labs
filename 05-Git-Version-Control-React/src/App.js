
import { useState } from "react";
import Counter from "./Counter";
import "./App.css";

function App() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [selected, setSelected] = useState("");
    const [remember, setRemember] = useState(false);

    const contacts = ["Aneeq", "Ahmed", "Ali", "Hassan", "Usman"];

    function handleSubmit(e) {
        e.preventDefault();

        if (!username || !password) {
            setMessage("Please enter your username and password.");
        } else {
            setMessage(`Welcome, ${username}! Form submitted successfully.`);
        }
    }

    return (
        <div className="app">
            <aside className="sidebar">
                <h2>Contacts</h2>

                {contacts.map(name => (
                    <button
                        key={name}
                        className={selected === name ? "contact active" : "contact"}
                        onClick={() => setSelected(name)}
                    >
                        {name}
                    </button>
                ))}

                {selected && <p>Selected: {selected}</p>}
            </aside>

            <main className="content">
                <h1>Welcome Back</h1>
                <p>Lab 5: React and GitHub</p>

                <section className="login-card">
                    <h2>LOGIN</h2>

                    <form onSubmit={handleSubmit}>
                        <label>User Name</label>
                        <input
                            type="text"
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                            placeholder="Enter username"
                        />

                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="Enter password"
                        />

                        <div className="options">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={remember}
                                    onChange={e => setRemember(e.target.checked)}
                                />
                                Remember me
                            </label>

                            <button
                                type="button"
                                className="forgot"
                                onClick={() => setMessage("Contact the administrator to reset your password.")}
                            >
                                Forgot Password?
                            </button>
                        </div>

                        <button type="submit">Submit</button>
                    </form>

                    {message && <p className="message">{message}</p>}
                </section>

                <Counter />
            </main>
        </div>
    );
}

export default App;

