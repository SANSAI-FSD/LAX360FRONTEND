import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo + Description */}
        <div className="footer-col">
          <div className="footer-logo">
            <span className="footer-logo-icon">L</span>
            <h2>LAX360</h2>
          </div>

          <p className="footer-text">
            Provide innovative, functional, aesthetic, future-ready solutions.
          </p>

          <div className="footer-socials">
            <FiFacebook />
            <FiTwitter />
            <FiInstagram />
            <FiLinkedin />
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/DashBoardHome">Home</a></li>
            <li><a href="/DashBoardHome#aboutt">About</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/contact">Services</a></li>
            <li><a href="/projects">Portfolio</a></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h3>Services</h3>
          <ul>
            <li>CAD Design & Product Modeling</li>
            <li>MEP Designing</li>
            <li>Raspberry Pi & Arduino Projects</li>
            <li>Graphic Design & Branding</li>
            <li>Software & Digital Solutions</li>
            <li>Digital Marketing</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h3>Contact Us</h3>

          <p className="footer-contact">
            <FiMapPin /> Salem
          </p>

          <p className="footer-contact">
            <FiPhone /> 9488311749
          </p>

          <p className="footer-contact">
            <FiMail /> lax360@gmail.com
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 LAX 360. All rights reserved.</p>

        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
