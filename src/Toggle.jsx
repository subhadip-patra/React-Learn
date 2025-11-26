import { useState } from "react";
function Toggle() {
  const [display, setDisplay] = useState(true);
  const [count, setCount] = useState(0);
  function setCounter() {
    setCount(count + 1);
  }

  return (
    <div>
      <h1>Toggle in React js .</h1>
      <button onClick={() => setDisplay(!display)}>Toggle</button>
      {display ? <h1>Day Mode</h1> : <h1>Night Mode</h1>}

      <h1>Multiple Condition in React js .</h1>
      <h1>{count}</h1>
      <button onClick={setCounter}>counter</button>
      {count == 0 ? (
        <h1>Condition 0</h1>
      ) : count == 1 ? (
        <h1>Condition 1</h1>
      ) : count == 2 ? (
        <h1>Condition 2</h1>
      ) : count == 3 ? (
        <h1>Condition 3</h1>
      ) : count == 4 ? (
        <h1>Condition 4</h1>
      ) : count == 5 ? (
        <h1>Condition 5</h1>
      ) : (
        <h1>Other Condition</h1>
      )}
    </div>
  );
}

export default Toggle;
