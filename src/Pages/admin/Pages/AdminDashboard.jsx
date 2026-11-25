import { Link } from 'react-router-dom'
import {
  FaCalendarAlt,
  FaUserMd,
  FaUsers,
  FaBell,
  FaPaw,
  FaClock,
  FaCheckCircle,
  FaUser
} from 'react-icons/fa'
import './AdminDashboard.css'
import AdminNav from '../Components/AdminNav'
import { useEffect, useState } from 'react'
import {
  getAllPetsApi,
  getAppointmentApi,
  getUsersApi,
  getVetsApi
} from '../../../services/apiServices'

function AdminDashboard() {
  const [appointments, setAppointments] = useState([])
  const [vets, setVets] = useState([])
  const [users, setUsers] = useState([])
  const [pets, setPets] = useState([])

  const getVets = async () => {
    try {
      const response = await getVetsApi()
      setVets(response.data || [])
    } catch (error) {
      alert("Something went wrong!")
    }
  }

  const getPets = async () => {
    try {
      const response = await getAllPetsApi()
      setPets(response.data || [])
    } catch (error) {
      alert("Something went wrong!")
    }
  }

  const getUsers = async () => {
    try {
      const response = await getUsersApi()
      setUsers(response.data || [])
    } catch (error) {
      alert("Something went wrong!")
    }
  }

  const getAppointments = async () => {
    try {
      const response = await getAppointmentApi()
      setAppointments(response.data || [])
    } catch (error) {
      alert("Something went wrong!")
    }
  }

  const pendingAppointments = appointments.filter(
    appointment => appointment.status === "Pending"
  )

  const completedAppointments = appointments.filter(
    appointment => appointment.status === "Completed"
  )

  const newUsersThisMonth = users.filter(user => {
    if (!user.createdAt) return false

    const createdDate = new Date(user.createdAt)
    const now = new Date()

    return (
      createdDate.getMonth() === now.getMonth() &&
      createdDate.getFullYear() === now.getFullYear()
    )
  })

  const getPetName = (petId) => {
    const pet = pets.find(
      pet => String(pet.id) === String(petId)
    )

    return pet?.name || "Unknown Pet"
  }

  const getVet = (vetId) => {
    const vet = vets.find(
      vet => String(vet.id) === String(vetId)
    )

    return vet?.name || "Unknown Veterinarian"
  }

  const getUser = (userId) => {
    const user = users.find(
      user => String(user.id) === String(userId)
    )

    return user?.fullname || "Unknown User"
  }

  useEffect(() => {
    getAppointments()
    getVets()
    getUsers()
    getPets()
  }, [])

  return (
    <div className="admin-dashboard">
      <AdminNav />

      <main className="admin-dashboard-main">
        <header className="admin-dashboard-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome back! Here's what's happening at VetConnect.</p>
          </div>

          <div className="admin-dashboard-header-right">
            <button className="admin-dashboard-notification">
              <FaBell />
            </button>

            <div className="admin-dashboard-profile">
              <div className="admin-dashboard-avatar">A</div>

              <div>
                <strong>Administrator</strong>
                <span>Admin</span>
              </div>
            </div>
          </div>
        </header>

        <section className="admin-dashboard-stats">
          <div className="admin-dashboard-stat-card">
            <div className="admin-dashboard-stat-top">
              <span>Total Appointments</span>

              <div className="admin-stat-icon teal">
                <FaCalendarAlt />
              </div>
            </div>

            <h2>{appointments.length}</h2>
            <p>All appointment bookings</p>
          </div>

          <div className="admin-dashboard-stat-card">
            <div className="admin-dashboard-stat-top">
              <span>Pending Appointments</span>

              <div className="admin-stat-icon gold">
                <FaClock />
              </div>
            </div>

            <h2>{pendingAppointments.length}</h2>
            <p>Awaiting confirmation</p>
          </div>

          <div className="admin-dashboard-stat-card">
            <div className="admin-dashboard-stat-top">
              <span>Total Veterinarians</span>

              <div className="admin-stat-icon blue">
                <FaUserMd />
              </div>
            </div>

            <h2>{vets.length}</h2>
            <p>Registered veterinarians</p>
          </div>

          <div className="admin-dashboard-stat-card">
            <div className="admin-dashboard-stat-top">
              <span>Registered Users</span>

              <div className="admin-stat-icon purple">
                <FaUsers />
              </div>
            </div>

            <h2>{users.length}</h2>
            <p>Pet owners registered</p>
          </div>
        </section>

        <section className="admin-dashboard-content">
          <div className="admin-dashboard-appointments">
            <div className="admin-dashboard-section-header">
              <div>
                <h2>Recent Appointments</h2>
                <p>Latest appointment activity</p>
              </div>

              <Link
                to="/admin/appointments"
                className="admin-dashboard-view-all"
              >
                View All
              </Link>
            </div>

            <div className="admin-dashboard-table-wrapper">
              <table className="admin-dashboard-table">
                <thead>
                  <tr>
                    <th>Appointment ID</th>
                    <th>Pet Owner</th>
                    <th>Pet</th>
                    <th>Veterinarian</th>
                    <th>Date & Time</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {appointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <td>{appointment.id}</td>

                      <td>
                        {getUser(appointment.userId)}
                      </td>

                      <td>
                        {getPetName(appointment.petId)}
                      </td>

                      <td>
                        {getVet(appointment.vetId)}
                      </td>

                      <td>
                        <strong>
                          {appointment.appointmentDate}
                        </strong>

                        <span className="admin-dashboard-time">
                          {appointment.appointmentTime}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`admin-dashboard-status ${appointment.status?.toLowerCase()}`}
                        >
                          {appointment.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="admin-dashboard-quick-summary">
            <div className="admin-dashboard-section-header">
              <div>
                <h2>Quick Overview</h2>
                <p>Clinic statistics</p>
              </div>
            </div>

            <div className="admin-dashboard-summary-item">
              <div className="admin-summary-icon">
                <FaUserMd />
              </div>

              <div>
                <span>Active Veterinarians</span>
                <strong>{vets.length}</strong>
              </div>
            </div>

            <div className="admin-dashboard-summary-item">
              <div className="admin-summary-icon">
                <FaPaw />
              </div>

              <div>
                <span>Registered Pets</span>
                <strong>{pets.length}</strong>
              </div>
            </div>

            <div className="admin-dashboard-summary-item">
              <div className="admin-summary-icon">
                <FaCheckCircle />
              </div>

              <div>
                <span>Completed Appointments</span>
                <strong>{completedAppointments.length}</strong>
              </div>
            </div>

            <div className="admin-dashboard-summary-item">
              <div className="admin-summary-icon">
                <FaUser />
              </div>

              <div>
                <span>New Users This Month</span>
                <strong>{newUsersThisMonth.length}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="admin-dashboard-bottom">
          <div className="admin-dashboard-bottom-card">
            <div>
              <h3>Manage Appointments</h3>
              <p>
                Review, confirm, or cancel appointment requests.
              </p>
            </div>

            <Link to="/admin/appointments">
              Manage Appointments
            </Link>
          </div>

          <div className="admin-dashboard-bottom-card">
            <div>
              <h3>Manage Veterinarians</h3>
              <p>
                View and update veterinarian information.
              </p>
            </div>

            <Link to="/admin/doctors">
              Manage Doctors
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}

export default AdminDashboard
