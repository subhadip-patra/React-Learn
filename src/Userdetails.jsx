import { NavLink, useParams } from "react-router";

export default function Userdetails() {
  const paramData = useParams();
  return (
    <>
      <h1 className="text-center mt-10 text-7xl"> User Detail Page</h1>
      <div className="text-2xl p-2">User id is :{paramData.id}</div>
      <div className="mt-5 p-5">
        <NavLink
          className="text-2xl p-1 ring-2 rounded font-bold hover:text-white hover:bg-black "
          to="/users"
        >
          back
        </NavLink>
      </div>
    </>
  );
}
