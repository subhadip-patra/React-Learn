import { useState, useEffect } from "react";

function Clock({ color }) {
  const [time, setTime] = useState(0);
  useEffect(() => {
    setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
  }, []);
  return (
    <div>
      <h2
        style={{
          border: "2px solid yellow",
          width: "150px",
          padding: "30px",
          borderRadius: "10px",
          backgroundColor: "black",
          color: color,
        }}
      >
        {time}
      </h2>
    </div>
  );
}

export default Clock;
