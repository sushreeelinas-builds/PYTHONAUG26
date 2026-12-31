import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, LayoutDashboard, Code } from "lucide-react";

const Home = () => {
  return (
    <section className="min-h-[75vh] flex items-center bg-gradient-to-br from-indigo-50 via-white to-purple-100 px-6">

      <div className="max-w-6xl mx-auto text-center">

        

        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mt-8 leading-tight">
          Create a Blog worth sharing
         
        </h1>

        <p className="text-gray-600 max-w-2xl mx-auto mt-6 text-lg">
          Get a full of intuitive design features and powerful marketing tools 
          to create a unique blog that leaves a lasting impression.
        </p>

        <div className="flex justify-center gap-4 mt-8 flex-wrap">

          <Link
            to="/register"
            className="bg-indigo-600 text-white px-7 py-3 rounded-lg flex items-center gap-2 hover:bg-indigo-700"
          >
            Start Blogging <ArrowRight size={18} />
          </Link>

         

        </div>

       

      </div>
    </section>
  );
};

export default Home;