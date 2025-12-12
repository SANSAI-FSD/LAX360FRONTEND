import { useState } from "react";
import api from "../../api/axiosClient";
import "./ModalForm.css";

export default function ModalForm({ onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/projects", form);
      alert("Project Request Submitted!");
      onClose();
    } catch (err) {
      alert("Error: " + err.response?.data?.message);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>×</button>

        <h2>Request a Project</h2>

        <form onSubmit={handleSubmit} className="modal-form">
          <input name="name" placeholder="Your Name" onChange={handleChange} required />
          <input name="email" placeholder="Email" onChange={handleChange} required />
          <input name="phone" placeholder="Phone (optional)" onChange={handleChange} />

          <select name="serviceType" onChange={handleChange} required>
            <option value="">Select Service Type</option>
            <option value="Web Development">Web Development</option>
            <option value="Graphic Design">Graphic Design</option>
            <option value="PCB Development">PCB Development</option>
            <option value="Branding">Branding</option>
          </select>

          <textarea name="message" placeholder="Message" rows="4" onChange={handleChange} required />

          <button type="submit" className="modal-submit">Submit</button>
        </form>
      </div>
    </div>
  );
}
