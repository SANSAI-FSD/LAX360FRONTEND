import { FiTarget, FiEye } from "react-icons/fi";
import "./About.css";

export default function About() {
  return (
    <section className="about-section" id="aboutt">
      <h2 className="about-title">About Us</h2>

      <p className="about-description">
        LAX 360 is a full-service product design and development company offering Graphic
        Design & Branding, App Development, Software Development, CAD Design & Product
        Modeling.
      </p>

      <div className="about-grid">
        {/* Mission */}
        <div className="about-card">
          <div className="about-icon">
            <FiTarget />
          </div>
          <h3>Our Mission</h3>
          <p>
            Provide innovative, functional, aesthetic, future-ready solutions.
          </p>
        </div>

        {/* Vision */}
        <div className="about-card">
          <div className="about-icon purple">
            <FiEye />
          </div>
          <h3>Our Vision</h3>
          <p>
            To be a global leader in creative technology.
          </p>
        </div>
      </div>
    </section>
  );
}
