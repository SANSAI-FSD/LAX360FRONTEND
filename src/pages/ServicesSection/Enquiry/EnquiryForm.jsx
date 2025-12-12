import "./EnquiryForm.css";

export default function EnquiryForm({ open, setOpen, service }) {
  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      serviceType: service,
      message: e.target.message.value,
    };

    const res = await fetch("https://lax360backend.onrender.com/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    alert(data.message);
    setOpen(false);
  };

  return (
    <div className="enquiry-overlay" onClick={() => setOpen(false)}>
      <div className="enquiry-modal" onClick={(e) => e.stopPropagation()}>
        <span className="close-btn" onClick={() => setOpen(false)}>✕</span>

        <h2>Service Enquiry</h2>

        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <input type="text" name="phone" placeholder="Phone (optional)" />

          <textarea name="message" placeholder="Message"></textarea>

          <button type="submit">Submit Enquiry</button>
        </form>
      </div>
    </div>
  );
}
