import { useEffect, useState } from "react";
import "./AdminHireList.css";

export default function AdminHireList() {
  const [applications, setApplications] = useState([]);

  const fetchApplications = async () => {
    const res = await fetch("https://lax360backend.onrender.com/api/hire");
    const data = await res.json();
    setApplications(data.data);
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const deleteApplication = async (id) => {
    if (!window.confirm("Delete this application?")) return;

    const res = await fetch(`https://lax360backend.onrender.com/api/hire/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();
    alert(data.message);

    // refresh list
    fetchApplications();
  };

  return (
    <div className="admin-hire-list">
      <h2>All Applications</h2>

      {applications.length === 0 && <p>No applications found.</p>}

      {applications.map((app) => (
        <div key={app._id} className="app-card">
          <p><strong>Name:</strong> {app.name}</p>
          <p><strong>Email:</strong> {app.email}</p>
          <p><strong>Phone:</strong> {app.phone}</p>
          <p><strong>Role:</strong> {app.role}</p>

          <a href={app.resumeUrl} target="_blank" rel="noreferrer">
            View Resume
          </a>

          <button onClick={() => deleteApplication(app._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
