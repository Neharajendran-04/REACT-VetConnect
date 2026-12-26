
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaCalendarAlt,
  FaUserMd,
  FaUsers,
  FaPaw,
  FaClock,
  FaArrowRight,
  FaChartLine
} from 'react-icons/fa'
import './AdminDashboard.css'
import AdminNav from '../Components/AdminNav'
import {
  getAllPetsApi,
  getAppointmentApi,
  getUsersApi,
  getVetsApi
} from '../../../services/apiServices'

const STATUSES = [
  ['Pending', '#e9a23b'],
  ['Confirmed', '#4779c7'],
  ['Completed', '#087f70'],
  ['Cancelled', '#d65d6a']
]

function AdminDashboard() {
  const [appointments, setAppointments] = useState([])
  const [vets, setVets] = useState([])
  const [users, setUsers] = useState([])
  const [pets, setPets] = useState([])

  useEffect(() => {
    const loadDashboard = async () => {
      const requests = [
        [getAppointmentApi, setAppointments, 'appointments'],
        [getVetsApi, setVets, 'veterinarians'],
        [getUsersApi, setUsers, 'users'],
        [getAllPetsApi, setPets, 'pets']
      ]

      await Promise.all(
        requests.map(async ([request, save, label]) => {
          try {
            const response = await request()
            save(Array.isArray(response.data) ? response.data : [])
          } catch (error) {
            console.error(`Failed to fetch ${label}:`, error)
          }
        })
      )
    }

    loadDashboard()
  }, [])

  const findById = (list, id) =>
    list.find(item => String(item.id) === String(id))

  const countBy = status =>
    appointments.filter(item => item.status === status).length

  const pending = countBy('Pending')

  const now = new Date()

  const newUsers = users.filter(user => {
    if (!user.createdAt) return false

    const created = new Date(user.createdAt)

    return (
      !Number.isNaN(created.getTime()) &&
      created.getMonth() === now.getMonth() &&
      created.getFullYear() === now.getFullYear()
    )
  }).length

  const total = STATUSES.reduce(
    (sum, [status]) => sum + countBy(status),
    0
  )

  let start = 0

  const slices = STATUSES.map(([status, color]) => {
    const end = start + (total ? (countBy(status) / total) * 100 : 0)
    const slice = `${color} ${start}% ${end}%`
    start = end
    return slice
  })

  const ring = total
    ? `conic-gradient(${slices.join(', ')})`
    : '#e8f0ed'

  const workload = vets
    .map(vet => ({
      id: vet.id,
      name: vet.name,
      count: appointments.filter(
        item => String(item.vetId) === String(vet.id)
      ).length
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)

  const busiest = Math.max(1, ...workload.map(vet => vet.count))

  const latest = [...appointments]
    .sort((a, b) => {
      const dateA = new Date(
        `${a.appointmentDate || ''} ${a.appointmentTime || ''}`
      )
      const dateB = new Date(
        `${b.appointmentDate || ''} ${b.appointmentTime || ''}`
      )

      return dateB - dateA
    })
    .slice(0, 6)

  const stats = [
    {
      label: 'Appointments',
      value: appointments.length,
      note: 'Total bookings',
      icon: <FaCalendarAlt />,
      tone: 'dark'
    },
    {
      label: 'Veterinarians',
      value: vets.length,
      note: 'Registered professionals',
      icon: <FaUserMd />,
      tone: 'blue'
    },
    {
      label: 'Pet owners',
      value: users.length,
      note: `${newUsers} new this month`,
      icon: <FaUsers />,
      tone: 'purple'
    },
    {
      label: 'Pets',
      value: pets.length,
      note: 'Registered pets',
      icon: <FaPaw />,
      tone: 'gold'
    }
  ]

  return (
    <div className="admin-dashboard">
      <AdminNav />

      <main className="admin-dashboard-main">

        <header className="ad-hero">
          <div className="ad-hero-content">
            <span className="ad-eyebrow">
              <span className="ad-eyebrow-dot" />
              VETCONNECT ADMINISTRATION
            </span>

            <h1>Admin Dashboard</h1>

            <p>
              Here's what's happening at VetConnect.
              Manage your clinic activity from one place.
            </p>
          </div>

          <div className="ad-hero-decoration">
            <div className="ad-hero-paw">
              <FaPaw />
            </div>
            <span className="ad-hero-circle ad-circle-one" />
            <span className="ad-hero-circle ad-circle-two" />
          </div>

          <Link to="/admin/appointments" className="ad-pending">
            <span className="ad-pending-icon">
              <FaClock />
            </span>

            <span>
              <strong>{pending}</strong>
              pending approval
            </span>

            <FaArrowRight className="ad-pending-arrow" />
          </Link>
        </header>

        <section className="ad-section">
          <div className="ad-section-heading">
            <div>
              <span className="ad-section-eyebrow">OVERVIEW</span>
              <h2>Clinic at a glance</h2>
            </div>
            <span className="ad-live-label">
              <i />
              Live overview
            </span>
          </div>

          <div className="ad-stats">
            {stats.map((stat, index) => (
              <div className={`ad-stat ${stat.tone}`} key={stat.label}>
                <div className="ad-stat-top">
                  <div className="ad-stat-icon">{stat.icon}</div>
                  <span className="ad-stat-index">
                    0{index + 1}
                  </span>
                </div>

                <span className="ad-stat-label">{stat.label}</span>
                <strong className="ad-stat-value">{stat.value}</strong>
                <small>{stat.note}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="ad-section">
          <div className="ad-section-heading">
            <div>
              <span className="ad-section-eyebrow">PERFORMANCE</span>
              <h2>Clinic insights</h2>
            </div>
            <div className="ad-insight-icon">
              <FaChartLine />
            </div>
          </div>

          <div className="ad-charts">
            <div className="ad-card ad-chart-card">
              <div className="ad-card-heading">
                <div>
                  <h3>Appointment status</h3>
                  <p>Breakdown of all clinic bookings</p>
                </div>
                <span className="ad-card-icon">
                  <FaCalendarAlt />
                </span>
              </div>

              <div className="ad-ring-row">
                <div className="ad-ring" style={{ background: ring }}>
                  <span>
                    <strong>{total}</strong>
                    <small>Total</small>
                  </span>
                </div>

                <ul className="ad-legend">
                  {STATUSES.map(([status, color]) => (
                    <li key={status}>
                      <span
                        className="ad-legend-dot"
                        style={{ background: color }}
                      />
                      <span>{status}</span>
                      <b>{countBy(status)}</b>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="ad-card ad-workload-card">
              <div className="ad-card-heading">
                <div>
                  <h3>Busiest veterinarians</h3>
                  <p>Appointments handled by each veterinarian</p>
                </div>
                <span className="ad-card-icon">
                  <FaUserMd />
                </span>
              </div>

              {workload.length > 0 ? (
                <div className="ad-workload-list">
                  {workload.map((vet, index) => (
                    <div className="ad-bar" key={vet.id}>
                      <div className="ad-bar-info">
                        <span>{vet.name}</span>
                        <b>{vet.count}</b>
                      </div>

                      <div className="ad-bar-track">
                        <i
                          style={{
                            width: `${(vet.count / busiest) * 100}%`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="ad-chart-empty">
                  <FaUserMd />
                  <p>No veterinarian data available yet.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="ad-card ad-latest-card">
          <div className="ad-card-heading ad-latest-heading">
            <div>
              <span className="ad-section-eyebrow">RECENT ACTIVITY</span>
              <h3>Latest appointments</h3>
              <p>Stay up to date with recent veterinary visits.</p>
            </div>

            <Link to="/admin/appointments" className="ad-view-all">
              View all
              <FaArrowRight />
            </Link>
          </div>

          <div className="ad-table-wrapper">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Pet</th>
                  <th>Owner</th>
                  <th>Veterinarian</th>
                  <th>Date & time</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {latest.map(item => {
                  const pet = findById(pets, item.petId)
                  const owner = findById(users, item.userId)
                  const vet = findById(vets, item.vetId)

                  return (
                    <tr key={item.id}>
                      <td>
                        <div className="ad-pet">
                          <div className="ad-pet-image">
                            {pet?.image ? (
                              <img src={pet.image} alt={pet.name || 'Pet'} />
                            ) : (
                              <FaPaw />
                            )}
                          </div>
                          <b>{pet?.name || 'Unknown Pet'}</b>
                        </div>
                      </td>

                      <td>{owner?.fullname || owner?.name || 'Unknown User'}</td>

                      <td>{vet?.name || 'Unknown Veterinarian'}</td>

                      <td>
                        <span className="ad-date">
                          {item.appointmentDate || 'Not available'}
                        </span>
                        <small>{item.appointmentTime || ''}</small>
                      </td>

                      <td>
                        <span className={`ad-status ${item.status?.toLowerCase() || ''}`}>
                          {item.status || 'Unknown'}
                        </span>
                      </td>
                    </tr>
                  )
                })}

                {latest.length === 0 && (
                  <tr>
                    <td colSpan="5" className="ad-empty">
                      <FaCalendarAlt />
                      <strong>No appointments yet</strong>
                      <span>New bookings will appear here.</span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="ad-section ad-quick-section">
          <div className="ad-section-heading">
            <div>
              <span className="ad-section-eyebrow">QUICK ACCESS</span>
              <h2>Manage your clinic</h2>
            </div>
          </div>

          <div className="ad-actions">
            <Link to="/admin/appointments" className="ad-action-card">
              <span className="ad-action-icon">
                <FaCalendarAlt />
              </span>
              <span className="ad-action-text">
                <b>Manage appointments</b>
                <small>Review, confirm or cancel requests</small>
              </span>
              <FaArrowRight className="ad-action-arrow" />
            </Link>

            <Link to="/admin/doctors" className="ad-action-card">
              <span className="ad-action-icon">
                <FaUserMd />
              </span>
              <span className="ad-action-text">
                <b>Manage veterinarians</b>
                <small>View and update veterinarian details</small>
              </span>
              <FaArrowRight className="ad-action-arrow" />
            </Link>
          </div>
        </section>

      </main>
    </div>
  )
}

export default AdminDashboard
