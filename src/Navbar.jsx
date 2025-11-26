//when we have to much links in app.jsx we are create another file for links only
import { Link, Outlet } from "react-router";
export default function Navbar() {
  return (
    <>
      <div className="flex justify-between p-4 m-1 bg-pink-200">
        <div>
          <Link className="text-3xl font-extrabold text-blue-400 " to="/">
            LOGO
          </Link>
        </div>
        <div className="text-red-600 text-2xl font-semibold flex gap-3">
          <Link className="p-1 m-1" to="/">Home</Link>
          <Link className="p-1 m-1" to="/about">About</Link>
          <Link className="p-1 m-1" to="/in/user/contact">Contact</Link>
          <Link className="p-1 m-1" to="/college">College</Link>
          <Link className="p-1 m-1" to="/users">Users</Link>
          <Link className="p-1 m-1" to="/users/list">List</Link>

        </div>
      </div>
      <Outlet />
    </>
  );
}
