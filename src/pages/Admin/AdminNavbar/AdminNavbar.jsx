import { Link } from "react-router-dom";
import "./AdminNavbar.css";

function AdminNavbar() {
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  if (!isAdmin) return null; // only render for admin

  return (
   <div className="admin-navbar">
  <Link to="/admin">Dashboard</Link>
  <Link to="/admin/users">Users</Link>
  <Link to="/admin/enquiries">Enquiries</Link>  
  <Link to="/admin/hiring">Hiring</Link>       
  {/* <Link to="/admin/service">Service list</Link> */}
  
</div>
  );
}

export default AdminNavbar;
