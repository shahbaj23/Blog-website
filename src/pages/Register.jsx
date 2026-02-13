import { useContext, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaLock } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { AuthContext } from "../context/auth/AuthContext";
import { toast } from "react-toastify";
import { ThemeContext } from "../context/theme/ThemeContext";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const nameRef = useRef(null);
  const { state, dispatch } = useContext(AuthContext);
  const navigate = useNavigate();
  const {theme} = useContext(ThemeContext)

  const isLight = theme === "light"

  useEffect(() => {
    nameRef.current.focus();
  }, []);

  useEffect(() => {
    if (state.error) {
      toast.error(state.error);
    }

    if (state.success) {
      toast.success("Register successful!")
      navigate("/login");
    }
  }, [state.error, state.success]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({
      type: "Register",
      payload: { username, email, password, confirmPassword },
    });
  };

  return (
    <div className={`h-screen flex items-center justify-center px-4 ${isLight ? "bg-[#15181e]" : "bg-gray-100"}`}>
      <div className={`w-full max-w-md p-6 rounded-xl shadow-lg ${isLight ? "bg-[#24272ed5]" : "bg-white"}`}>
        <h2 className={`text-2xl font-semibold text-center mb-6 text-gray-800 ${isLight ? "text-white" : "text-gray-800"}`}>
          Sign Up to your account
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4 px-2 py-2 flex justify-center items-center gap-2 bg-[#ebebeb] rounded-lg">
            <FaUser className="text-[#375c59]" />
            <input
              ref={nameRef}
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full  outline-none"
            />
          </div>
          <div className="mb-4 px-2 py-2 flex justify-center items-center gap-2 bg-[#ebebeb] rounded-lg">
            <MdEmail className="text-[#375c59]" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full  outline-none"
            />
          </div>
          <div className="mb-4 px-2 py-2 flex justify-center items-center gap-2 bg-[#ebebeb] rounded-lg">
            <FaLock className="text-[#375c59]" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full  outline-none"
            />
          </div>
          <div className="mb-4 px-2 py-2 flex justify-center items-center gap-2 bg-[#ebebeb] rounded-lg">
            <FaLock className="text-[#375c59]" />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-teal-600 text-white cursor-pointer py-2 rounded-lg hover:bg-teal-700 transition"
          >
            Sign Up
          </button>
        </form>
        <p className={`text-center text-sm text-gray-600 mt-4 ${isLight ? "text-white" : "text-gray-600"}`}>
          Don't have an account?
          <Link
            to={"/login"}
            className="text-teal-600 cursor-pointer ml-1 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
