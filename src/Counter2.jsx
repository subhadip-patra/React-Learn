import { useEffect } from "react";
function Counter2({ count, data }) {
  const handleCounter = () => {
    console.log("handle Counter Called ");
  };
  const handleData = () => {
    console.log("handle Data Called ");
  };
  useEffect(() => {
    handleCounter();
  }, [count]);

  useEffect(() => {
    handleData();
  }, [data]);
  return (
    <div>
      <h1>Counter Value: {count}</h1>
      <h1>Data Value: {data}</h1>
    </div>
  );
}
export default Counter2;
