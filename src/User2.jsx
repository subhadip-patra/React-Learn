function User2({ data }) {
  return (
    <div style={{border:"2px green solid", margin:"10px", padding:"10px", borderRadius:"20px"}}>
      <p>Name: <span style={{color: "blue"}}>{data.name}</span></p>
      <p>Age: <span style={{color: "green"}}>{data.age}</span></p>
      <p>College: <span style={{color: "red"}}>{data.college}</span></p>
    </div>
  );
}
export default User2;
