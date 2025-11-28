import { useEffect, useState } from "react";

export default function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getUserData();
  }, []);

  const getUserData = async () => {
    const url = "http://localhost:3000/users";
    let response = await fetch(url);
    response = await response.json();
    setData(response);
    setLoading(false);
  };
  return (
    <>
      <h1 className="text-4xl text-center underline ">
        Integrate JSON Server API and Loader
      </h1>

      <div>
        {!loading ? (
          data.map((user) => (
            <ul
              className="flex gap-5 border-2 p-2 m-2 justify-around font-semibold"
              key={user.id}
            >
              <li>{user.name}</li>
              <li>{user.email}</li>
              <li>{user.age}</li>
            </ul>
          ))
        ) : (
          <h1 className="text-3xl text-center">Data Loading...</h1>
        )}
      </div>
    </>
  );
}
