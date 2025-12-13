
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import AuthPage from "./pages/authpage/AuthPage";
import NextPage from "./pages/DashBoardHome";
import ProjectRequest from "./components/ProjectRequest/ProjectRequest";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import AdminEnquiries from "./pages/Admin/AdminEnquiries/AdminEnquiries";
import AdminUsers from "./pages/Admin/Adminusers/AdminUsers";
import AdminHireList from "./pages/Admin/AdminHireList/AdminHireList";
import ProjectList from "./pages/Admin/Adminservicelist/ProjectList";

import Navbar from "./components/Navbar/Navbar";
import AdminNavbar from "./pages/Admin/AdminNavbar/AdminNavbar";

import { useState, useEffect } from "react";

// =======================
// WRAPPER COMPONENT
// =======================
function AppContent() {
  const location = useLocation();
  const [isAdmin, setIsAdmin] = useState(false);


  useEffect(() => {
  const checkAdmin = () => {
    const admin = localStorage.getItem("isAdmin") === "true";
    setIsAdmin(admin);
  };

  // Check at start
  checkAdmin();

  // Listen for manual updates from login
  window.addEventListener("adminStatusChanged", checkAdmin);

  return () => {
    window.removeEventListener("adminStatusChanged", checkAdmin);
  };
}, []);


  // Detect admin route
  const isAdminPath = location.pathname.startsWith("/admin");

  // Detect login page
  const isLoginPage = location.pathname === "/";

  // Protect admin routes
  const AdminRoute = ({ children }) => {
    return isAdmin ? children : <Navigate to="/" replace />;
  };

  return (
    <>
      {/* USER NAVBAR (show on all pages except login page) */}
      {!isLoginPage && <Navbar />}

      {/* ADMIN NAVBAR (show on admin pages only when logged in as admin) */}
      {isAdmin &&!isLoginPage&& <AdminNavbar />}

      <Routes>
        {/* Login Page */}
        <Route path="/" element={<AuthPage />} />

        {/* Normal User Pages */}
        <Route path="/DashBoardHome" element={<NextPage />} />
        <Route path="/project-request" element={<ProjectRequest />} />

        {/* Admin Pages */}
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

        {/* <Route
          path="/admin/service"
          element={
            <AdminRoute>
              <ProjectList />
            </AdminRoute>
          }
        /> */}
      </Routes>
    </>
  );
}

// =======================
// MAIN APP
// =======================
export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
