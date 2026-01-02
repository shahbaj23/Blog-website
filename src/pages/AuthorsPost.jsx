import React, { useContext } from "react";
import { AuthContext } from "../context/auth/AuthContext";
import { Link, useParams } from "react-router-dom";
import { BlogContext } from "../context/blogs/BlogContext";
import { ThemeContext } from "../context/theme/ThemeContext";

export default function AuthorsPost() {
  const { id } = useParams();

  const { savedBlog } = useContext(BlogContext);
  const {theme} = useContext(ThemeContext)
  const isLight = theme === "light"

  const authorBlogs = savedBlog.filter((blog) => blog.authorEmail === id);

  if (authorBlogs.length === 0) {
    return <p className="text-center mt-10">No blogs found</p>;
  }

  return (
    <>
      <div className={`md:px-30 px-6 md:py-10 py-4 ${isLight ? "bg-[#15181e] text-white": "bg-white text-black"}`}>
        <h1 className="text-2xl font-bold mb-6">Author Blogs</h1>

        <div className="flex flex-col gap-6">
          {authorBlogs.map((blog) => (
            <Link
              to={`/blog/${blog.id}`}
              key={blog.id}
              className={`border rounded-xl p-5 shadow-sm hover:shadow-md transition ${isLight ? "bg-[#15181e]" : "bg-white"}`}
            >
              <div className="flex justify-between gap-6">
                <div className="flex-1">
                  <h2 className="text-lg font-semibold mb-2 line-clamp-1">{blog.title}</h2>

                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {blog.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className={`text-white px-3 py-1 rounded-full ${
                          isLight ? " bg-gray-600" : "bg-[#375c59] "
                        }`}>{blog.author}</span>
                    <span>{blog.createdAt ? new Date(blog.createdAt).toLocaleDateString("en-IN"): ""}</span>
                  </div>
                </div>

                <img
                  src={blog.image}
                  alt="blog"
                  className="w-20 h-20 object-contain"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
