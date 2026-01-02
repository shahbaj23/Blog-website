import { useContext, useEffect, useRef, useState } from "react";
import { BlogContext } from "../context/blogs/BlogContext";
import { AuthContext } from "../context/auth/AuthContext";
import { useNavigate, useParams } from "react-router-dom";
import { ThemeContext } from "../context/theme/ThemeContext";

export default function CreateBlog() {
  const [preview, setPreview] = useState(null);
  const { blogData, savedBlog, updateBlog, addBlog, editBlog } =
    useContext(BlogContext);
  const fileRef = useRef(null);

  const { state } = useContext(AuthContext);
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const {theme} = useContext(ThemeContext)
  const isLight = theme === "light"

  useEffect(() => {
    if (isEdit) {
      const blogEdit = savedBlog.find((b) => b.id == id);
      if (blogEdit) {
        Object.keys(blogEdit).forEach((key) => updateBlog(key, blogEdit[key]));
        setPreview(blogEdit.image);
      }
    }
  }, []);

  useEffect(() => {
    if (state.user?.username) {
      updateBlog("author", state.user.username);
    }
  }, [state.user]);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      updateBlog("image", reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    let blogId;
    if (isEdit) {
      editBlog(Number(id), blogData);
      blogId = id
    } else {
      blogId = addBlog();
    }
    setPreview(null);
    fileRef.current.value = "";
    navigate(`/yourBlog/${blogId}`);
  };

  return (
    <div className={`flex justify-center flex-col items-center py-4 ${isLight ? "bg-[#15181e] text-white" : "bg-white text-black"}`}>
      <h1 className="text-3xl my-6 font-bold">{isEdit ? "Update Blog" : " Create Blog"}</h1>
      <div className={`mx-auto md:w-[70%] w-[90%] min-h-screen shadow-lg rounded-lg p-6 max-w-2xl  ${isLight ? "bg-[#474747] text-white" : "bg-white text-black"}`}>
        <label className="block cursor-pointer mb-6">
          <div className={`w-full h-[220px] border-2 border-dashed rounded-lg flex items-center justify-center overflow-hidden ${isLight ? "border-white": ""}`}>
            {preview ? (
              <img src={preview} className="w-full h-full object-cover" />
            ) : (
              <span className={`${isLight ? "text-white" : "text-gray-500"}`}>Click to upload cover image</span>
            )}
          </div>
          <input
            type="file"
            ref={fileRef}
            className="hidden"
            onChange={handleImage}
          />
        </label>

        <label className="text-sm font-medium">Title</label>
        <input
          type="text"
          value={blogData.title}
          onChange={(e) => updateBlog("title", e.target.value)}
          className="w-full border-b outline-none text-xl mb-4"
          placeholder="Enter blog title"
        />

        <div className="grid md:grid-cols-2 grid-cols-1 gap-4 mb-4">
          <div className="flex flex-col">
            <label className="text-[18px] font-medium">Author</label>
            <input
              type="text"
              value={blogData.author || ""}
              readOnly
              className="border border-[#375c59] outline-[#375c59] p-2 rounded"
              placeholder="Author name"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-[18px] font-medium">Category</label>
            <select
              value={blogData.category}
              onChange={(e) => updateBlog("category", e.target.value)}
              className={`border p-2 rounded ${isLight ? "bg-[#474747]" : "bg-white"}`}
            >
              <option>All</option>
              <option>Tech</option>
              <option>React</option>
              <option>JavaScript</option>
              <option>MERN Stack</option>
              <option>Backend</option>
              <option>Node.js</option>
              <option>Frontend</option>
            </select>
          </div>
        </div>
        <div className="mb-4">
          <label className="flex items-center text-[19px] gap-2">
            <input
              checked={blogData.isFeatured}
              onChange={(e) => updateBlog("isFeatured", e.target.checked)}
              type="checkbox"
            />
            Featured Blog
          </label>
          <label className="flex items-center text-[19px] gap-2">
            <input
              checked={blogData.isTopBlog}
              onChange={(e) => updateBlog("isTopBlog", e.target.checked)}
              type="checkbox"
            />
            Top Blog
          </label>
        </div>

        <label className="text-sm font-medium">Description</label>
        <textarea
          value={blogData.description}
          onChange={(e) => updateBlog("description", e.target.value)}
          className="w-full border outline-[#375c59] rounded p-2 min-h-[120px]"
          placeholder="Write your blog content..."
        />
        <button
          onClick={handleSubmit}
          className="mt-6 bg-black text-white px-6 py-2 rounded cursor-pointer hover:bg-gray-800"
        >
          {isEdit ? "Update Blog" : "Publish Blog"}
        </button>
      </div>
    </div>
  );
}
