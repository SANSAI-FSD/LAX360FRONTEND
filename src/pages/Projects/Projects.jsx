import "./Projects.css";
import png from "../../assets/pictures/png.png";
import ecom from "../../assets/pictures/ecom.avif";

const projects = [
  {
    id: 1,
    title: "AI Chatbot System",
    desc: "A powerful conversational AI integrated with business workflows.",
    img: ecom,
  },
  {
    id: 2,
    title: "IoT Automation",
    desc: "Complete IoT home automation with real-time control.",
    img: ecom,
  },
  {
    id: 3,
    title: "E-Commerce Platform",
    desc: "High-performance MERN store with admin dashboard.",
    img: ecom,
  },
  {
    id: 4,
    title: "Mobile Fitness App",
    desc: "Cross-platform fitness app with AI workout engine.",
    img: ecom,
  },
  {
    id: 5,
    title: "Mobile Fitness App",
    desc: "Cross-platform fitness app with AI workout engine.",
    img: ecom,
  },
  {
    id: 6,
    title: "Mobile Fitness App",
    desc: "Cross-platform fitness app with AI workout engine.",
    img: ecom,
  },
  {
    id: 7,
    title: "Mobile Fitness App",
    desc: "Cross-platform fitness app with AI workout engine.",
    img: ecom,
  },
  {
    id: 8,
    title: "Mobile Fitness App",
    desc: "Cross-platform fitness app with AI workout engine.",
    img: ecom,
  },
  {
    id: 9,
    title: "Mobile Fitness App",
    desc: "Cross-platform fitness app with AI workout engine.",
    img: ecom,
  },
  {
    id: 10,
    title: "Mobile Fitness App",
    desc: "Cross-platform fitness app with AI workout engine.",
    img: ecom,
  },
];

export default function Projects() {
  return (
    <div className="projects-section">
      <h1 className="projects-header">Our Projects</h1>

      <div className="projects-horizontal-scroll">

        {projects.map((project) => (
          <div className="project-card-horizontal" key={project.id}>
            <img src={project.img} alt={project.title} />

            <div className="project-info">
              <h2>{project.title}</h2>
              <p>{project.desc}</p>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
