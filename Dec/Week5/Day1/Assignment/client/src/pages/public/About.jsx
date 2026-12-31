
import React from "react";
import {
  Code2,
  ShieldCheck,
  Zap,
  BookOpen,
  BrainCircuit,
  Rocket,
  Target,
  Lightbulb,
} from "lucide-react";

const About = () => {
  const features = [
    {
      icon: <Code2 size={28} />,
      title: "Web Development",
      description:
        "Explore React, JavaScript, HTML, CSS, and modern web development technologies.",
    },
    {
      icon: <BrainCircuit size={28} />,
      title: "AI & Innovation",
      description:
        "Discover artificial intelligence, machine learning, and emerging technologies.",
    },
    {
      icon: <BookOpen size={28} />,
      title: "Learning Resources",
      description:
        "Learn through practical tutorials, coding guides, and programming insights.",
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Trusted Content",
      description:
        "Access informative, valuable, and technology-focused articles.",
    },
    {
      icon: <Zap size={28} />,
      title: "Latest Tech Updates",
      description:
        "Stay informed about the latest IT trends, tools, and innovations.",
    },
    {
      icon: <Rocket size={28} />,
      title: "Developer Growth",
      description:
        "Improve your technical skills and grow your career in the IT industry.",
    },
  ];

  return (
    <section className="min-h-screen bg-slate-50 py-20 px-6">

      <div className="max-w-6xl mx-auto">

        {/* HERO SECTION */}
        <div className="text-center max-w-3xl mx-auto">

          <span className="inline-block bg-indigo-100 text-indigo-600 px-5 py-2 rounded-full text-sm font-semibold mb-5">
            About Our Blog
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Exploring Technology,
            <span className="text-indigo-600"> Inspiring Innovation.</span>
          </h1>

          <p className="text-gray-600 text-lg mt-6 leading-8">
            Welcome to our IT blog, your destination for technology
            insights, programming tutorials, development tips, and
            the latest innovations in the digital world.
          </p>

        </div>

        {/* ABOUT SECTION */}
        <div className="grid md:grid-cols-2 gap-12 items-center mt-20">

          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-5">
              Who We Are
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
              We are passionate about technology and dedicated to
              sharing knowledge that helps students, developers,
              and tech enthusiasts stay updated in the constantly
              evolving IT industry.
            </p>

            <p className="text-gray-600 leading-8">
              From web development and Python programming to
              artificial intelligence and modern software
              technologies, our blog brings useful information
              and learning resources together in one place.
            </p>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-10 text-white shadow-xl">
            <Lightbulb size={45} className="mb-6" />

            <h2 className="text-3xl font-bold mb-4">
              Learn. Explore. Innovate.
            </h2>

            <p className="text-indigo-100 leading-8">
              Technology is always evolving. Our goal is to make
              learning easier, inspire creativity, and help
              everyone turn ideas into meaningful digital solutions.
            </p>
          </div>

        </div>

        {/* FEATURES SECTION */}
        <div className="mt-24 text-center">

          <h2 className="text-3xl font-bold text-slate-900">
            What You'll Find Here
          </h2>

          <p className="text-gray-500 mt-4">
            Everything you need to explore and grow in technology.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-12">

            {features.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >

                <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 mb-6">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-500 leading-7">
                  {item.description}
                </p>

              </div>
            ))}

          </div>
        </div>

        {/* MISSION & VISION */}
        <div className="grid md:grid-cols-2 gap-8 mt-24">

          <div className="bg-white p-9 rounded-2xl shadow-sm border border-gray-100">
            <Target className="text-indigo-600 mb-5" size={35} />

            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Our Mission
            </h2>

            <p className="text-gray-600 leading-8">
              To provide valuable technology knowledge, practical
              programming resources, and useful insights that
              empower learners and developers to build their skills.
            </p>
          </div>

          <div className="bg-white p-9 rounded-2xl shadow-sm border border-gray-100">
            <Rocket className="text-indigo-600 mb-5" size={35} />

            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Our Vision
            </h2>

            <p className="text-gray-600 leading-8">
              To create an inspiring technology community where
              people can share knowledge, explore new ideas,
              discover innovations, and grow together.
            </p>
          </div>

        </div>

       

      </div>
    </section>
  );
};

export default About;
