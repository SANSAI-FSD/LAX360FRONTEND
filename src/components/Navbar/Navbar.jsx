
// import { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";

// import "./Navbar.css";

// function Navbar() {
//   const navigate = useNavigate();
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [user, setUser] = useState(null);
//   const [isAdmin, setIsAdmin] = useState(false);

//   // Load admin status on mount
//   useEffect(() => {
//     const adminStatus = localStorage.getItem("isAdmin") === "true";
//     setIsAdmin(adminStatus);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("isAdmin");
//     localStorage.removeItem("token");
//     setUser(null);
//     navigate("/login");
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-logo">
//         <Link to="/next">LAX 360</Link>
//       </div>

//       <div className="nav-container">

//         {/* Mobile Toggle */}
//         <button
//           className="nav-toggle"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           ☰
//         </button>

//         {/* Menu */}
//         <div className={`nav-links ${menuOpen ? "active" : ""}`}>

//           <Link
//             to={{ pathname: "/DashBoardHome", hash: "#aboutt" }}
//             onClick={() => setMenuOpen(false)}
//           >
//             About
//           </Link>

//           <Link
//             to={{ pathname: "/DashBoardHome", hash: "#services" }}
//             onClick={() => setMenuOpen(false)}
//           >
//             Services
//           </Link>

//           <Link to="/projects" onClick={() => setMenuOpen(false)}>
//             Projects
//           </Link>

//           <Link to="/contact" onClick={() => setMenuOpen(false)}>
//             Contact
//           </Link>
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;


import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { animateScroll } from "react-scroll";

import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Load admin status on mount
  useEffect(() => {
    const adminStatus = localStorage.getItem("isAdmin") === "true";
    setIsAdmin(adminStatus);
  }, []);

  // 👉 Smooth scroll helper
 const goToSection = (id, offset = -90) => {
  if (location.pathname !== "/DashBoardHome") {
    navigate("/DashBoardHome");

    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.pageYOffset + offset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 350);
  } else {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset + offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }

  setMenuOpen(false);
};


  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/DashBoardHome">LAX 360</Link>
      </div>

      <div className="nav-container">
        
        {/* Mobile Toggle */}
        <button
          className="nav-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Menu */}
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>

          <button className="nav-btn" onClick={() => goToSection("aboutt")}>
            About
          </button>

          <button className="nav-btn" onClick={() => goToSection("services")}>
            Services
          </button>

          <button className="nav-btn" onClick={() => goToSection("Projects",-140)}>
            Projects
          </button>

          <button className="nav-btn" onClick={() => goToSection("Contact")}>
            Contact
          </button>

          

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
