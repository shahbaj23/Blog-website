import { useContext, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaLock } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { AuthContext } from "../context/auth/AuthContext";
import { ThemeContext } from "../context/theme/ThemeContext";
import { toast } from "react-toastify";

export default function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const emailRef = useRef(null);
  const {state, dispatch} = useContext(AuthContext)
  const {theme} = useContext(ThemeContext)
  const isLight = theme === "light"

  const navigate = useNavigate();

  useEffect(() => {
    emailRef.current.focus();
  }, []);

  useEffect(() => {
  if (state.error) {
    toast.error(state.error);
  }

  if (state.user) {
    toast.success("Login Successfully")
    navigate("/");
  }
}, [state.error, state.user]);


  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({
      type: "Login",
      payload: {email, password}
    })
  };

  return (
    <div className={`flex items-center justify-center py-20 px-4 ${isLight ? "bg-[#15181e]" : "bg-gray-100"}`}>
      <div className={`w-full max-w-md p-6 rounded-xl shadow-lg ${isLight ? "bg-[#24272ed5]" : "bg-white"}`}>
        <h2 className={`text-2xl font-semibold text-center mb-6  ${isLight ? "text-white" : "text-gray-800"}`}>
          Sign in to your account
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4 px-2 py-2 flex justify-center items-center gap-2 bg-[#ebebeb] rounded-lg">
            <MdEmail className="text-[#375c59]" />
            <input
              ref={emailRef}
              type="email"
              placeholder="email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full  outline-none"
            />
          </div>
          <div className="mb-4 px-2 py-2 flex justify-center items-center gap-2 bg-[#ebebeb] rounded-lg">
            <FaLock className="text-[#375c59]" />
            <input
              type="password"
              placeholder="Password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full  outline-none"
            />
          </div>
          <div className="flex items-center justify-between mb-4 text-sm">
            <a href="#" className="text-teal-600 hover:underline">
              Forgot password?
            </a>
          </div>
          <button
            type="submit"
            className="w-full bg-teal-600 text-white py-2 cursor-pointer rounded-lg hover:bg-teal-700 transition"
          >
            Sign In
          </button>
        </form>
        <p className={`text-center text-sm text-gray-600 mt-4 ${isLight ? "text-white" : "text-gray-600"}`}>
          Don't have an account?
          <Link
            to={"/register"}
            className="text-teal-600 cursor-pointer ml-1 hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
