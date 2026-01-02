import React, { useContext } from "react";
import { ThemeContext } from "../context/theme/ThemeContext";
import { Link } from "react-router-dom";

export default function Exclusive({ blog }) {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`
      rounded-xl
        ${
          theme === "light"
            ? "bg-[#15181e] border border-gray-700 text-white"
            : "bg-white border border-gray-200 text-gray-900"
        }
        w-full
      `}
    >
      <Link to={`/blog/${blog.id}`}>
        <div className="relative w-full h-35">
          <img
            className="w-full rounded-t-xl h-full object-cover"
            src={blog.image || "https://via.placeholder.com/400"}
            alt={blog.title}
          />
          <span
            className={`
            absolute top-3 left-3 px-3 py-1 text-xs font-semibold rounded-full
            ${
              theme === "light"
                ? "bg-blue-600 text-white"
                : "bg-blue-100 text-blue-700"
            }
          `}
          >
            {blog.category || "Exclusive"}
          </span>
        </div>

        <div className="p-4 flex flex-col justify-between h-[200px]">
          <div>
            <h2 className="text-xl lg:text-2xl font-bold mb-2 line-clamp-2">
              {blog.title}
            </h2>
            <p className="text-sm lg:text-base text-gray-500 mb-4 line-clamp-2">
              {blog.description || blog.content}
            </p>
          </div>

          <div className="flex items-center justify-between text-gray-400 text-xs lg:text-sm">
            <div className="flex items-center gap-2">
              <span className="font-medium">{blog.author}</span>
              <span>•</span>
              <span>
                {blog.createdAt
                  ? new Date(blog.createdAt).toLocaleDateString("en-IN")
                  : ""}
              </span>
            </div>
            <button
              className={`
              text-xs lg:text-sm px-3 py-1 rounded-full font-semibold
              ${
                theme === "light"
                  ? "bg-blue-600 text-white"
                  : "bg-blue-100 text-blue-700"
              }
              hover:opacity-90 transition
            `}
            >
              Read More
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
}
