// import { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";


// import "./Navbar.css"; // external CSS

// function Navbar() {
//   const navigate = useNavigate();
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [user, setUser] = useState(null);

//   // Load user from session (passed from AuthPage → NextPage)
//   useEffect(() => {
//     const savedUser = sessionStorage.getItem("user");
//     if (savedUser) {
//       setUser(JSON.parse(savedUser));
//     }
//   }, []);

//   // Logout handler
//   const handleLogout = async () => {
//     try {
//       await fetch("http://localhost:5000/api/auth/logout", {
//         method: "POST",
//         credentials: "include",
//       });

//       sessionStorage.removeItem("user");
//       navigate("/");
//     } catch (err) {
//       console.log("Logout failed:", err);
//     }
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
       
//         {/* Logo */}
//         <div className="nav-logo">
//           <Link to="/next">LAX 360</Link>
//         </div>

//         {/* Hamburger (mobile) */}
//         <button
//           className="nav-toggle"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           ☰
//         </button>

//         {/* Menu */}
//         <div className={`nav-links ${menuOpen ? "active" : ""}`}>
//           <Link to="/next" onClick={() => setMenuOpen(false)}>About</Link>
//           <Link to="/projects" onClick={() => setMenuOpen(false)}>Projects</Link>
//           <Link to="/contact" onClick={() => setMenuOpen(false)}>Servises</Link>
//           <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>

//           {/* Show username after login */}
//           {user && (
//             <span className="nav-user">Hi, {user.name}</span>
//           )}

//           {/* Logout button */}
//           {user && (
//             <button className="logout-btn" onClick={handleLogout}>
//               Logout
//             </button>
//           )}

//           {/* If not logged in */}
//           {!user && (
//             <Link to="/" className="login-btn">Login</Link>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;


// import { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";

// import "./Navbar.css";

// function Navbar() {
//   const navigate = useNavigate();
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [user, setUser] = useState(null);


//   return (
//     <nav className="navbar">
//      <div className="nav-logo">
//           <Link to="/next">LAX 360</Link>
//         </div>
        
//       <div className="nav-container">

//         {/* Logo */}
       

//         {/* Mobile Toggle */}
//         <button
//           className="nav-toggle"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           ☰
//         </button>

//         {/* Menu */}
//         <div className={`nav-links ${menuOpen ? "active" : ""}`}>
//           {/* <Link to="/next" onClick={() => setMenuOpen(false)}>About</Link> */}
//          <Link
//   to={{ pathname: "/DashBoardHome", hash: "#aboutt" }}
//   onClick={() => setMenuOpen(false)}
// >
//   About
// </Link>
// <Link
//   to={{ pathname: "/DashBoardHome", hash: "#services" }}
//   onClick={() => setMenuOpen(false)}
// >
//   Services
// </Link>



         
//           <Link to="/projects" onClick={() => setMenuOpen(false)}>Projects</Link>
          
//           <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>

//           {/* Greeting */}
          

         
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;



import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Load admin status on mount
  useEffect(() => {
    const adminStatus = localStorage.getItem("isAdmin") === "true";
    setIsAdmin(adminStatus);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/next">LAX 360</Link>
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

          <Link
            to={{ pathname: "/DashBoardHome", hash: "#aboutt" }}
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>

          <Link
            to={{ pathname: "/DashBoardHome", hash: "#services" }}
            onClick={() => setMenuOpen(false)}
          >
            Services
          </Link>

          <Link to="/projects" onClick={() => setMenuOpen(false)}>
            Projects
          </Link>

          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>

          {/* ---------------------- ADMIN LINK ---------------------- */}
          {/* {isAdmin && (
            <Link
              to="/admin"
              className="admin-link"
              onClick={() => setMenuOpen(false)}
            >
              Admin Panel
            </Link>
          )} */}
          {/* --------------------------------------------------------- */}

          {/* Logout Button */}
          {isAdmin && (
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
