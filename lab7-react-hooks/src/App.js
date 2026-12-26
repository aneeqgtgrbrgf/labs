import { useContext, useState, useEffect } from "react";
import { UserContext } from "./context/UserContext";
import { ThemeContext } from "./context/ThemeContext";

function App() {
    const { loggedIn, setLoggedIn } = useContext(UserContext);
    const { theme, toggleTheme } = useContext(ThemeContext);

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to fetch users");
                }
                return response.json();
            })
            .then(data => {
                setUser(data[0]);
                setLoading(false);
            })
            .catch(() => {
                setError("Unable to load user data.");
                setLoading(false);
            });
    }, []);

    return (
        <div className={theme}>
            <h1>React Hooks - Lab 7</h1>

            <div className="card">
                <h2>User Authentication</h2>

                <p>Status: {loggedIn ? "Logged In" : "Logged Out"}</p>

                <button onClick={() => setLoggedIn(!loggedIn)}>
                    {loggedIn ? "Logout" : "Login"}
                </button>

                {loggedIn && (
                    <div>
                        {loading ? (
                            <p>Loading user information...</p>
                        ) : error ? (
                            <p>{error}</p>
                        ) : (
                            <p>Welcome, {user.name}!</p>
                        )}
                    </div>
                )}
            </div>

            <div className="card">
                <h2>Theme Switching</h2>

                <p>Current Theme: {theme}</p>

                <button onClick={toggleTheme}>
                    Switch Theme
                </button>
            </div>
        </div>
    );
}

export default App;
