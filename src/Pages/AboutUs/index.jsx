import React from "react";
import abouttext from "../../Assests/images/about1.png";
import "./style.css";
import "./About.css";
import aboutimg1 from "../../Assests/images/about2.png";
import aboutimg2 from "../../Assests/images/about3.png";
import aboutimg3 from "../../Assests/images/about4.png";

const AboutUs = () => {
  return (
    <div className="about-container">
      {/* --- TOP SECTION --- */}
      <section className="about-top">
        <div className="about-top-inner">
          {/* Left animation image */}
          <div className="about-animation">
            <img src={abouttext} alt="about animation" />
          </div>

          {/* Text content */}
          <div className="about-text">
            <div className="about-line">
              <span className="about2">WE are a bunch of</span>
            </div>
            <div className="about-line">
              <span className="about3">Travelers</span>
              <span className="about7"> that joined</span>
            </div>
            <div className="about-line">
              <span className="about4">together to share</span>
            </div>
            <div className="about-line">
              <span className="about5">our</span>
              <span className="about6"> visions.</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- BOTTOM SECTION --- */}
      <section className="about-bottom">
        <div className="about-img about-img-left">
          <img src={aboutimg1} alt="about visual 1" />
        </div>
        <div className="about-img about-img-center">
          <img src={aboutimg2} alt="about visual 2" />
        </div>
        <div className="about-img about-img-right">
          <img src={aboutimg3} alt="about visual 3" />
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
