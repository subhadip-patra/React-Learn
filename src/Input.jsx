import { useState } from "react";
function Input() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [num, setNum] = useState("");
  const [a, setA] = useState("");

  function userNameHandler() {
    setA("username: " + firstName + lastName + num);
  }
  function clickHandler() {
    setA("");
    setFirstName("");
    setLastName("");
    setNum("");
  }

  return (
    <div>
      <h1>Get input field value</h1>
      <input
        style={{ margin: "10px" }}
        type="text"
        placeholder="First Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />
      <input
        style={{ margin: "10px" }}
        type="text"
        placeholder="Last Name"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      />
      <input
        style={{ margin: "10px" }}
        type="text"
        placeholder="Input two numbers"
        value={num}
        onChange={(e) => setNum(e.target.value)}
      />
      <button style={{ margin: "10px" }} onClick={userNameHandler}>
        Submit
      </button>
      <button style={{ margin: "10px" }} onClick={clickHandler}>
        Clear
      </button>
      <h1>{a}</h1>
    </div>
  );
}
export default Input;
