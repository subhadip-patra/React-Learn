import { useState } from "react";
function Checkbox() {
  const [option, setOption] = useState([]);
  const handleOption = (e) => {
    console.log(e.target.value, e.target.checked);
    if (e.target.checked) {
      setOption([...option, e.target.value]);
    } else {
      setOption([...option.filter((item) => item !== e.target.value)]);
    }
  };
  return (
    <div>
      <h1>Handle Checkbox in React js</h1>
      <h3>Choose the correct ans </h3>
      <input
        type="checkbox"
        onChange={handleOption}
        id="option1"
        value="option1"
      />{" "}
      <label htmlFor="option1"> option 1</label>
      <br />
      <input
        type="checkbox"
        onChange={handleOption}
        id="option2"
        value="option2"
      />{" "}
      <label htmlFor="option2">option 2</label>
      <br />
      <input
        type="checkbox"
        onChange={handleOption}
        id="option3"
        value="option3"
      />{" "}
      <label htmlFor="option3">option 3</label>
      <h2>{option.toString()}</h2>
    </div>
  );
}

export default Checkbox;
