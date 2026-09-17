import React from 'react';
import heroBg from '../assets/videos/hero-bg.mp4';
import resumePdf from '../assets/pdf/Rupesh_Bhalerao.pdf';

const Hero = () => {
  return (
    <section id="home" className="hero-section">

      {/* Video Background */}
      <video
        className="hero-video"
        src={heroBg}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark Overlay */}
      <div className="hero-overlay"></div>

      {/* Content */}
      <div className="hero-content container">
        <h1>Hi, I'm Rupesh</h1>
        <p>I'm a Full Stack Developer</p>
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">View Projects</a>
        <a 
  href={resumePdf} 
  download="Rupesh_Bhalerao.pdf"
  className="btn btn-outline"
  target="_blank" 
  rel="noopener noreferrer"
>
  Download CV
</a>
        </div>
      </div>

    </section>
  );
};

export default Hero;