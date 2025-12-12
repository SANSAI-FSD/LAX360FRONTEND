import { useEffect, useState } from "react";
import AdminNavbar from "./AdminNavbar/AdminNavbar";
import DashBoardHome from "../DashBoardHome" ;

function AdminDashboard() {
  

  const token = localStorage.getItem("token");

  
  return (
    <div>
    {/* <AdminNavbar /> */}
    <DashBoardHome />

      
    </div>
  );
}

export default AdminDashboard;
