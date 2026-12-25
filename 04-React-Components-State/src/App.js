import Welcome from "./Welcome";
import Counter from "./Counter";
import Toggle from "./Toggle";
function App() {
  return <main className="container">
    <h1>Introduction to React.js</h1>
    <p className="subtitle">Lab 4: Components and State</p>
    <Welcome />
    <section className="card"><h2>Counter Component</h2><Counter /></section>
    <section className="card"><h2>Toggle Component</h2><Toggle /></section>
  </main>;
}
export default App;