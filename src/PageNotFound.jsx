import { NavLink } from "react-router";

export default function PageNotFound() {
  return (
    <div className="flex flex-col justify-center items-center gap-5 mt-20">
      <h1 className="text-7xl text-amber-200 ">Page not found </h1>
      <h1 className="text-7xl text-orange-500 ">404 error </h1>
      <div>
        <NavLink
          className="ring-2 rounded p-1 text-red-800 hover:text-white hover:bg-red-800 font-semibold"
          to="/"
        >
          Home Page
        </NavLink>
      </div>
      <img
        className="w-96 h-auto "
        alt="404 Error Animation"
        src="https://cdn.svgator.com/images/2022/01/funny-404-error-page-design.gif"
      />
    </div>
  );
}
//flex flex-col justify-center items-center gap-5 mt-20
