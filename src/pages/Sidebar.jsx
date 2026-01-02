import { useContext, useState } from "react";
import { FaChevronRight } from "react-icons/fa";
import { BlogContext } from "../context/blogs/BlogContext";
import { ThemeContext } from "../context/theme/ThemeContext";

export default function Sidebar() {
  const { activeCategory, setActiveCategory } = useContext(BlogContext);
  const { theme } = useContext(ThemeContext);

  const categories = [
    "All",
    "Tech",
    "React",
    "JavaScript",
    "MERN Stack",
    "Node.js",
    "Frontend",
    "Backend",
    "Interview Prep",
  ];

  console.log(activeCategory);

  return (
    <>
      {/* <div className="hidden md:block p-3 bg-white border rounded-xl shadow-sm">
        <h2 className="text-lg font-semibold mb-2">Categories</h2>
        
        <div className="">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(category)}
              className={`cursor-pointer text-sm mx-2 my-1 border px-2 py-1 ${
                activeCategory === category
                  ? "bg-[#698a88] text-white"
                  : "bg-[#375c59] text-white hover:bg-[#3d5f5c]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div> */}

      <div
        className={`w-full flex items-center px-10 mx-auto py-3 shadow-white mb-4 ${
          theme === "light" ? "bg-[#15181e] text-white" : "bg-white"
        } `}
      >
        <h2 className="text-[21px] font-semibold  pr-2">Filter: </h2>

        <div className="flex overflow-scroll hide-scrollbar">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(category)}
              className={`text-sm mx-1 px-3 py-1 border cursor-pointer rounded-full whitespace-nowrap transition
              ${
                activeCategory === category
                  ? "bg-[#698a88] text-white"
                  : theme === "light"
                  ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                  : "bg-[#375c59] text-white hover:bg-[#3d5f5c]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        {/* <FaChevronRight className="text-[#535353] text-3xl font-bold ml-2" /> */}
      </div>
    </>
  );
}
