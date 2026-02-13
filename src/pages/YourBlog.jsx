import React, { useContext } from "react";
import { AuthContext } from "../context/auth/AuthContext";
import { BlogContext } from "../context/blogs/BlogContext";
import { useNavigate } from "react-router-dom";
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { ThemeContext } from "../context/theme/ThemeContext";

export default function YourBlog() {
  const { state } = useContext(AuthContext);
  const { savedBlog, deleteBlog } = useContext(BlogContext);
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const isLight = theme === "light";
  const user = state.user;

  if (!user || !user.isAuthor) {
    return (
      <p className={`text-center py-20 text-lg font-semibold ${isLight ? "bg-[#15181e] text-white" : "bg-white text-black"}`}>
        Only authors can access this page
      </p>
    );
  }

  const userBlogs = savedBlog.filter(
    (blog) => blog.authorEmail === user.email
  );

  return (
    <div
      className={`min-h-screen px-4 sm:px-10 lg:px-32 py-10 ${
        isLight ? "bg-[#15181e] text-white" : "bg-gray-50 text-black"
      }`}
    >
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold">Your Blogs</h1>
        <span className="text-sm opacity-70">
          Total: {userBlogs.length}
        </span>
      </div>

      {userBlogs.length === 0 ? (
        <div className="text-center mt-20 opacity-70">
          <p className="text-lg">You haven’t created any blogs yet.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {userBlogs.map((blog) => (
            <div
              key={blog.id}
              className={`rounded-xl border shadow-sm hover:shadow-lg transition overflow-hidden ${
                isLight ? "bg-[#1c2028] border-gray-700" : "bg-white"
              }`}
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-40 object-cover"
              />

              <div className="p-4 flex flex-col gap-3">
                <h2 className="font-semibold text-lg line-clamp-2">
                  {blog.title}
                </h2>

                <div className="flex justify-between items-center text-xs opacity-70">
                  <span className="px-2 py-1 rounded bg-[#375c59] text-white">
                    {blog.category}
                  </span>
                  <span>
                    {blog.createdAt
                      ? new Date(blog.createdAt).toLocaleDateString("en-IN")
                      : ""}
                  </span>
                </div>
                <div className="flex justify-end gap-3 pt-2 border-t border-gray-600/30">
                  <button
                    onClick={() => navigate(`/create/${blog.id}`)}
                    className="text-xl text-[#4fd1c5] hover:scale-110 transition cursor-pointer"
                    title="Edit"
                  >
                    <FaEdit />
                  </button>

                  <button
                    onClick={() => deleteBlog(blog.id)}
                    className="text-xl text-red-400 hover:scale-110 transition cursor-pointer"
                    title="Delete"
                  >
                    <MdDelete />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
