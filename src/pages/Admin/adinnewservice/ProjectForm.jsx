import { useState } from "react";
import "./ProjectForm.css";

export default function ProjectForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Error submitting form");
        return;
      }

      setSuccess("Project Request Submitted Successfully!");
      setForm({
        name: "",
        email: "",
        phone: "",
        serviceType: "",
        message: "",
      });
    } catch (err) {
      alert("Network error, try again");
    }
  };

  return (
    <div className="project-form-container">
      <div className="project-form-card">
        <h2>Request a Project</h2>

        {success && <p className="success-msg">{success}</p>}

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
          />

          <select
            name="serviceType"
            value={form.serviceType}
            onChange={handleChange}
            required
          >
            <option value="">Select Service Type</option>
            <option>Web Development</option>
            <option>App Development</option>
            <option>IOT Project</option>
            <option>PCB & Hardware</option>
          </select>

          <textarea
            name="message"
            placeholder="Project Details"
            rows="4"
            value={form.message}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit Request</button>
        </form>
      </div>
    </div>
  );
}
