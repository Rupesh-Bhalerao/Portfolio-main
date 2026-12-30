import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter } from 'react-icons/fa';
import { MdEmail, MdPhone,MdLocationOn,} from 'react-icons/md';
import { FaWhatsapp } from 'react-icons/fa';
const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container">

        <div className="row">

          {/* Left — Brand */}
          <div className="col-md-4 mb-4 mb-md-0">
            <h4 className="footer-brand">
              <span>R</span>upesh
            </h4>
            <p className="footer-desc">
              A passionate Full Stack Developer building
              modern and responsive web applications.
            </p>
            {/* Social Icons */}
            <div className="footer-socials">
              <a href="https://github.com/rupesh-bhalerao" target="_blank" rel="noreferrer"><FaGithub /></a>
              <a href="https://www.linkedin.com/in/rupesh-bhalerao" target="_blank" rel="noreferrer"><FaLinkedin /></a>
              <a href="https://www.instagram.com/_rupeshh_01/" target="_blank" rel="noreferrer"><FaInstagram /></a>
              <a href="https://twitter.com/ravindra_gaikwad" target="_blank" rel="noreferrer"><FaTwitter /></a>
            </div>
          </div>

          {/* Middle — Quick Links */}
          <div className="col-md-4 mb-4 mb-md-0">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              {/* <li><a href="#contact">Contact</a></li> */}
            </ul>
          </div>

          {/* Right — Contact Info */}
          <div className="col-md-4 mb-4 mb-md-0">
            <h5 className="footer-heading">Contact</h5>
            <ul className="footer-contact">
              <li>
                <MdEmail />
                <a href="rupeshbhalerao606@gmail.com">
                  rupeshbhalerao606@gmail.com
                </a>
              </li>
              <li>
                <MdPhone />
                <a href="tel:+919689686457">+91 9689686457</a>
              </li>
              <li>  
                <MdLocationOn />
                <span>Pune, Maharashtra</span>
              </li>
               <li>
                                                  <FaWhatsapp />
                                                  <a href="https://wa.me/919689686457" target="_blank" rel="noopener noreferrer">
                                                      Chat on WhatsApp
                                                  </a>
                                              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Rupesh. All Rights Reserved.
          </p>
          <p>
            Designed & Developed by <span>Rupesh</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;