import { NavLink, Outlet } from "react-router";

export default function College3() {
  return (
    <>
      <h1 className="text-center mt-10 text-7xl text-blue-800">College</h1>
      <div className="text-center mt-10 text-purple-700 font-semibold text-2xl bg-purple-50 p-6 rounded-lg shadow-md">
        <NavLink className="ring-2 rounded p-1 m-5 hover:bg-purple-600 hover:text-white" to="student">Student</NavLink>
        <NavLink className="ring-2 rounded p-1 m-5 hover:bg-purple-600 hover:text-white" to="departments">Departments</NavLink>
        <NavLink className="ring-2 rounded p-1 m-5 hover:bg-purple-600 hover:text-white" to="details">College Details</NavLink>
      </div>
      
      <div className="text-center mt-10">
        <NavLink className="text-lg font-semibold ring-3  text-red-800 hover:text-white hover:bg-red-800 rounded p-2" to="/">Home Page</NavLink>
      </div>
      <div className="mt-8">
        <Outlet />
      </div>
    </>
  );
}
