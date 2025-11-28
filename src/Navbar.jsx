//when we have to much links in app.jsx we are create another file for links only
import { NavLink, Outlet,Link } from "react-router";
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
          <NavLink className="nav-link p-1 m-1" to="/">
            Home
          </NavLink>
          <NavLink className="nav-link p-1 m-1" to="/about">
            About
          </NavLink>
          <NavLink className="nav-link p-1 m-1" to="/in/user/contact">
            Contact
          </NavLink>
          <NavLink className="nav-link p-1 m-1" to="/college">
            College
          </NavLink>
          <NavLink className="nav-link p-1 m-1" to="/users">
            Users
          </NavLink>
          <NavLink className="nav-link p-1 m-1" to="/users/list">
            List
          </NavLink>
        </div>
      </div>
      <Outlet />
    </>
  );
}
