import React, { useContext, useState } from "react";
import { BlogContext } from "../context/blogs/BlogContext";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { ThemeContext } from "../context/theme/ThemeContext";

export default function SearchBlog({ closeSearch }) {
  const { savedBlog } = useContext(BlogContext);
  const [query, setQuery] = useState("");
  const { theme } = useContext(ThemeContext);

  const filtersearchBlog =
    query === ""
      ? []
      : savedBlog.filter(
          (blog) =>
            blog.title.toLowerCase().includes(query.toLowerCase()) ||
            blog.description.toLowerCase().includes(query.toLowerCase())
        );

  return (
    <div
      className={`w-full max-w-[520px] mx-4 sm:mx-0 border border-[#777676] rounded-xl shadow-2xl px-6 py-3 ${
        theme === "light" ? "bg-[#15181e] text-white" : "bg-white text-black"
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Search</h2>
        <button
          onClick={closeSearch}
          className="text-gray-400 hover:text-white cursor-pointer text-xl"
        >
          ✕
        </button>
      </div>
      <div
        className={`flex items-center px-2 py-1 rounded ${
          theme === "light"
            ? "bg-[#1f2125] text-white"
            : "bg-[#e7e7e7] text-[#494949]"
        }`}
      >
        <button className="hover:text-black ">
          <FaSearch />
        </button>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="text"
          className="w-full pl-3 outline-none text-lg"
        />
      </div>

      {query.length < 2 && (
        <p className="text-center text-gray-400 text-sm mt-6">
          Type at least 2 characters to search
        </p>
      )}
      {query.length >= 2 && (
        <div className="max-h-[380px] overflow-y-auto mt-5">
          {filtersearchBlog.length > 0
            ? filtersearchBlog.map((blog) => (
                <Link
                  key={blog.id}
                  to={`/blog/${blog.id}`}
                  onClick={closeSearch}
                  className={`block px-4 py-3 mb-2 transition ${
                    theme === "light" ? "hover:bg-[#222]" : "hover:bg-gray-200"
                  }`}
                >
                  <p
                    className={`font-medium text-gray-900 line-clamp-1 ${
                      theme === "light" ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {blog.title}
                  </p>
                  <p className="text-sm text-gray-500 line-clamp-1">
                    {blog.description}
                  </p>
                </Link>
              ))
            : query && (
                <p className="text-center text-gray-400 py-6">
                  No results found
                </p>
              )}
        </div>
      )}
    </div>
  );
}
