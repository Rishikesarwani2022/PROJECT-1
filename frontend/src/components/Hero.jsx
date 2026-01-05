import React from "react";

const Hero = () => {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero">
      <div className="content">
        <div className="title">
          <h1>LET'S</h1>
          <h1>GET</h1>
          <h1>STARTED</h1>
        </div>
        <div className="sub-title">
          <p>Your journey to fitness Starts Here</p>
          <p>Unleash Your Potential</p>
        </div>
        <div className="buttons">
          <button onClick={() => scrollToSection("contacts")}>
            Start Your Journey
          </button>
          <button onClick={() => scrollToSection("pricing")}>
            Discover Your Plan
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

