import { useContext, useState } from "react";
import "../index.css";
import { BlogContext } from "../context/blogs/BlogContext";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/theme/ThemeContext";

export default function FeaturesBlog() {
  const { savedBlog, activeCategory } = useContext(BlogContext);
  const [viewMore, setViewMore] = useState(12);
  const { theme } = useContext(ThemeContext);

  const featuresBlog = savedBlog.filter(
    (blog) =>
      blog.isFeatured &&
      (activeCategory === "All" || blog.category === activeCategory)
  );

  const viewMoreBlog = featuresBlog.slice(0, viewMore);

  return (
    <div className="w-full">
      <h1
        className={`text-3xl md:text-4xl py-8 font-bold text-gray-800 ${
          theme === "light" ? "bg-[#15181e] text-white" : "bg-white"
        }`}
      >
        Features Blogs
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {viewMoreBlog.map((blog) => (
          <Link
            to={`/blog/${blog.id}`}
            key={blog.id}
            className={`flex flex-col border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden ${
              theme === "light" ? "bg-[#15181e] text-white" : "bg-white"
            }`}
          >
            <div className="relative group">
              <img
                className="w-full h-48 object-cover"
                src={blog.image}
                alt={blog.title}
              />
            </div>

            <div
              className={`p-4 flex flex-col flex-1 ${
                theme === "light"
                  ? "bg-[#15181e] text-white"
                  : "bg-white text-black"
              }`}
            >
              <h2 className="font-semibold text-lg md:text-xl tracking-tight line-clamp-2 mb-2">
                {blog.title}
              </h2>

              <p className="text-sm line-clamp-3 mb-2">{blog.description}</p>

              <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
                <span className={`text-white px-3 py-1 rounded-full ${
                          theme === "light" ? " bg-gray-600" : "bg-[#375c59] "
                        }`}>{blog.category}</span>
                <span>{blog.createdAt ? new Date(blog.createdAt).toLocaleDateString("en-IN") : ""}</span>
              </div>

              <button
                className={`mt-auto text-sm font-medium py-2 cursor-pointer rounded transition-colors duration-300 ${
                  theme === "light"
                    ? "bg-[#d4d4d4] text-black"
                    : "bg-[#375c59] hover:bg-[#2c4a47] text-white"
                }`}
              >
                Read More
              </button>
            </div>
          </Link>
        ))}
      </div>
      {viewMore < featuresBlog.length && (
        <div className="text-center mt-7">
          <button
            className="border border-gray-300 p-2 rounded cursor-pointer hover:bg-[#22252c]"
            onClick={() => setViewMore((prev) => prev + 16)}
          >
            View More
          </button>
        </div>
      )}
    </div>
  );
}
