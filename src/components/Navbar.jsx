import { useContext, useState } from "react";
import { FaBars } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";
import { IoMdAdd } from "react-icons/io";
import { CgDarkMode, CgProfile } from "react-icons/cg";
import { FaSearch } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import { MdLightMode } from "react-icons/md";
import { MdDarkMode } from "react-icons/md";
import { AuthContext } from "../context/auth/AuthContext";
import SearchBlog from "../pages/SearchBlog";
import { ThemeContext } from "../context/theme/ThemeContext";

const navbars = [
  { id: 1, name: "Home", to: "/" },
  { id: 2, name: "Blogs", to: "/blogs" },
  { id: 3, name: "Authors", to: "/authors" },
  { id: 4, name: "About", to: "/about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  // const [isActive, setIsActive] = useState("Home");
  const [searchBar, setSearchBar] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const { state, dispatch } = useContext(AuthContext);
  const { theme, toggle } = useContext(ThemeContext);

  const closeMenus = () => {
    setMenuOpen(false);
    setShowProfile(false);
    setSearchBar(false);
  };

  const showSearch = () => {
    setSearchBar(!searchBar);
  };

  return (
    <div
      className={`sticky top-0 z-50 text-white shadow-md transition-colors duration-300 ${
        theme === "light"
          ? "bg-[#0c0e13] border-b border-gray-500"
          : "bg-[#375c59] text-white"
      }`}
    >
      <div className="relative flex items-center justify-center py-4 px-5">
        {/* --------Mobile menu icon--------- */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-[20px]"
        >
          {menuOpen ? <RxCross2 /> : <FaBars />}
        </button>

        <Link
          to={"/"}
          className="md:ml-2 ml-2 text-[20px] md:text-2xl font-bold"
        >
          <span className="text-cyan-400 text-2xl">&lt;/&gt;</span>
          <span className="text-slate-100">dev</span>
          <span className="text-cyan-300">Blog</span>
        </Link>

        {menuOpen && (
          <div
            className={`md:hidden fixed top-19 left-0 w-full transform transition-transform duration-500 ease-in-out bg-[#f2f8f8] px-5 py-4 space-y-3 text-[#375c59] ${
              menuOpen ? "translate-y-0" : "-translate-y-full"
            }`}
          >
            {navbars.map((item) => (
              <NavLink
                key={item.id}
                to={item.to}
                onClick={closeMenus}
                className={({ isActive }) =>
                  `block py-3 text-xl font-medium border-b cursor-pointer border-gray-200 transition-all duration-200 hover:text-[#375c59] hover:pl-2 ${
                    isActive ? "bg-[#375c59] text-white pl-2" : ""
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        )}

        {/* ---------Desktop Menu-------- */}
        <div className="hidden md:flex gap-4 ml-6">
          {navbars.map((item) => (
            <NavLink
              key={item.id}
              to={item.to}
              // onClick={() => setIsActive(item.name)}
              onClick={closeMenus}
              className={({ isActive }) =>
                `px-2 py-1 rounded-md transition ${
                  isActive ? "bg-white text-[#375c59]" : "hover:text-gray-200"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Profile */}
        <div className="relative ml-auto flex items-center md:gap-6 gap-3">
          <button className="cursor-pointer" onClick={showSearch}>
            <FaSearch />
          </button>
          {searchBar && (
            <div className="fixed inset-0 z-50 flex items-start justify-center bg-[#0c0e13cc] pt-20">
              <SearchBlog closeSearch={() => setSearchBar(false)} />
            </div>
          )}

          {state.user?.isAuthor && (
            <Link
              to="/create"
              onClick={closeMenus}
              className={`flex items-center gap-1 md:px-1 px-2 md:py-1 py-2 md:rounded-md rounded-full font-medium  ${theme === "light" ? "text-white border border-[#83838396]" : "bg-white text-[#375c59] hover:bg-gray-100 transition"}`}
            >
              <IoMdAdd /> <p className="hidden md:block">Create</p>
            </Link>
          )}

          {state.user ? (
            <>
              <button onClick={() => setShowProfile(!showProfile)}>
                {state.user.avatar ? (
                  <img
                    className="w-[30px] h-[30px] rounded-full cursor-pointer"
                    src={state.user.avatar}
                    alt=""
                  />
                ) : (
                  <CgProfile className="text-3xl cursor-pointer" />
                )}
              </button>
              {showProfile && (
                <div className={`absolute right-[11px] top-[45px] mt-2 w-40 border border-gray-200 shadow-lg rounded-md z-50 ${theme === "light" ? "bg-[#15171d] text-white" : "bg-white [#0c0e13] text-gray-800"}`}>
                  <Link
                    to="/profile"
                    onClick={closeMenus}
                    className={`block px-4 py-2 ${theme === "light" ? "hover:bg-[#252629cb]" : "hover:bg-gray-100"}`}
                  >
                    Profile
                  </Link>

                  <Link
                    to={`/become-author/${state.user?.email}`}
                    onClick={closeMenus}
                    className={`block px-4 py-2 ${theme === "light" ? "hover:bg-[#252629cb]" : "hover:bg-gray-100"}`}
                  >
                    Became an Author
                  </Link>
                  <Link
                    to={`/yourBlog/${state.user?.email}`}
                    onClick={closeMenus}
                    className={`block px-4 py-2 ${theme === "light" ? "hover:bg-[#252629cb]" : "hover:bg-gray-100"}`}
                  >
                    Your Blog
                  </Link>
                  <button
                    onClick={() => {
                      dispatch({ type: "Logout" }), setShowProfile(false);
                    }}
                    className={`block w-full text-left px-4 py-2 cursor-pointer ${theme === "light" ? "hover:bg-[#252629cb]" : "hover:bg-gray-100"}`}
                  >
                    Logout
                  </button>
                </div>
              )}
            </>
          ) : (
            <Link
              to="/login"
              className="hover:text-gray-200 transition text-[22px] cursor-pointer"
            >
              Login
            </Link>
          )}
          <button onClick={toggle} className="cursor-pointer text-[21px] border border-[#83838396] p-1 rounded">
            {theme === "light" ? <MdDarkMode /> : <MdLightMode />}
          </button>
        </div>
      </div>
    </div>
  );
}
