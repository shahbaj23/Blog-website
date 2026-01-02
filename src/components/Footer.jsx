import React, { useContext } from "react";
import { ThemeContext } from "../context/theme/ThemeContext";

export default function Footer() {

  const {theme} = useContext(ThemeContext)

  return (
    <footer className={`text-gray-300 ${theme === 'light' ? "bg-[#0c0e13]" : "bg-[#1f2f2e]"}`}>
      <div className="w-[80%] mx-auto py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div>
          <h2 className="text-xl font-bold text-white mb-3">
            &lt;/&gt; dev<span className="text-teal-400">Blog</span>
          </h2>
          <p className="text-sm leading-6">
            A modern tech blog built with React & MERN stack.  
            Learn, build, and grow as a developer.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-teal-400 cursor-pointer">Home</li>
            <li className="hover:text-teal-400 cursor-pointer">Blogs</li>
            <li className="hover:text-teal-400 cursor-pointer">Categories</li>
            <li className="hover:text-teal-400 cursor-pointer">About</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Connect</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-teal-400 cursor-pointer">GitHub</li>
            <li className="hover:text-teal-400 cursor-pointer">LinkedIn</li>
            <li className="hover:text-teal-400 cursor-pointer">Twitter</li>
            <li className="hover:text-teal-400 cursor-pointer">
              Email: shahbaj@devblog.com
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 text-center py-4 text-xs">
        © {new Date().getFullYear()} devBlog. All rights reserved.
      </div>
    </footer>
  );
}
