import React, { useState, useCallback } from "react";

// Child Component
const Child = React.memo(({ onButtonClick }) => {
  console.log("Child component rendered");

  return (
    <div>
      <button onClick={onButtonClick}>
        Child Button
      </button>
    </div>
  );
});

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  const handleClick = useCallback(() => {
    console.log("Child button clicked");
    setMessage("Child Button Clicked");
  }, []);

  console.log("Parent component rendered");

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment Count
      </button>

      <p>{message}</p>

      <Child onButtonClick={handleClick} />
    </div>
  );
}

export default App;