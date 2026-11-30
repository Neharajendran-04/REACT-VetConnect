import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  FaHome,
  FaCalendarAlt,
  FaUserMd,
  FaUsers,
  FaEnvelope,
  FaSignOutAlt,
  FaPaw
} from 'react-icons/fa'
import './AdminNav.css'

function AdminNav() {
  const location = useLocation()

  return (
    <aside className="admin-sidebar">

      <div className="admin-sidebar-brand">
        <div className="admin-sidebar-logo">
          <FaPaw />
        </div>

        <div className="admin-sidebar-brand-text">
          <h2>VetConnect</h2>
          <span>Admin Portal</span>
        </div>
      </div>

      <div className="admin-sidebar-section">
        <span className="admin-sidebar-section-title">
          MAIN MENU
        </span>

        <nav className="admin-sidebar-nav">

          <Link
            to="/admin/dashboard"
            className={`admin-sidebar-link ${
              location.pathname === '/admin/dashboard' ? 'active' : ''
            }`}
          >
            <span className="admin-sidebar-icon">
              <FaHome />
            </span>
            <span>Dashboard</span>
          </Link>

          <Link
            to="/admin/appointments"
            className={`admin-sidebar-link ${
              location.pathname === '/admin/appointments' ? 'active' : ''
            }`}
          >
            <span className="admin-sidebar-icon">
              <FaCalendarAlt />
            </span>
            <span>Appointments</span>
          </Link>

          <Link
            to="/admin/doctors"
            className={`admin-sidebar-link ${
              location.pathname === '/admin/doctors' ? 'active' : ''
            }`}
          >
            <span className="admin-sidebar-icon">
              <FaUserMd />
            </span>
            <span>Veterinarians</span>
          </Link>

          <Link
            to="/admin/users"
            className={`admin-sidebar-link ${
              location.pathname === '/admin/users' ? 'active' : ''
            }`}
          >
            <span className="admin-sidebar-icon">
              <FaUsers />
            </span>
            <span>Users</span>
          </Link>

          <Link
            to="/admin/messages"
            className={`admin-sidebar-link ${
              location.pathname === '/admin/messages' ? 'active' : ''
            }`}
          >
            <span className="admin-sidebar-icon">
              <FaEnvelope />
            </span>
            <span>Messages</span>
          </Link>

        </nav>
      </div>

      <div className="admin-sidebar-bottom">
        <Link
          to="/login"
          className="admin-sidebar-link admin-sidebar-logout"
        >
          <span className="admin-sidebar-icon">
            <FaSignOutAlt />
          </span>
          <span>Logout</span>
        </Link>
      </div>

    </aside>
  )
}

export default AdminNav