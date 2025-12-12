// src/pages/NextPage.jsx
import { useLocation } from "react-router-dom";
import { useEffect } from "react";


import "./DashBoardHome.css";
import Navbar from "../components/Navbar/Navbar.jsx";
import Hero from "./hero section/Hero.jsx"; 
import ServicesSection from "./ServicesSection/ServicesSection.jsx";
import HiringSection from "./HiringSection/HiringSection.jsx";
import About from "./About/About.jsx";
import Expertise from "./Expertise/Expertise.jsx";
import Footer from "./Footer/Footer.jsx";
import MeetOurTeam from "./MeetOurTeam/MeetOurTeam.jsx";


function DashBoardHome() {
  const location = useLocation();
  // const location = useLocation();
  // const user = location.state?.user;
//   useEffect(() => {
//   if (location.hash === "#aboutt") {
//     const aboutSection = document.getElementById("aboutt");
//     if (aboutSection) {
//       setTimeout(() => {
//         aboutSection.scrollIntoView({ behavior: "smooth" });
//       }, 50);
//     }
//   }
// }, [location]);
useEffect(() => {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      setTimeout(() => {
        section.scrollIntoView({ behavior: "smooth" });
      }, 50);
    }
  };

  if (location.hash === "#aboutt") scrollToSection("aboutt");
  if (location.hash === "#services") scrollToSection("services");
  else( scrollToSection("top"));

}, [location]);


  return (
    <div style={{ padding: "20px", color: "#fff", background: "#020617", minHeight: "100vh" }}>
      
     {/* <Navbar /> */}
      <Hero />
      <ServicesSection />
      <About />
      <Expertise />
      <HiringSection />
      <MeetOurTeam />
      <Footer />
     

    </div>
  );
}

export default DashBoardHome;
