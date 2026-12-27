import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 flex items-center justify-center px-6 
     bg-fixed bg-cover bg-contain bg-no-repeat overflow-hidden
    bg-[url('https://static.vecteezy.com/system/resources/thumbnails/067/139/085/small_2x/navy-blue-background-featuring-vibrant-lime-green-leaves-for-creative-design-photo.jpg')]">

      <div className="max-w-8xl text-">

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 ml-180">
          Welcome to <span className="text-purple-600">MyApp</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed ml-182">
          We're glad to have you here! Create your account, explore
          our platform, <br/>and enjoy a simple and secure experience.
        </p>

        <Link
          to="/register"
          className="ml-240 inline-block bg-purple-600 hover:bg-purple-700
          text-white font-semibold px-10 py-4 rounded-xl
          shadow-lg shadow-purple-500/30 transition duration-300
          hover:scale-105"
        >
          Get Started →
        </Link>

        <p className="text-gray-400 mt-8 ml-235">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-green-400 hover:text-purple-300 font-semibold"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Home;
