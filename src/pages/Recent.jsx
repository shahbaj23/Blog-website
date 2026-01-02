import React, { useContext } from "react";
import Exclusive from "./Exclusive";
import RecentBlogs from "./RecentBlogs";
import { BlogContext } from "../context/blogs/BlogContext";

export default function Recent() {
  const { savedBlog } = useContext(BlogContext);

  const sortedBlogs = [...savedBlog].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const exclusiveBlog = sortedBlogs[0];
  const recentBlogs = sortedBlogs.slice(1, 4);

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Recent Blogs</h1>
      <div className="flex flex-col lg:flex-row gap-6">
        {exclusiveBlog && (
          <div className="w-full lg:w-1/2">
            <Exclusive blog={exclusiveBlog} />
          </div>
        )}

        {recentBlogs.length > 0 && (
          <div className="w-full lg:w-1/2 flex flex-col gap-3">
            <RecentBlogs blogs={recentBlogs} />
          </div>
        )}
      </div>
    </>
  );
}
