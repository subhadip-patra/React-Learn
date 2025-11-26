function User({ name="New User" }) {
  return (
    <div>
      <h1> User Component</h1>
      <h2>Hi {name} ,how are you?</h2>
    </div>
  );
}
export default User;

//previoius code
{
  /* <hr />
      <h1 style={{ color: "blue" }}>User Component</h1>
      <hr />
      <h2>Name:{user.name}</h2>
      <h2>Age:{user.age}</h2>
      <h2>Mail:{user.mail}</h2> */
}
