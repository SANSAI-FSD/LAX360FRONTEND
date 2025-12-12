import { FiBox } from "react-icons/fi";
import "./Expertise.css";

export default function Expertise() {
  return (
    <section className="expertise-section">
      <h2 className="expertise-title">Our Expertise</h2>

      <div className="expertise-container">
        
        {/* LEFT CONTENT */}
        <div className="expertise-left">
          <div className="expertise-icon">
            <FiBox />
          </div>

          <h3 className="expertise-heading">CAD Design & Product Modeling</h3>
          <p className="expertise-subtitle">
            Precision modeling and prototyping for manufacturing.
          </p>

          {/* Features Grid */}
          <div className="expertise-grid">

            <div className="expertise-item">
              <span className="dot"></span> 2D/3D CAD
            </div>

            <div className="expertise-item">
              <span className="dot"></span> Concept Development
            </div>

            <div className="expertise-item">
              <span className="dot"></span> Mechanical Design
            </div>

            <div className="expertise-item">
              <span className="dot"></span> Simulation & Rendering
            </div>

            <div className="expertise-item">
              <span className="dot"></span> Rapid Prototyping Support
            </div>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="expertise-right">
          <img
            src="https://images.unsplash.com/photo-1534723328310-e82dad3ee43f"
            alt="CAD Product Modeling"
          />
        </div>
      </div>
    </section>
  );
}
