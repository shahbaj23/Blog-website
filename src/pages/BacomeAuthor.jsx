import { useContext } from "react";
import { AuthContext } from "../context/auth/AuthContext";
import { FaUserCircle } from "react-icons/fa";
import { ThemeContext } from "../context/theme/ThemeContext";

export default function BecomeAuthor() {
  const { state, dispatch } = useContext(AuthContext);
  const {theme} = useContext(ThemeContext)

  if (!state.user) return null;

  return (
    <div className={`flex items-start justify-center py-10 ${theme === "light" ? "bg-[#15181e]" : "bg-white"}`}>
      <div className={`min-h-[60vh] w-full max-w-md shadow-xl rounded-2xl p-6 ${theme === "light" ? "bg-[#22252ce3]" : "bg-white"}`}>

        <div className="flex flex-col items-center mb-6">
          <FaUserCircle className={`text-6xl mb-2 ${theme === "light" ? "text-white" : "text-gray-400 "}`} />
          <h2 className={`text-2xl font-bold ${theme === "light" ? "text-white" : "text-black "}`}>
            {state.user.username}
          </h2>

          <span
            className={`mt-1 px-3 py-1 rounded-full text-sm font-medium
            ${
              state.user.isAuthor
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {state.user.isAuthor ? "Author" : "User"}
          </span>
        </div>
        <div className={`space-y-3  ${theme === "light" ? "text-white" : "text-gray-700"}`}>
          <div className="flex justify-between">
            <span className="font-medium">Name</span>
            <span>{state.user.username}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Email</span>
            <span className="text-sm">{state.user.email}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Role</span>
            <span className={`font-semibold ${state.user.isAuthor ? "bg-[#375c59] p-1 text-white rounded" : ""} ${theme === "light" ? "text-white" : "text-black"}`}>
              {state.user.isAuthor ? "Author" : "User"}
            </span>
          </div>
        </div>

        {/* Action */}
        {!state.user.isAuthor && (
          <button
            onClick={() => dispatch({ type: "BECOME_AUTHOR" })}
            className="mt-6 w-full py-3 rounded-xl font-medium text-white
            bg-linear-to-r from-[#375c59] to-[#2e4e4b]
            hover:opacity-90 transition shadow-md"
          >
            Become an Author
          </button>
        )}

        {state.user.isAuthor && (
          <p className="mt-6 text-center text-green-600 font-medium">
            You are now an Author!
          </p>
        )}
      </div>
    </div>
  );
}
