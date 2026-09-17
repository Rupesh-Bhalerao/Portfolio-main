import React from 'react';
import profileImg from '../assets/images/about-photo.png';
import { MdEmail, MdPhone, MdLocationOn, MdSchool } from 'react-icons/md';
import { FaUser, FaBriefcase, FaGraduationCap } from 'react-icons/fa';
const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">

        {/* Section Title */}
        <div className="row">
          <div className="col-12 text-center mb-5">
            <h2>About Me</h2>
          </div>
        </div>

        {/* Image + Content */}
        <div className="row align-items-center">

          {/* Image Side */}
          <div className="col-md-4 text-center mb-4 mb-md-0">
            <img
              src={profileImg}
              alt="Rupesh"
              className="about-img"
            />
          </div>

          {/* Content Side */}
          <div className="col-md-8">
            <h3>Hi, I'm Rupesh</h3>
            <p>
              I'm a passionate Full Stack Developer who loves
              building modern and responsive web applications.
              I enjoy turning complex problems into simple,
              beautiful and intuitive solutions.
            </p>
            <ul className="about-info">
  <li><FaUser /> <span>Name :</span> Rupesh</li>
  <li><FaBriefcase /> <span>Role :</span> Full Stack Developer</li>
  <li>
    <MdEmail /> <span>Email :</span>
    <a href="mailto:rupeshbhalero606@gmail.com">
      rupeshbhalero606@gmail.com
    </a>
  </li>
  <li>
    <MdPhone /> <span>Mobile :</span>
    <a href="tel:+919689686457">+91 9689686457</a>
  </li>
  <li><MdLocationOn /> <span>Location :</span> Pune, Maharashtra</li>
  <li><FaGraduationCap /> <span>Degree :</span> B.Tech — Computer Science</li>
  <li><MdSchool /> <span>Diploma :</span> Diploma — Computer Science</li>
</ul>
            <a href="#contact" className="about-btn">Hire Me</a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;