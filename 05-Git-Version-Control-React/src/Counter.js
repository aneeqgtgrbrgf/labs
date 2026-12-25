import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <section className="counter-card">
            <h2>React Counter</h2>

            <p>{count}</p>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>

            <button onClick={() => setCount(count - 1)}>
                Decrease
            </button>

            <button onClick={() => setCount(0)}>
                Reset
            </button>
        </section>
    );
}

export default Counter;