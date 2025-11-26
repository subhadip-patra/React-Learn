import { useState } from "react";
function RadioDropdown() {
  const [gender, setGender] = useState("male");
  const [city, setCity] = useState("kolkata");
  return (
    <>
      <h1>Radio and Dropdown</h1>
      <h4>Select Gender</h4>
      <input
        type="radio"
        onChange={(e) => setGender(e.target.value)}
        name="gender"
        checked={gender == "male"}
        value="male"
        id="male"
      />
      <label htmlFor="male">Male</label>

      <input
        type="radio"
        onChange={(e) => setGender(e.target.value)}
        name="gender"
        checked={gender == "female"}
        value="female"
        id="female"
      />
      <label htmlFor="female">Female</label>
      <h2>Selected Gender: {gender}</h2>

      <br />
      <br />
      <h4>Select City</h4>
      <select
        onChange={(e) => setCity(e.target.value)}
        defaultValue={"kolkata"}
      >
        <option value="bankura">Bankura</option>
        <option value="kolkata">Kolkata</option>
        <option value="delhi"> Delhi</option>
      </select>
      <h2>Selected City: {city}</h2>
    </>
  );
}
export default RadioDropdown;
