import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { BlogContext } from "../context/blogs/BlogContext";
import { ThemeContext } from "../context/theme/ThemeContext";
import { FaArrowLeft } from "react-icons/fa";
import { AuthContext } from "../context/auth/AuthContext";
import { FaRegCalendarAlt } from "react-icons/fa";
import Comments from "./Comments";

export default function BlogDetails() {
  const { id } = useParams();
  const { savedBlog } = useContext(BlogContext);
  const { theme } = useContext(ThemeContext);
  const { state } = useContext(AuthContext);

  const { users } = state;

  const isLight = theme === "light";
  const blog = savedBlog.find((b) => b.id === Number(id));

  const authorUser = users.find(
    (u) => u.isAuthor && u.email === blog.authorEmail,
  );

  const blogDate = blog.createdAt ? new Date(blog.createdAt) : null;

  if (!blog) {
    return (
      <div className="text-center mt-20 text-xl text-gray-500">
        Blog not found
      </div>
    );
  }

  return (
    <div
      className={`pb-10 ${isLight ? "bg-[#15181e]" : "bg-white"} min-h-screen`}
    >
      <div className="mx-auto max-w-4xl px-4 md:px-7 py-6">
        <Link
          to="/"
          className={`inline-flex items-center gap-2 mb-6 text-sm font-medium ${
            isLight
              ? "text-gray-300 hover:text-white"
              : "text-gray-600 hover:text-black"
          }`}
        >
          <FaArrowLeft /> Back
        </Link>

        <div className="flex gap-2 mb-3">
          {authorUser && (
            <img
              src={authorUser.avatar}
              className="w-10 h-10 border rounded-full"
              alt=""
            />
          )}

          <div>
            {authorUser && (
              <Link
                to={`/author/${authorUser.email}`}
                className={`${isLight ? "text-gray-400" : "text-gray-500"}`}
              >
                By {blog.author}
              </Link>
            )}
            {blogDate && (
              <span
                className={`flex items-center gap-1 text-sm ${
                  isLight ? "text-gray-400" : "text-gray-500"
                }`}
              >
                {/* <FaRegCalendarAlt /> */}
                {blogDate.toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            )}
          </div>
        </div>

        <img
          src={blog.image}
          alt={blog.title}
          className="w-full md:h-[380px] h-[300px] object-cover rounded shadow-lg"
        />

        <div
          className={`mt-8 rounded-2xl ${
            isLight ? "bg-[#15181e] text-white" : "bg-white text-gray-900"
          }`}
        >
          <h1 className="text-2xl md:text-3xl font-bold leading-tight">
            {blog.title}
          </h1>
          <div className="flex flex-wrap gap-3 items-center text-sm mt-4">
            <span className="px-3 py-1 rounded-full bg-cyan-600 text-white">
              {blog.category}
            </span>

            {blog.isFeatured && (
              <span className="px-2 py-1 text-xs rounded-full bg-green-600 text-white">
                Features
              </span>
            )}

            {blog.isTopBlog && (
              <span className="px-2 py-1 text-xs rounded-full bg-blue-600 text-white">
                Top Blog
              </span>
            )}
          </div>
          <div className="my-6 border-t border-gray-700/40"></div>

          <div className={`${isLight ? "text-gray-300" : "text-gray-700"}`}>
            {blog.description.split("\n\n").map((para, index) => (
              <p key={index} className="mb-5 text-lg leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </div>
        <Comments />
      </div>
    </div>
  );
}
