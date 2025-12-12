import { useEffect, useState } from "react";

function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  const fetchEnquiries = async () => {
    try {
      const res = await fetch("https://lax360backend.onrender.com/api/enquiry");
      const data = await res.json();

      if (data.success) {
        setEnquiries(data.data);
      }
    } catch (err) {
      console.error("Failed to fetch enquiries", err);
    } finally {
      setLoading(false);
    }
  };

  const deleteEnquiry = async (id) => {
    if (!window.confirm("Are you sure you want to delete this enquiry?")) return;

    setDeleting(id);

    try {
      const res = await fetch(`https://lax360backend.onrender.com/api/enquiry/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (data.success) {
        setEnquiries((prev) => prev.filter((item) => item._id !== id));
      }
    } catch (err) {
      console.error("Delete failed", err);
    } finally {
      setDeleting(null);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  if (loading) return <p>Loading enquiries...</p>;

  return (
    <div>
      <h1>Admin Enquiries</h1>
      <p>All user enquiries submitted through your website.</p>

      {enquiries.length === 0 ? (
        <p>No enquiries found.</p>
      ) : (
        <table style={{ width: "100%", marginTop: "20px", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#e2e8f0" }}>
              <th style={th}>Name</th>
              <th style={th}>Email</th>
              <th style={th}>Phone</th>
              <th style={th}>Service type</th>
              <th style={th}>Message</th>
              <th style={th}>Date</th>
              <th style={th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {enquiries.map((enq) => (
              <tr key={enq._id} style={tr}>
                <td style={td}>{enq.name}</td>
                <td style={td}>{enq.email}</td>
                <td style={td}>{enq.phone}</td>
               <td style={td}>{enq.serviceType}</td>
                <td style={td}>{enq.message}</td>
                <td style={td}>
                  {new Date(enq.createdAt).toLocaleString()}
                </td>
                <td style={td}>
                  <button
                    onClick={() => deleteEnquiry(enq._id)}
                    disabled={deleting === enq._id}
                    style={{
                      background: "#dc2626",
                      color: "white",
                      border: "none",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    {deleting === enq._id ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

// Table styles
const th = {
  padding: "12px",
  textAlign: "left",
  borderBottom: "2px solid #cbd5e1",
};

const td = {
  padding: "10px",
  borderBottom: "1px solid #e2e8f0",
};

const tr = {
  background: "white",
};

export default AdminEnquiries;
