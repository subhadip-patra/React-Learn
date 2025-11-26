import Student from "./Student";

function College({ college }) {
  return (
    <div style={{borderBottom:"2px green solid" ,margin:"10px",padding:"10px", width:"40%",borderRadius:"50px", backgroundColor:"lightgrey",color:"darkblue"}}>
      <h1>Name: {college.name}</h1>
      <ul>
        <li>
          <h3>City: {college.city}</h3>
        </li>
        <li>
          <h3>Website: {college.website}</h3>
        </li>

        {college.students.map((student) => (
          <div>
            <Student student={student} />
          </div>
        ))}
      </ul>
      <br />
    </div>
    
  );
}
export default College;
