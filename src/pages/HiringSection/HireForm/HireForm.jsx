// src/components/HireForm/HireForm.jsx
import { useState } from "react";
import "./HireForm.css";

export default function HireForm({ open, setOpen }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
  });

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume) {
      alert("Please upload your resume.");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("phone", form.phone);
      formData.append("role", form.role);
      formData.append("resume", resume);

      const res = await fetch("http://localhost:5000/api/hire", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        alert("Application submitted successfully!");
        setOpen(false);
      } else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="hire-overlay" onClick={() => setOpen(false)}>
      <div className="hire-modal" onClick={(e) => e.stopPropagation()}>
        <span className="close-btn" onClick={() => setOpen(false)}>
          ✕
        </span>

        <h2>Apply for a Role</h2>

        <form onSubmit={handleSubmit} className="hire-form">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            type="text"
            name="role"
            placeholder="Role You Are Applying For"
            required
            value={form.role}
            onChange={handleChange}
          />

          <div className="file-upload">
            <label>Upload Resume (PDF/DOC)</label>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setResume(e.target.files[0])}
              required
            />
            {resume && (
    <p className="file-name">Selected: {resume.name}</p>
  )}
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
}
