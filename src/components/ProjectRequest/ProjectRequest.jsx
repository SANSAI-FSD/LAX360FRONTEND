import { useState } from "react";
import api from './../../api/axiosClient'

export default function ProjectRequest() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/projects", form);
      alert("Project request submitted!");
      console.log(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Error submitting");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="phone" placeholder="Phone" onChange={handleChange} />
      <input name="serviceType" placeholder="Service Type" onChange={handleChange} />
      <textarea name="message" placeholder="Message" onChange={handleChange}></textarea>
      <button type="submit">Submit</button>
    </form>
  );
}
