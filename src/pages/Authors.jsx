import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { AuthContext } from "../context/auth/AuthContext";
import { BlogContext } from "../context/blogs/BlogContext";
import { ThemeContext } from "../context/theme/ThemeContext";
import avatar from "../assets/avatar.png";
import Signin from "./Signin";

export default function Authors() {
  const { state } = useContext(AuthContext);
  const { savedBlog } = useContext(BlogContext);
  const { theme } = useContext(ThemeContext);

  // const [showLogin, setShowLogin] = useState(false);

  const { users, user } = state;

  const authors = users.filter((u) => u.isAuthor);

  const postcount = (email) =>
    savedBlog.filter((blog) => blog.authorEmail === email).length;

  return (
    <div
      className={`px-5 md:px-20 py-6 ${
        theme === "light" ? "bg-[#15181e]" : "bg-white"
      }`}
    >
      <h1
        className={`pb-6 text-3xl font-bold ${
          theme === "light" ? "text-white" : "text-black"
        }`}
      >
        Authors
      </h1>

      {user ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {authors.map((author) => (
            <div
              key={author.email}
              className={`flex flex-col items-center rounded shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 ${
                theme === "light"
                  ? "bg-[#22252b] border border-[#8d8d8d]"
                  : "bg-[#fdfdfd]"
              }`}
            >
              <div className="w-full flex justify-center mt-5">
                <img
                  className="w-32 h-32 rounded-full border-4 border-[#375c59] object-cover"
                  src={author.avatar || avatar}
                  alt={author.username}
                />
              </div>

              <div className="flex flex-col items-center px-5 py-4 text-center">
                <h3
                  className={`text-xl font-bold ${
                    theme === "light" ? "text-white" : "text-gray-800"
                  }`}
                >
                  {author.username}
                </h3>

                <p className="text-green-600 font-semibold mt-1">
                  Posts: {postcount(author.email)}
                </p>

                <Link
                  to={`/author/${author.email}`}
                  className={`mt-2 px-5 py-2 rounded-full font-medium transition-colors duration-300 ${
                    theme === "light"
                      ? "bg-[#d4d4d4] hover:bg-[#7c8181] text-black"
                      : "bg-[#375c59] hover:bg-[#2c4a47] text-white"
                  }`}
                >
                  View Posts
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-[70vh] text-center">
          <h2
            className={`text-4xl font-extrabold mb-4 ${
              theme === "light" ? "text-white" : "text-gray-800"
            }`}
          >
            Please login to view authors
          </h2>

          <p className="text-gray-500 mb-6 max-w-md">
            You need to be logged in to see author profiles and their blogs.
          </p>

          {/* <button
            className="mb-4 flex items-center gap-2  rounded-lg px-6 py-3 bg-green-600 text-white font-semibold  hover:bg-green-700 transition-colors duration-300"
            onClick={() => setShowLogin(true)}
          >
          Login Now
          </button>

          {showLogin && (
            <div className="fixed inset-0 z-50 flex items-start justify-center bg-[#0c0e13cc]">
              <Signin closeSearch={() => setShowLogin(false)} />
            </div>
          )} */}

          <Link
            to="/login"
            className="px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors duration-300"
          >
            Login Now
          </Link>
        </div>
      )}
    </div>
  );
}
