function Loop() {
  const userdata = [
    {
      name: "subhadip",
      age: 24,
      college: "IIT KGP",
      id: 1,
    },
    {
      name: "Sourav",
      age: 25,
      college: "IIT Ropar",
      id: 2,
    },
    {
      name: "Avinash",
      age: 23,
      college: "IIT Bombay",
      id: 3,
    },
    {
      name: "Atanu",
      age: 22,
      college: "IIT Madras",
      id: 4,
    },
  ];

  return (
    <div>
      <h1> Loop in JSX with Map Function</h1>
      <h2>Mapped User Data</h2>
      <table border={1}>
        <thead>
          <tr>
            <td>Id</td>
            <td>Name</td>
            <td>Age</td>
            <td>College</td>
          </tr>
        </thead>
        <tbody>
          {userdata.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.age}</td>
              <td>{user.college}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Dummy data</h2>
      <table border={1}>
        <thead>
          <tr>
            <td>Id</td>
            <td>Name</td>
            <td>Age</td>
            <td>College</td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>subhadip</td>
            <td>24</td>
            <td>IIT KGP</td>
          </tr>
          <tr>
            <td>1</td>
            <td>subhadip</td>
            <td>24</td>
            <td>IIT KGP</td>
          </tr>
          <tr>
            <td>1</td>
            <td>subhadip</td>
            <td>24</td>
            <td>IIT KGP</td>
          </tr>
          <tr>
            <td>1</td>
            <td>subhadip</td>
            <td>24</td>
            <td>IIT KGP</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
export default Loop;
