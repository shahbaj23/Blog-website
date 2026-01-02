import React, { useContext } from "react";
import MainContent from "../pages/MainContent";
import Sidebar from "../pages/Sidebar";
import Exclusive from "../pages/Exclusive";
import FeaturesBlog from "../pages/FeaturesBlog";
import { ThemeContext } from "../context/theme/ThemeContext";
import Recent from "../pages/Recent";

export default function Home() {

  const {theme} = useContext(ThemeContext)

  return (
    <div className={`${theme === "light" ? 'bg-[#15181e] text-white': 'bg-white text-black'}`}>
      <Sidebar />
      <div className="mx-6 md:mx-20">
        <Recent />
        <FeaturesBlog />
        <MainContent />
      </div>
    </div>
  );
}
