import { useState } from "react";
function Toggle() {
  const [isVisible, setIsVisible] = useState(false);
  return <div>
    <button onClick={() => setIsVisible(!isVisible)}>{isVisible ? "Hide Text" : "Show Text"}</button>
    {isVisible && <p className="toggle-message">Hello! This text is displayed using the React useState Hook.</p>}
  </div>;
}
export default Toggle;