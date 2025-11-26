function AddUser({ setUser }) {
  return (
    <div>
      <h1>AddUser</h1>
      <input
        type="text"
        onChange={(event) => setUser(event.target.value)}
        placeholder="Enter user name "
      />
      <hr />
    </div>
  );
}
export default AddUser;
