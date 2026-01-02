import React, { useContext } from 'react'
import { ThemeContext } from '../context/theme/ThemeContext'

export default function Comments() {

    const {theme} = useContext(ThemeContext)

    const isLight = theme === "light"

  return (
<div className="mt-12">
  <h2
    className={`text-2xl font-semibold mb-6 ${
      isLight ? "text-white" : "text-gray-800"
    }`}
  >
    Comments
  </h2>

  <div
    className={`rounded-xl p-4 mb-8 ${
      isLight ? "bg-[#1f232b]" : "bg-gray-100"
    }`}
  >
    <textarea
      placeholder="Write your comment..."
      rows="3"
      className={`w-full resize-none p-3 rounded-lg outline-none border text-sm ${
        isLight
          ? "bg-[#15181e] text-white border-gray-700"
          : "bg-white text-black border-gray-300"
      }`}
    />

    <div className="flex justify-end mt-3">
      <button className="px-5 py-2 text-sm rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white transition">
        Post Comment
      </button>
    </div>
  </div>

  <div className="space-y-5">
    {[1, 2, 3].map((item) => (
      <div
        key={item}
        className={`p-4 rounded-xl ${
          isLight ? "bg-[#1f232b]" : "bg-gray-100"
        }`}
      >
        <div className="flex items-center gap-3 mb-2">
          <img
            src="https://i.pravatar.cc/40"
            alt="user"
            className="w-9 h-9 rounded-full border"
          />

          <div>
            <p
              className={`text-sm font-medium ${
                isLight ? "text-white" : "text-gray-800"
              }`}
            >
              User Name
            </p>
            <span className="text-xs text-gray-400">
              1 January 2026
            </span>
          </div>
        </div>

        <p
          className={`text-sm leading-relaxed ${
            isLight ? "text-gray-300" : "text-gray-700"
          }`}
        >
          This is a sample comment design. Later this will be dynamic
          and fetched from the database.
        </p>
      </div>
    ))}
  </div>
</div>

  )
}
