import { useEffect, useState } from "react";
import "./erviceList.css";

export default function ServiceList() {
  const [services, setServices] = useState([]);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");

  const fetchServices = async () => {
    let url = `https://lax360backend.onrender.com/api/services?q=${q}&category=${category}`;

    const res = await fetch(url);
    const data = await res.json();
    setServices(data);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchServices();
  };

  return (
    <div className="services-container">
      <h2 className="services-title">Our Services</h2>

      {/* Search + Filter */}
      <form className="service-filters" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search service..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="web">Web</option>
          <option value="app">App</option>
          <option value="iot">IoT</option>
          <option value="pcb">PCB</option>
          <option value="graphic">Graphic Design</option>
        </select>

        <button type="submit">Search</button>
      </form>

      {/* Service Cards */}
      <div className="service-grid">
        {services.length === 0 && <p>No services found.</p>}

        {services.map((service) => (
          <div className="service-card" key={service._id}>
            <h3>{service.title}</h3>
            <p className="service-desc">{service.description}</p>
            <p className="service-desc">{service.slug}</p>

            <span className="category-badge">{service.category}</span>

            
          </div>
        ))}
      </div>
    </div>
  );
}
