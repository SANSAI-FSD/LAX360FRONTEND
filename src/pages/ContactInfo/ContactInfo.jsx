import "./ContactInfo.css";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiInstagram,
  FiLinkedin,
  FiSend,
} from "react-icons/fi";
import { useEffect } from "react";

export default function ContactInfo() {

  // SCROLL REVEAL ANIMATION
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("active");
        });
      },
      { threshold: 0.2 }
    );

    revealElements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <div className="contact-info-section" id="contact">
      <h1 className="contact-info-title reveal">Get in Touch</h1>

      {/* CONTACT CARDS */}
      <div className="contact-info-cards reveal">
        <div className="contact-card float">
          <div className="contact-icon glass">
            <FiPhone size={28} />
          </div>
          <h2>Phone</h2>
          <p>+91 98765 43210</p>
        </div>

        <div className="contact-card float">
          <div className="contact-icon glass">
            <FiMail size={28} />
          </div>
          <h2>Email</h2>
          <p>support@lax360.com</p>
        </div>

        <div className="contact-card float">
          <div className="contact-icon glass">
            <FiMapPin size={28} />
          </div>
          <h2>Location</h2>
          <p>Chennai, India</p>
        </div>
      </div>

      {/* SOCIAL ICONS */}
      <div className="contact-social-row reveal">
        <div className="social-icon float"><FiInstagram size={24} /></div>
        <div className="social-icon float"><FiLinkedin size={24} /></div>
        <div className="social-icon float"><FiSend size={24} /></div>
      </div>

      {/* GOOGLE MAP */}
      <div className="map-container reveal">
        <iframe
          title="map"
          width="100%"
          height="100%"
          frameBorder="0"
          style={{ border: 0 }}
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.523803955258!2d80.270718!3d13.082680!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526f89b6aa8bb7%3A0x4d65f9ed0f2440c5!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10009.713694838762!2d78.23072213386503!3d11.674239605615783!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babf3535c63e6b3%3A0x397f6618a5f71526!2sSANSAI%27S%20HOME!5e0!3m2!1sen!2sin!4v1765566146200!5m2!1sen!2sin"
          allowFullScreen
        ></iframe>
      </div>

     
      {/* <a
        href="https://wa.me/919876543210"
        className="whatsapp-btn"
        target="_blank"
        rel="noopener noreferrer"
      >
        💬
      </a> */}
    </div>
  );
}
