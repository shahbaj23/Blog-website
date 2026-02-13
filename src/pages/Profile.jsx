import React, { useContext, useState } from "react";
import { FaCamera } from "react-icons/fa";
import { AuthContext } from "../context/auth/AuthContext";
import { ThemeContext } from "../context/theme/ThemeContext";
import { BlogContext } from "../context/blogs/BlogContext";
import { toast } from "react-toastify";

const tabs = ["Blogs", "Activity", "Setting"];

export default function Profile() {
  const [activeTab, setActiveTab] = useState("Blogs");
  const { state, dispatch } = useContext(AuthContext);
  const { savedBlog } = useContext(BlogContext);
  const { theme } = useContext(ThemeContext);

  const user = state.user;

  const isLight = theme === "light";
  const [bio, setBio] = useState(state.user?.bio || "");

  const handleUpdateImage = (e) => {
    const file = e.target.files[0];
    if (!file || file.size > 200 * 1024) {
    toast.error("Image must be under 200KB");
    return;
  }

    const reader = new FileReader();
    reader.onloadend = () => {
      dispatch({ type: "AVATAR", payload: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleSaveBio = () => {
    dispatch({ type: "UPDATE_BIO", payload: bio });
  };

  const userBlogs = savedBlog.filter(
    (blog) => blog.authorEmail === user.email
  );


  return (
    <div className={`min-h-screen w-full ${isLight ? "bg-[#15181e]" : "bg-gray-100"}`}>
      <div className="w-full max-w-4xl mx-auto px-3 sm:px-6 py-6">

        {/* ---------- PROFILE HEADER ---------- */}
        <div className="flex flex-col items-center text-center">
          <div className="relative">
            <div
              className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4
                ${isLight ? "border-white" : "border-[#375c59]"}`}
            >
              <img
                src={state.user?.avatar || "https://via.placeholder.com/150"}
                alt="profile"
                className="w-full h-full object-cover"
              />
            </div>

            <label className="absolute bottom-1 right-1 bg-[#375c59] p-2 rounded-full cursor-pointer">
              <FaCamera className="text-white text-sm" />
              <input type="file" hidden onChange={handleUpdateImage} />
            </label>
          </div>

          <h2 className={`mt-4 text-lg sm:text-xl font-semibold ${isLight ? "text-white" : "text-black"}`}>
            {state.user?.username}
          </h2>

          <p className={`text-xs sm:text-sm ${isLight ? "text-gray-200" : "text-gray-700"}`}>
            {state.user?.email}
          </p>

          <p className={`mt-3 max-w-lg text-sm sm:text-base ${isLight ? "text-gray-200" : "text-gray-700"}`}>
            {state.user?.bio || "Add your bio"}
          </p>
        </div>
        <div className={`mt-8 border-b overflow-x-auto no-scrollbar ${isLight? "border-white" : ""}`}>
          <div className="flex gap-4 sm:gap-6">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 whitespace-nowrap text-sm sm:text-base cursor-pointer
                  ${
                    activeTab === tab
                      ? "border-b-2  text-[#b3b3b3] font-bold"
                      : isLight
                      ? "text-white border-white"
                      : "text-gray-500 border-[#375c59]"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="py-6">
          {activeTab === "Blogs" && (
            <div className="flex flex-col gap-3">
              {userBlogs.length === 0 ? (
                <p className="text-center text-gray-400 text-sm">
                  No blogs published yet
                </p>
              ) : (
                userBlogs.map((blog) => (
                  <div
                    key={blog.id}
                    className={`p-3 sm:p-4 border rounded-lg
                      hover:shadow-md transition
                      ${isLight ? "bg-[#24272c] text-white" : "bg-white"}`}
                  >
                    <p className="font-medium text-sm sm:text-base line-clamp-1 wrap-break-words">
                      {blog.title}
                    </p>

                    <p className="mt-1 text-xs sm:text-sm text-gray-400 wrap-break-words line-clamp-2">
                      {blog.description}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === "Activity" && (
            <ul className="text-sm sm:text-base text-gray-500 space-y-2">
              <li>• Published a new blog</li>
              <li>• Updated profile</li>
              <li>• Joined in 2024</li>
            </ul>
          )}

          {activeTab === "Setting" && (
            <div className="w-full max-w-md">
              <label className={`block text-[20px] font-bold mb-1 ${isLight ? "text-white" : "text-black"}`}>Bio</label>
              <textarea
                className={`w-full p-2 border rounded text-sm sm:text-base ${isLight ? "border-gray-200 text-white": "text-black"}`}
                rows="3"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />

              <button
                onClick={handleSaveBio}
                className="mt-3 bg-[#375c59] text-white px-4 py-2 rounded
                           hover:bg-[#2c4b48]"
              >
                Save Changes
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
