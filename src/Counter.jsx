import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [rCount, setRCount] = useState(10);
  const handleCount = () => {
    setCount(count + 1);
    
  };
  const handleCount2 = () => {
    setRCount(rCount - 1);
  };
  return (
    <div>
      <h1>Counter:{count}</h1>
      <button onClick={handleCount}> Update counter</button>
      <h1>Counter:{rCount}</h1>
      <button onClick={handleCount2}> Update counter</button>
    </div>
  );
}
export default Counter;
