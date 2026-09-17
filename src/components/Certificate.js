import React, { useState } from 'react';
import { FaCertificate, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';

import frontendCert from '../assets/certificates/frontend-cert.jpeg';
import backendCert from '../assets/certificates/backend-cert.png';
import internshipCert from '../assets/certificates/internship-cert.jpeg';

const certificates = [
  {
    id: 1,
    title: "Frontend Development",
    institute: "Coding Seekho",
    year: "2024",
    category: "Frontend",
    image: frontendCert,
  },
  {
    id: 2,
    title: "Backend Development",
    institute: "Coding Seekho",
    year: "2024",
    category: "Backend",
    image: backendCert,
  },
  {
    id: 3,
    title: "Internship Certificate",
    institute: "Hummingbyte technologies pvt ltd",
    year: "2024",
    category: "Internship",
    image: internshipCert,
  },
];

const Certificates = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section id="certificates" className="certificates-section">
      <div className="container">

        {/* Title */}
        <div className="row">
          <div className="col-12 text-center mb-5">
            <h2 className="section-title">Certificates</h2>
            <p className="section-subtitle">My achievements and certifications</p>
          </div>
        </div>

        {/* Cards */}
        <div className="row justify-content-center">
          {certificates.map((cert) => (
            <div className="col-md-4 mb-4" key={cert.id}>
              <div className="cert-card">

                {/* Image */}
                <div className="cert-img-wrapper">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="cert-img"
                  />
                  {/* Overlay */}
                  <div className="cert-overlay">
                    <button
                      className="cert-view-btn"
                      onClick={() => setSelected(cert)}
                    >
                      <FaExternalLinkAlt /> View Certificate
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="cert-content">
                  <span className="cert-category">{cert.category}</span>
                  <h5 className="cert-title">{cert.title}</h5>
                  <p className="cert-institute">
                    <FaCertificate /> {cert.institute}
                  </p>
                  <p className="cert-year">{cert.year}</p>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Modal — Full View */}
      {selected && (
        <div className="cert-modal" onClick={() => setSelected(null)}>
          <div className="cert-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              className="cert-modal-close"
              onClick={() => setSelected(null)}
            >
              <FaTimes />
            </button>
            <img
              src={selected.image}
              alt={selected.title}
              className="cert-modal-img"
            />
            <div className="cert-modal-info">
              <h5>{selected.title}</h5>
              <p>{selected.institute} — {selected.year}</p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default Certificates;