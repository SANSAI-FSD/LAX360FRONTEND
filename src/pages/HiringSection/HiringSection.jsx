import React from "react";
import "./HiringSection.css";
import { useState } from "react";
import hiringImg from "../../assets/pictures/hiringImg.jpg"; 
import HireForm from "./HireForm/HireForm";
// rename your image to hiring-banner.jpg or adjust path

const HiringSection = ({ setHireOpen }) => {
     const [open, setOpen] = useState(false);
  return (
    <section 
      className="hiring-section"
      style={{ backgroundImage: `url(${hiringImg})` }}
    >
      <div className="overlay"></div>

      <div className="hiring-content">
        <h1>WE ARE HIRING!</h1>

        <p>
          To support creators electronic and non-electronic businesses worldwide,
          we at LAX 360 india Software Centre Pvt Ltd deliver enterprise IT
          solutions and product engineering services. We offer a variety of
          exciting opportunities in upcoming technology areas – from entry level
          to senior management positions.
        </p>

        <p className="subtext">
          Passionate about innovation and technology?
        </p>

         <button onClick={() => setOpen(true)}>Hire Us</button>

      <HireForm open={open} setOpen={setOpen} />

        
      </div>
        

    </section>
  );
};

export default HiringSection;
