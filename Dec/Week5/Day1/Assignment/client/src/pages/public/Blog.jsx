import React from "react";

const blogs = [
  {
    id: 1,
    title: "Introduction to React",
    category: "React",
    description: "Learn the fundamentals of React and component-based development.",
  },
  {
    id: 2,
    title: "Understanding Authentication",
    category: "Security",
    description: "Explore token authentication and protected application routes.",
  },
  {
    id: 3,
    title: "React API Integration",
    category: "Development",
    description: "Connect your React frontend with backend APIs using Axios.",
  },
];

const Blog = () => {
  return (
    <section className="py-20 px-6 bg-slate-50 min-h-[70vh]">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-center text-slate-900">
          Our Blog
        </h1>

        <p className="text-gray-500 text-center mt-4">
          Explore articles about modern web development.
        </p>

        <div className="grid md:grid-cols-3 gap-7 mt-12">

          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-xl shadow-md p-7 hover:-translate-y-1 transition"
            >
              <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm">
                {blog.category}
              </span>

              <h2 className="text-xl font-bold mt-5">
                {blog.title}
              </h2>

              <p className="text-gray-500 mt-3">
                {blog.description}
              </p>

              <button className="text-indigo-600 font-semibold mt-5">
                Read More →
              </button>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Blog;