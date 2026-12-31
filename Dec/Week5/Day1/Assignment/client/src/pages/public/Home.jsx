import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, LayoutDashboard, Code } from "lucide-react";

const Home = () => {
  return (
    <section className="min-h-[75vh] flex items-center bg-gradient-to-br from-indigo-50 via-white to-purple-100 px-6">

      <div className="max-w-6xl mx-auto text-center">

        <span className="bg-indigo-100 text-indigo-700 px-5 py-2 rounded-full text-sm font-semibold">
          React Authentication & API Integration
        </span>

        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mt-8 leading-tight">
          Build Secure and
          <span className="text-indigo-600"> Modern Web Applications</span>
        </h1>

        <p className="text-gray-600 max-w-2xl mx-auto mt-6 text-lg">
          Experience a modern React application with authentication,
          protected routes, reusable layouts and real API integration.
        </p>

        <div className="flex justify-center gap-4 mt-8 flex-wrap">

          <Link
            to="/register"
            className="bg-indigo-600 text-white px-7 py-3 rounded-lg flex items-center gap-2 hover:bg-indigo-700"
          >
            Get Started <ArrowRight size={18} />
          </Link>

          <Link
            to="/about"
            className="border border-indigo-600 text-indigo-600 px-7 py-3 rounded-lg hover:bg-indigo-50"
          >
            Learn More
          </Link>

        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-16 text-left">

          {[
            {
              icon: <ShieldCheck />,
              title: "Secure Authentication",
              desc: "Login and registration with token authentication.",
            },
            {
              icon: <LayoutDashboard />,
              title: "Admin Dashboard",
              desc: "Manage dashboard information and user profiles.",
            },
            {
              icon: <Code />,
              title: "API Integration",
              desc: "Connect React frontend with Django backend APIs.",
            },
          ].map((item, index) => (
            <div key={index} className="bg-white p-7 rounded-xl shadow-sm">
              <div className="text-indigo-600 mb-4">{item.icon}</div>
              <h3 className="font-bold text-xl mb-2">{item.title}</h3>
              <p className="text-gray-500">{item.desc}</p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Home;