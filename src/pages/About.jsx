import React, { useContext } from "react";
import { ThemeContext } from "../context/theme/ThemeContext";

export default function About() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen py-10 px-4 lg:px-20 transition-colors duration-300
        ${
          theme === "light"
            ? "bg-[#0f1217] text-gray-200"
            : "bg-gray-50 text-gray-800"
        }`}
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h1 className="text-3xl lg:text-4xl font-bold mb-6">
          About Us
        </h1>

        {/* Intro */}
        <p className="text-base lg:text-lg mb-6 leading-relaxed">
          Welcome to <span className="font-semibold text-blue-500">&lt;/&gt;devBlog</span>,  
          a place where ideas, knowledge, and creativity come together.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Who We Are</h2>
          <p className="leading-relaxed text-sm lg:text-base">
             <span className="font-bold text-[18px]">&lt;/&gt;devBlog</span> is a modern blogging platform created for curious minds
            who love learning and exploring new ideas. We focus on delivering
            valuable, easy-to-understand, and practical content for readers of
            all levels.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">What We Write About</h2>
          <ul className="list-disc pl-6 space-y-2 text-sm lg:text-base">
            <li>Technology & Programming</li>
            <li>Web Development (JavaScript, React, MERN Stack)</li>
            <li>Tutorials & Step-by-Step Guides</li>
            <li>Tips, Tricks & Best Practices</li>
            <li>Career & Learning Resources</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Our Mission</h2>
          <p className="leading-relaxed text-sm lg:text-base">
            Our mission is to make learning simple, accessible, and practical.
            We believe that quality content can empower people, build skills,
            and open new opportunities.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Why Choose Us?</h2>
          <ul className="list-disc pl-6 space-y-2 text-sm lg:text-base">
            <li>Easy-to-read and beginner-friendly content</li>
            <li>Regularly updated blogs</li>
            <li>Clean and modern user interface</li>
            <li>Content written by passionate learners & developers</li>
          </ul>
        </section>

        <section className="mt-10">
          <p className="text-sm lg:text-base leading-relaxed">
            Thank you for being part of <span className="font-semibold text-blue-500">&lt;/&gt;devBlog</span>.
            We’re excited to grow, learn, and build knowledge together.
          </p>

        </section>
      </div>
    </div>
  );
}
