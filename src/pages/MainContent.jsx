import { useContext, useEffect, useState } from "react";
import { BlogContext } from "../context/blogs/BlogContext";
import { Link, useParams } from "react-router-dom";
import { ThemeContext } from "../context/theme/ThemeContext";
import { ImSpinner8 } from "react-icons/im";

export default function MainContent() {
  const { savedBlog, activeCategory } = useContext(BlogContext);
  // const {state} = useContext(AuthContext)
  const { theme } = useContext(ThemeContext);
  const [visibleCount, setVisibleCount] = useState(8);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const isLight = theme === "light";

  const topBlog = savedBlog.filter(
    (blog) =>
      blog.isTopBlog &&
      (activeCategory == "All" || blog.category === activeCategory)
  );

  const visibleBlog = topBlog.slice(0, visibleCount);

useEffect(() => {
  if (visibleCount >= topBlog.length) {
    setHasMore(false);
    return;
  }

  setLoading(true);

  const timer = setTimeout(() => {
    setVisibleCount((prev) => prev + 8);
    setLoading(false);
  }, 2000);

  return () => clearTimeout(timer);
}, [visibleCount, topBlog.length]);



  return (
    <div className="py-10">
      <h1
        className={`text-2xl font-bold mb-6 ${
          isLight ? "text-white" : "text-black"
        }`}
      >
        Top Blogs
      </h1>

      <div className="flex flex-col gap-2">
        {visibleBlog.map((blog, id) => {
          const blogDate = blog.createdAt ? new Date(blog.createdAt) : null;
          return (
            <>
              <Link
                to={`/blog/${blog.id}`}
                key={blog.id}
                className={`p-2 hover:shadow-md transition ${
                  isLight ? "bg-[#15181e] text-white" : "bg-white text-black"
                }`}
              >
                <div className="flex justify-between gap-6">
                  <div className="flex-1">
                    <h2
                      className={`md:text-2xl text-[17px] font-bold mb-2 line-clamp-1 ${
                        isLight ? "text-white" : "text-gray-900 "
                      } `}
                    >
                      {blog.title}
                    </h2>

                    <p
                      className={`text-sm mb-4 line-clamp-2 ${
                        isLight ? "text-white" : "text-gray-900 "
                      }`}
                    >
                      {blog.description}
                    </p>

                    <div className="flex flex-wrap justify-between items-center text-xs text-gray-500">
                      <span
                        className={`text-white px-3 py-1 rounded-full ${
                          isLight ? " bg-gray-600" : "bg-[#375c59] "
                        }`}
                      >
                        {blog.category}
                      </span>
                      {blogDate && (
                        <span className="text-gray-400">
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
                    alt="blog"
                    className="w-24 h-24 object-cover"
                  />
                </div>
              </Link>
              <hr
                className={` ${isLight ? " text-gray-700" : "text-[#d4d4d4]"}`}
              />
            </>
          );
        })}
      </div>
      {loading && (
        <div className="w-full flex justify-center mt-7">
          <ImSpinner8 className="animate-spin text-2xl" />
        </div>
      )}
    </div>
  );
}
