import { useEffect } from "react";

function Counter3({ count, data }) {
  useEffect(() => {
    console.log("mounting phase");
  }, []);
  useEffect(() => {
    console.log("Update phase");
  }, [count]);
  useEffect(() => {
    return () => {
      console.log("unmount phase");
    };
  },[]);
  return (
    <div>
      <h1>Counter Value: {count}</h1>
      <h1>Data Value: {data}</h1>
    </div>
  );
}
export default Counter3;
