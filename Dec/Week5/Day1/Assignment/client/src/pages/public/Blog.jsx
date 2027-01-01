
import React, { useEffect, useState } from "react";
import API from "../../services/api";

const Blog = () => {

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const getBlogs = async () => {
    try {
      setLoading(true);

      const response = await API.get("/blog/get/");

      setBlogs(response.data.data || []);

    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getBlogs();
  }, []);

  return (
    <section className="py-20 px-6 bg-slate-50 min-h-[70vh]">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-slate-900">
          Our Blog
        </h1>

        <p className="text-gray-500 text-center mt-4">
          Explore articles about modern web development.
        </p>

        {loading && (
          <p className="text-center text-gray-500 mt-12">
            Loading blogs...
          </p>
        )}

        {!loading && blogs.length === 0 && (
          <p className="text-center text-gray-500 mt-12">
            No blogs available. Create your first blog!
          </p>
        )}

        {!loading && blogs.length > 0 && (
          <div className="grid md:grid-cols-3 gap-7 mt-12">
            {blogs.map((blog) => (

              <div
                key={blog.id}
                className="bg-white rounded-xl shadow-md p-7 hover:-translate-y-1 transition"
              >

                <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm">
                  {blog.category || "Technology"}
                </span>

                <h2 className="text-xl font-bold mt-5 text-slate-900">
                  {blog.title}
                </h2>

                <p className="text-gray-500 mt-3">
                  {blog.content}
                </p>

                <p className="text-gray-400 text-sm mt-4">
                  By {blog.username || blog.user?.username || "Author"}
                </p>

                <p className="text-gray-400 text-xs mt-2">
                  {blog.created_at
                    ? new Date(blog.created_at).toLocaleDateString()
                    : ""}
                </p>

                <button
                  onClick={() => {
                    alert(blog.content);
                  }}
                  className="text-indigo-600 font-semibold mt-5"
                >
                  Read More →
                </button>

              </div>

            ))}

          </div>

        )}

      </div>
    </section>
  );
};

export default Blog;
