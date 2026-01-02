import React, { useContext } from "react";
import Exclusive from "./Exclusive";
import MainContent from "./MainContent";
import FeaturesBlog from "./FeaturesBlog";
import { ThemeContext } from "../context/theme/ThemeContext";

export default function Blogs() {

  const {theme} = useContext(ThemeContext)

  return (
    <div className={`${theme === 'light' ? "bg-[#15181e]" : "bg-white"}`}>
      <div className="md:mx-30 mx-10">
        <FeaturesBlog />
        <MainContent />
      </div>
    </div>
  );
}
