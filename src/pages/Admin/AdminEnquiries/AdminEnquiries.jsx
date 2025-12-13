
import { useEffect, useState } from "react";
import "./AdminEnquiries.css";

function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  // Fetch Enquiries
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

  // Delete Enquiry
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

  if (loading) return <p className="loading-text">Loading enquiries...</p>;

  return (
    <div className="admin-enquiries-container">
      <h1>Admin Enquiries</h1>
      <p className="subtitle">All user enquiries submitted through your website.</p>

      {enquiries.length === 0 ? (
        <p className="no-items">No enquiries found.</p>
      ) : (
        <div className="table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Service Type</th>
                <th>Message</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {enquiries.map((enq) => (
                <tr key={enq._id}>
                  <td>{enq.name}</td>
                  <td>{enq.email}</td>
                  <td>{enq.phone}</td>
                  <td>{enq.serviceType}</td>
                  <td>{enq.message}</td>
                  <td>{new Date(enq.createdAt).toLocaleString()}</td>
                  <td>
                    <button
                      className="btn-delete"
                      onClick={() => deleteEnquiry(enq._id)}
                      disabled={deleting === enq._id}
                    >
                      {deleting === enq._id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
}

export default AdminEnquiries;
