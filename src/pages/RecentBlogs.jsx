import React, { useContext } from "react";
import { ThemeContext } from "../context/theme/ThemeContext";
import { Link } from "react-router-dom";

export default function RecentBlogs({ blogs }) {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="flex flex-col gap-6">
      {blogs.map((blog) => (
        // <Link to= {`blog/${blog.id}`}>
        <Link to= {`blog/${blog.id}`}
          key={blog.id}
          className={`
            flex flex-row
            ${theme === "light" ? "bg-[#15181e] border-b border-gray-700 text-white" : "bg-white border-b border-gray-200 text-gray-900"}
          `}
        >
          <div className="w-1/3 relative">
            <img
              className="w-full  h-24 object-cover" 
              src={blog.image || "https://via.placeholder.com/400"}
              alt={blog.title}
            />
            <span
              className={`
                absolute top-1 left-1 px-2 py-0.5 text-[10px] font-semibold rounded-full
                ${theme === "light" ? "bg-blue-600 text-white" : "bg-blue-100 text-blue-700"}
              `}
            >
              {blog.category || "Blog"}
            </span>
          </div>

          <div className="w-2/3 p-2 flex flex-col justify-between">
            <div>
              <h2 className="text-sm font-bold mb-1 line-clamp-1">{blog.title}</h2>
              <p className="text-xs text-gray-400 line-clamp-1">
                {blog.description || blog.content}
              </p>
            </div>

            <div className="flex items-center justify-between text-gray-400 text-[10px] mt-1">
              <div className="flex items-center gap-1">
                <span className="font-medium">{blog.author}</span>
                <span>•</span>
                <span>{blog.createdAt ? new Date(blog.createdAt).toLocaleDateString("en-IN") : ""}</span>
              </div>
            </div>
          </div>
        </Link>
          // </Link>
      ))}
    </div>
  );
}
