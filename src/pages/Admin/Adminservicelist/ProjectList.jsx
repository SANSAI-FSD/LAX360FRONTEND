import { useEffect, useState } from "react";
import "./ProjectList.css";

export default function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProjects = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/projects", {
        credentials: "include",
      });

      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch project requests");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="project-list-container">
      <h2 className="project-list-title">Project Requests</h2>

      <div className="project-grid">
        {projects.length === 0 && <p>No project requests yet.</p>}

        {projects.map((p) => (
          <div key={p._id} className="project-card">
            <h3>{p.name}</h3>

            <p><b>Email:</b> {p.email}</p>
            <p><b>Phone:</b> {p.phone || "Not provided"}</p>
            <p><b>Service:</b> {p.serviceType}</p>
            <p><b>Message:</b> {p.message}</p>

            <p>
              <b>Status:</b>{" "}
              <span className={`status-badge ${p.status}`}>
                {p.status}
              </span>
            </p>

            <p><b>Created:</b> {new Date(p.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
