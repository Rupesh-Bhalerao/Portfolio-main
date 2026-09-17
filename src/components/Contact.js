import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
    const form = useRef();
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();
        setLoading(true);

        emailjs.sendForm(
            'YOUR_SERVICE_ID',     // ← EmailJS Service ID
            'YOUR_TEMPLATE_ID',    // ← EmailJS Template ID
            form.current,
            'YOUR_PUBLIC_KEY'      // ← EmailJS Public Key
        )
            .then(() => {
                setStatus('success');
                setLoading(false);
                form.current.reset();
            })
            .catch(() => {
                setStatus('error');
                setLoading(false);
            });
    };

    return (
        <section id="contact" className="contact-section">
            <div className="container">

                {/* Title */}
                <div className="row">
                    <div className="col-12 text-center mb-5">
                        <h2 className="section-title">Contact Me</h2>
                        <p className="section-subtitle">Feel free to reach out anytime!</p>
                    </div>
                </div>

                <div className="row">

                    {/* Left Side — Info */}
                    <div className="col-md-5 mb-5 mb-md-0">
                        <div className="contact-info">

                            <h4 className="contact-info-title">Get In Touch</h4>
                            <p className="contact-info-text">
                                I'm currently open to new opportunities.
                                Whether you have a question or just want to say hi,
                                my inbox is always open!
                            </p>

                            <ul className="contact-list">
                                <li>
                                    <MdEmail />
                                    <a href="mailto:rupeshbhalerao606@gmail.com">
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

                            {/* Social Links */}
                            <div className="contact-socials">
                                <a href="https://github.com/rupesh-bhalerao" target="_blank" rel="noreferrer">
                                    <FaGithub />
                                </a>
                                <a href="https://www.linkedin.com/in/rupesh-bhalerao" target="_blank" rel="noreferrer">
                                    <FaLinkedin />
                                </a>
                            </div>

                        </div>
                    </div>

                    {/* Right Side — Form */}
                    <div className="col-md-7">
                        <form ref={form} onSubmit={sendEmail} className="contact-form">

                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <input
                                        type="text"
                                        name="user_name"
                                        placeholder="Your Name"
                                        className="contact-input"
                                        required
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <input
                                        type="email"
                                        name="user_email"
                                        placeholder="Your Email"
                                        className="contact-input"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="mb-3">
                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="Subject"
                                    className="contact-input"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <textarea
                                    name="message"
                                    placeholder="Your Message"
                                    rows="5"
                                    className="contact-input contact-textarea"
                                    required
                                />
                            </div>

                            {/* Success / Error Message */}
                            {status === 'success' && (
                                <p className="status-msg success">
                                    ✅ Message sent successfully!
                                </p>
                            )}
                            {status === 'error' && (
                                <p className="status-msg error">
                                    ❌ Something went wrong. Try again!
                                </p>
                            )}

                            <button
                                type="submit"
                                className="contact-btn"
                                disabled={loading}
                            >
                                {loading ? 'Sending...' : 'Send Message'}
                            </button>

                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;