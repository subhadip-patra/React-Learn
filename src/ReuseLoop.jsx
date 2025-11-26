import User2 from "./User2";

function ReuseLoop() {
  const userData = [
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
    <>
      <h1>Reuse Component in Loop</h1>
      {
      userData.map((user) => (
        <div key={user.id}>
            <User2 data={user} />
        </div>
      ))
      }
    </>
  );
}
export default ReuseLoop;
