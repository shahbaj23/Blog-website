import { useEffect, useState } from "react";
import { BlogContext } from "./BlogContext";

const BlogProvider = ({ children }) => {
  const [savedBlog, setSavedBlog] = useState(() => {
    const savePost = localStorage.getItem("Blog-data");
    return savePost ? JSON.parse(savePost) : [];
  });
  const [activeCategory, setActiveCategory] = useState("All");

  const [blogData, setBlogData] = useState({
    title: "",
    description: "",
    author: "",
    category: "",
    image: null,
    isFeatured: false,
    isTopBlog: false,
  });

  useEffect(() => {
    localStorage.setItem("Blog-data", JSON.stringify(savedBlog));
  }, [savedBlog]);

  const updateBlog = (name, value) => {
    setBlogData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addBlog = () => {
    const authUser = JSON.parse(localStorage.getItem("authUser"));

    const newBlog = {
      id: Date.now(),
      ...blogData,
      author: authUser.username,
      authorEmail: authUser.email,
      createdAt: new Date().toISOString()
    };

    setSavedBlog((prev) => [newBlog, ...prev]);
    resetBlog();

    return newBlog.id
  };

  const resetBlog = () => {
    setBlogData({
      title: "",
      description: "",
      author: "",
      category: "",
      image: null,
      isFeatured: false,
      isTopBlog: false,
    });
  };

  const deleteBlog = (id)=>{
    if(!window.confirm("Are you sure you want to delete this blog?")) return;

    const updateBlog = savedBlog.filter((blog)=> blog.id !== id)
    setSavedBlog(updateBlog)
  }

  const editBlog = (id, updateData) =>{
    const updatedBlogs = savedBlog.map((blog)=>
      blog.id === id ? {...blog, ...updateData} : blog
    )

    setSavedBlog(updatedBlogs)
  }

  return (
    <BlogContext.Provider
      value={{
        blogData,
        savedBlog,
        updateBlog,
        addBlog,
        activeCategory,
        setActiveCategory,
        resetBlog,
        deleteBlog,
        editBlog
      }}
    >
      {children}
    </BlogContext.Provider>
  );
};

export default BlogProvider;
