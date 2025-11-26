import { Link } from "react-router";

export default function Users() {
  const userData = [
    { id: 1, name: "Avinash" },
    { id: 2, name: "Atanu" },
    { id: 3, name: "Subhadip" },
    { id: 4, name: "Babai" },
    { id: 5, name: "Patra" },
    { id: 6, name: "Jena" },
    { id: 7, name: "Bhera" },
  ];
  return (
    <div className="flex justify-around">

      <div>
        <h1 className="text-center mt-10 text-7xl">Users List</h1>
        {userData.map((item) => (
          <div className="p-5">
            <Link
              to={"/users/" + item.id}
              className="text-blue-600 hover:text-blue-500 underline hover:underline decoration-2 text-lg font-semibold"
            >
              {item.name}
            </Link>
          </div>
        ))}
      </div>

      <div>
        <h1 className="text-center mt-10 text-7xl">
          Users list with Name and url
        </h1>
        {userData.map((item) => (
          <div className="p-5">
            <Link
              to={"/users/" + item.id +"/"+ item.name}
              className="text-blue-600 hover:text-blue-500 underline hover:underline decoration-2 text-lg font-semibold"
            >
              {item.name}
            </Link>
          </div>
        ))}
      </div>

    </div>
  );
}
