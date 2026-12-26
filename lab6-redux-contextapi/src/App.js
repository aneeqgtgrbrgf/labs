
import { useContext } from "react";
import { useSelector, useDispatch } from "react-redux";

import { UserContext } from "./context/UserContext";
import { increment, decrement } from "./redux/counter";
import "./App.css";

function App() {
    // Context API
    const { user, login } = useContext(UserContext);

    // Redux
    const count = useSelector(state => state.count);
    const dispatch = useDispatch();

    return (
        <div className="app">
            <h1>Managing State with Redux & Context API</h1>

            <div className="card">
                <h2>User Information</h2>

                <p>Current User: {user}</p>

                <button onClick={login}>
                    Login
                </button>
            </div>

            <div className="card">
                <h2>Redux Counter</h2>

                <h1>{count}</h1>

                <button onClick={() => dispatch(increment())}>
                    Increase
                </button>

                <button onClick={() => dispatch(decrement())}>
                    Decrease
                </button>
            </div>
        </div>
    );
}

export default App;
