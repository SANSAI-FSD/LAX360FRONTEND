
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "./pages/authpage/AuthPage";
import NextPage from "./pages/DashBoardHome";
import ProjectRequest from "./components/ProjectRequest/ProjectRequest";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import AdminEnquiries from "./pages/Admin/AdminEnquiries/AdminEnquiries";
import AdminUsers from "./pages/Admin/Adminusers/AdminUsers";
import AdminHireList from "./pages/Admin/AdminHireList/AdminHireList";
import ServiceList from "./pages/Admin/Adminservicelist/ServiceList";
import Navbar from "./components/Navbar/Navbar";
import AdminNavbar from "./pages/Admin/AdminNavbar/AdminNavbar";
import { useState, useEffect } from "react";

function App() {
  const [hireOpen, setHireOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Check admin status
  useEffect(() => {
    const checkAdmin = () => {
      const admin = localStorage.getItem("isAdmin") === "true";
      setIsAdmin(admin);
    };
    
    checkAdmin();
    // Check every second (simple polling)
    const interval = setInterval(checkAdmin, 1000);
    
    return () => clearInterval(interval);
  }, []);

  const AdminRoute = ({ children }) => {
    return isAdmin ? children : <Navigate to="/" replace />;
  };

  return (
    <BrowserRouter>
      {/* MAIN NAVBAR */}
      <Navbar />
      
      {/* ADMIN NAVBAR - CONDITIONAL */}
      {isAdmin && <AdminNavbar />}

      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/DashBoardHome" element={<NextPage />} />
        <Route path="/project-request" element={<ProjectRequest />} />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
         <Route
          path="/admin/users"
          element={
            <AdminRoute>
              <AdminUsers />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/enquiries"
          element={
            <AdminRoute>
              <AdminEnquiries />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/hiring"
          element={
            <AdminRoute>
              <AdminHireList />
            </AdminRoute>
          }
        />
         <Route
          path="/admin/service"
          element={
            <AdminRoute>
              <ServiceList />
            </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;