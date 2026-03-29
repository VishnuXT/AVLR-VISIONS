import React from "react";
import "./style.css";
import homepage from "../../Assests/images/homepage-roboat.png";
import text1 from "../../Assests/images/Group 1.png";

const Home = () => {
  return (
    <div className="gradientdivision">
      {/* Left Image (Animated) */}
      <div className="himg">
        <img
          src={homepage}
          alt="AVR Home"
          className="homeimage"
        />
      </div>

      {/* Right Text Image (Animated) */}
      <div className="text">
        <img
          src={text1}
          alt="AVR Text"
          className="textimage"
        />
      </div>
    </div>
  );
};

export default Home;
