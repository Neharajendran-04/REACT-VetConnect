import React from "react";
import "./DashboardSidebar.css";
import {
  FaPaw,
  FaHome,
  FaUserMd,
  FaCalendarAlt,
  FaUser,
  FaSignOutAlt
} from "react-icons/fa";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function DashboardSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    Swal.fire({
      icon: "warning",
      title: "Logout?",
      text: "Are you sure you want to logout?",
      showCancelButton: true,
      confirmButtonText: "Logout",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#087f70"
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("loggedInUser");
        navigate("/login");
      }
    });
  };

  return (
    <aside className="vc-sidebar">
      <Link to="/user/dashboard" className="vc-sidebar-logo" title="VetConnect">
        <FaPaw />
      </Link>

      <nav className="vc-sidebar-nav">
        <NavLink
          to="/user/dashboard"
          className={({ isActive }) =>
            `vc-nav-icon ${isActive ? "active" : ""}`
          }
          title="Dashboard"
        >
          <FaHome />
        </NavLink>

        <NavLink
          to="/user/find-vet"
          className={({ isActive }) =>
            `vc-nav-icon ${isActive ? "active" : ""}`
          }
          title="Find Veterinarian"
        >
          <FaUserMd />
        </NavLink>

        <NavLink
          to="/user/appointments"
          className={({ isActive }) =>
            `vc-nav-icon ${isActive ? "active" : ""}`
          }
          title="Appointments"
        >
          <FaCalendarAlt />
        </NavLink>

        <NavLink
          to="/user/pets"
          className={({ isActive }) =>
            `vc-nav-icon ${isActive ? "active" : ""}`
          }
          title="My Pets"
        >
          <FaPaw />
        </NavLink>

        <NavLink
          to="/user/profile"
          className={({ isActive }) =>
            `vc-nav-icon ${isActive ? "active" : ""}`
          }
          title="Profile"
        >
          <FaUser />
        </NavLink>
      </nav>

      <button
        onClick={handleLogout}
        className="vc-nav-icon vc-logout"
        title="Logout"
      >
        <FaSignOutAlt />
      </button>
    </aside>
  );
}

export default DashboardSidebar;