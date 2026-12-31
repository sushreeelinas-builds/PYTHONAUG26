import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">

      <Link to="/" className="text-2xl font-bold text-indigo-600">
        ReactApp
      </Link>

      <div className="flex gap-7 font-medium text-gray-700">
        <Link to="/" className="hover:text-indigo-600">Home</Link>
        <Link to="/about" className="hover:text-indigo-600">About</Link>
        <Link to="/blog" className="hover:text-indigo-600">Blog</Link>
        <Link to="/login" className="hover:text-indigo-600">Login</Link>
        <Link to="/register" className="hover:text-indigo-600">Register</Link>
      </div>

    </nav>
  );
};

export default Navbar;