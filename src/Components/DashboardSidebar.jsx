import React from "react";
import "./DashboardSidebar.css";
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
      cancelButtonColor: "#087f70",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("loggedInUser");
        navigate("/login");
      }
    });
  };

  return (
    <header className="vc-sidebar">
      <Link to="/user/dashboard" className="vc-brand">
        VetConnect
      </Link>

      <nav className="vc-sidebar-nav">
        <NavLink to="/user/dashboard" className="vc-nav-link">
          Home
        </NavLink>
        <NavLink to="/user/find-vet" className="vc-nav-link">
          Vets
        </NavLink>
        <NavLink to="/user/appointments" className="vc-nav-link">
          Appointments
        </NavLink>
        <NavLink to="/user/pets" className="vc-nav-link">
          My Pets
        </NavLink>
        <NavLink to="/user/profile" className="vc-nav-link">
          Profile
        </NavLink>
      </nav>

      <button type="button" onClick={handleLogout} className="vc-nav-link vc-logout">
        Log out
      </button>
    </header>
  );
}

export default DashboardSidebar;
