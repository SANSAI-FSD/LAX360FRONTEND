import "./Hero.css";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom"; 
import { useState } from "react";
import ModalForm from "../../components/ProjectRequest/ModalForm";

function Hero() {
    const location = useLocation();
    const user = location.state?.user;
    const navigate = useNavigate();
     const [open, setOpen] = useState(false);
    const openForm = () => {
  navigate("/project-request");
};

  return (
    <section className="hero">
      <div className="hero-left">
        <h1>
        {/* <span  className="develop">Welcome! <strong>{user?.name}</strong> </span> */}
        <span className="develop">
  {localStorage.getItem("isAdmin") === "true" ? (
    <strong className="admin-welcome">Welcome, Admin 👑</strong>
  ) : (
    <strong className="user-welcome">Welcome, {user?.name}</strong>
  )}
</span>

          <span>Design.</span><br />
          <span >Develop.</span><br />
          <span>Dominate.</span>
        </h1>

        <p className="hero-desc">
          LAX 360 is a full-service product design and development company offering 
          Graphic Design & Branding, App Development, Software Development, CAD Design & 
          Product Modeling.
        </p>

        <div className="hero-buttons">
          <button className="btn-start" onClick={() => setOpen(true)}>Request Service →</button>
           {open && <ModalForm onClose={() => setOpen(false)} />}
          <button className="btn-learn">Learn More</button>
        </div>
      </div>

      {/* Right side cards */}
      <div className="hero-right card blue-card glow-card">
        <div className="card-grid">

          <div className="card blue-card">
            <div className="icon">🎨</div>
            <h3>Creative Design</h3>
          </div>

          <div className="card dark-card">
            <div className="icon">❯❯</div>
            <h3>Clean Code</h3>
          </div>

          <div className="card white-card">
            <div className="icon">📱</div>
            <h3>Mobile First</h3>
          </div>

          <div className="card purple-card">
            <div className="icon">⚡</div>
            <h3>Fast Performance</h3>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
