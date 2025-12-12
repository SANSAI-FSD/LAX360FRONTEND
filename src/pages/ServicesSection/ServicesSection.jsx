import React from "react";
import "./ServicesSection.css";
import { FiBox, FiTool, FiCpu, FiFeather } from "react-icons/fi";
import EnquiryForm from "./Enquiry/EnquiryForm";
import { useState } from "react";

const ServicesSection = () => {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
const [selectedService, setSelectedService] = useState("");
const handleEnquiry = (service) => {
  console.log("Clicked:", service);
  setSelectedService(service);
  setEnquiryOpen(true);
};

  const services = [
    {
      icon: <FiBox />,
      title: "CAD Design & Product Modeling",
      desc: "Precision modeling and prototyping for manufacturing.",
      points: ["2D/3D CAD", "Concept Development", "Mechanical Design"],
    },
    {
      icon: <FiTool />,
      title: "MEP Designing",
      desc: "Comprehensive Mechanical, Electrical, and Plumbing design solutions.",
      points: ["HVAC Systems", "Electrical Layouts", "Plumbing Design"],
    },
    {
      icon: <FiCpu />,
      title: "Raspberry Pi & Arduino Projects",
      desc: "Innovative IoT and embedded system solutions.",
      points: ["Home Automation", "Robotics", "Sensor Integration"],
    },
    {
      icon: <FiFeather />,
      title: "Graphic Design & Branding",
      desc: "We craft visual identities that resonate with your audience.",
      points: [
        "Logo & Brand Identity",
        "Marketing Collateral",
        "Social Media Design",
      ],
    },
    {
  icon: <FiCpu />,
  title: "Internship Programs",
  desc: "Hands-on training to build real-world technical skills.",
  points: [
    "Embedded Systems Training",
    "IoT & Robotics Internship",
    "Web Development Internship",
    "Certification Provided"
  ],
},
{
  icon: <FiTool />,
  title: "Software Development",
  desc: "Custom software solutions tailored to your business needs.",
  points: [
    "Web Application Development",
    "Mobile App Development",
    "API Integration",
    "Cloud Deployment"
  ],
},
{
  icon: <FiFeather />,
  title: "Digital Marketing",
  desc: "Boost your brand visibility with data-driven marketing strategies.",
  points: [
    "SEO Optimization",
    "Social Media Marketing",
    "Google Ads & PPC",
    "Brand Growth Strategy"
  ],
},
{
  icon: <FiCpu />, // you can change to another icon if needed
  title: "Mobile Application Development",
  desc: "Build high-performance mobile apps tailored for Android and iOS platforms.",
  points: [
    "Android App Development",
    "iOS App Development",
    "Cross-Platform Apps",
    "UI/UX Design for Mobile"
  ],
},

  ];

  return (
    <section className="services" id="services">
      <p className="services-subtitle">OUR SERVICES</p>
      <h2 className="services-title">Comprehensive Digital Solutions</h2>
      <p className="services-text">
        We provide end-to-end services to transform your business.
      </p>

      <div className="services-grid">
        {services.map((srv, idx) => (
          <div key={idx} className="service-card">
            <div className="icon-box">{srv.icon}</div>
            <h3>{srv.title}</h3>
            <p className="desc">{srv.desc}</p>

            <ul>
              {srv.points.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
           <button 
    className="enquiry-btn" 
    onClick={() => handleEnquiry(srv.title)}
  >
    Enquire Now
  </button>

          </div>
        ))}
      </div>

      <EnquiryForm
  open={enquiryOpen}
  setOpen={setEnquiryOpen}
  service={selectedService}
/>

    </section>
  );
};

export default ServicesSection;
