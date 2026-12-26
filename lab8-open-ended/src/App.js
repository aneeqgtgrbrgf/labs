import React, { useState } from "react";
import "./App.css";

// Task 1: Arrow Function
const Greeting = () => {
  return <h2>Hello, React!</h2>;
};

function App() {
  // Task 2: Variables
  const title = "React ES6 Lab";
  let message = "Learning ES6 features";

  // Task 3: Destructuring
  const user = { name: "Ali", age: 22 };
  const { name, age } = user;

  const colors = ["Red", "Blue", "Green"];
  const [firstColor, secondColor, thirdColor] = colors;

  // Task 4: Ternary Operator
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  // Task 5: Spread Operator
  const [numbers, setNumbers] = useState([1, 2, 3]);

  const addNumber = () => {
    setNumbers([...numbers, numbers.length + 1]);
  };

  return (
    <div className="container">
      <h1>{title}</h1>
      <p>{message}</p>

      <section>
        <h3>Task 1: Arrow Function</h3>
        <Greeting />
      </section>

      <section>
        <h3>Task 2: Variables</h3>
        <p>{title}</p>
        <p>{message}</p>
      </section>

      <section>
        <h3>Task 3: Destructuring</h3>
        <p>Name: {name}</p>
        <p>Age: {age}</p>
        <p>First Color: {firstColor}</p>
        <p>Second Color: {secondColor}</p>
        <p>Third Color: {thirdColor}</p>
      </section>

      <section>
        <h3>Task 4: Ternary Operator</h3>
        <h2>
          {isLoggedIn ? "Welcome Back!" : "Please Log In"}
        </h2>

        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
          {isLoggedIn ? "Logout" : "Login"}
        </button>
      </section>

      <section>
        <h3>Task 5: Spread Operator</h3>
        <p>Numbers: {numbers.join(", ")}</p>

        <button onClick={addNumber}>Add Number</button>
      </section>
    </div>
  );
}

export default App;
