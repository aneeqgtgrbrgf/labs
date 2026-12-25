import { useState } from "react";
function Counter() {
  const [count, setCount] = useState(0);
  return <div>
    <p className="value">Count: {count}</p>
    <button onClick={() => setCount(count + 1)}>Increase</button>
    <button className="secondary" onClick={() => setCount(count - 1)}>Decrease</button>
    <button className="secondary" onClick={() => setCount(0)}>Reset</button>
  </div>;
}
export default Counter;