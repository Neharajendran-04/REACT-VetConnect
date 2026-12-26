import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  FaHome, FaCalendarAlt, FaUserMd, FaUsers, FaEnvelope,
  FaSignOutAlt, FaPaw
} from 'react-icons/fa'
import Swal from 'sweetalert2'
import './AdminNav.css'

const LINKS = [
  ['/admin/dashboard', 'Dashboard', <FaHome />],
  ['/admin/appointments', 'Appointments', <FaCalendarAlt />],
  ['/admin/doctors', 'Veterinarians', <FaUserMd />],
  ['/admin/users', 'Users', <FaUsers />],
  ['/admin/messages', 'Messages', <FaEnvelope />]
]

function AdminNav() {
  const navigate = useNavigate()

  const logout = async () => {
    const result = await Swal.fire({
      icon: 'warning',
      title: 'Logout?',
      showCancelButton: true,
      confirmButtonText: 'Logout',
      confirmButtonColor: '#b53d4b'
    })
    if (!result.isConfirmed) return

    localStorage.removeItem('loggedInUser')
    navigate('/login')
  }

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-brand">
        <FaPaw />
        <h2>VetConnect</h2>
      </div>

      <nav className="admin-sidebar-nav">
        {LINKS.map(([path, label, icon]) => (
          <NavLink key={path} to={path} className="admin-sidebar-link">
            {icon}
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="admin-sidebar-bottom">
        <div className="admin-sidebar-profile">
          <b>A</b>
          <div>
            <strong>Administrator</strong>
            <span>Admin portal</span>
          </div>
        </div>

        <button type="button" className="admin-sidebar-logout" onClick={logout}>
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </aside>
  )
}

export default AdminNav
