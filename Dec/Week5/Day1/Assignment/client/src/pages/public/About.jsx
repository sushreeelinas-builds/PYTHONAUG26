import React from "react";
import { Code, Shield, Zap } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: <Code size={28} />,
      title: "Modern Technology",
      description: "Built using React, Tailwind CSS and React Router.",
    },
    {
      icon: <Shield size={28} />,
      title: "Secure Authentication",
      description: "Token-based login and protected admin routes.",
    },
    {
      icon: <Zap size={28} />,
      title: "API Integration",
      description: "Real-time communication with a Django backend.",
    },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">

        <h1 className="text-4xl font-bold text-slate-900">
          About Our Application
        </h1>

        <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
          This project demonstrates React authentication, reusable
          layouts, protected routes and backend API integration.
        </p>

        <div className="grid md:grid-cols-3 gap-7 mt-12">

          {features.map((item, index) => (
            <div key={index} className="bg-white shadow-md rounded-xl p-7">
              <div className="text-indigo-600 flex justify-center mb-5">
                {item.icon}
              </div>

              <h2 className="font-bold text-xl mb-3">{item.title}</h2>

              <p className="text-gray-500">{item.description}</p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default About;