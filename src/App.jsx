import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router";
import Home from "./Home";
import Navbar from "./Navbar";
import Contactus from "./Contactus";
import PageNotFound from "./Pagenotfound";
import College from "./College3";
import Student3 from "./Student3";
import Department from "./Department";
import Details from "./Details";
import Thankyou from "./Thankyou";

export default function App() {
  return (
    <>
      {/* <Navbar /> */}
      <Routes>
        <Route element={<Navbar/>}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<h1 className="flex justify-center text-sky-900 text-9xl">About Page </h1>}/>
        <Route path="/contact" element={<Contactus />} />
        </Route>

        
        
        
        <Route path="/college" element={<College />}>
          <Route path="student" element={<Student3 />} />
          <Route path="departments" element={<Department />}>
            <Route path="department1" element={<Thankyou />} />
          </Route>
          <Route path="details" element={<Details />} />
        </Route>
        <Route path="/*" element={<PageNotFound />} />
        {/* <Route path="*" element={<Navigate to="/" />} /> */}
      </Routes>
    </>
  );
}
