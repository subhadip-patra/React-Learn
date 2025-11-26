import { NavLink, Outlet } from "react-router";

export default function Department() {
  return (
    <>
      <h1 className=" text-center text-sky-900 text-7xl mt-20">College Departments Page</h1>
      <div className="text-center mt-30 ">
      <NavLink className=" text-lg font-bold ring-2 rounded p-1 m-5 hover:bg-purple-600 hover:text-white" to="department1">Department 1</NavLink>
      <NavLink className=" text-lg font-bold ring-2 rounded p-1 m-5 hover:bg-purple-600 hover:text-white" to="department1">Department 2</NavLink>
      <NavLink className=" text-lg font-bold ring-2 rounded p-1 m-5 hover:bg-purple-600 hover:text-white" to="department1">Department 3</NavLink>
      </div>
      <Outlet/>
      
    </>
  );
}
