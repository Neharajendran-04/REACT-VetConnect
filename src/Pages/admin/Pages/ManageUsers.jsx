import { useEffect, useState } from 'react'
import {
  FaBell,
  FaSearch,
  FaEye,
  FaEdit,
  FaTrash,
  FaTimes
} from 'react-icons/fa'
import AdminNav from '../Components/AdminNav'
import {
  getUsersApi,
  getAllPetsApi,
  deleteUserApi,
  editUserApi
} from '../../../services/apiServices'
import './ManageUsers.css'

function ManageUsers() {
  const [users, setUsers] = useState([])
  const [pets, setPets] = useState([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [loading, setLoading] = useState(true)

  const [selectedUser, setSelectedUser] = useState(null)
  const [showViewModal, setShowViewModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)

  const [editForm, setEditForm] = useState({
    fullname: '',
    email: '',
    phone: '',
    status: 'Active'
  })

  const getUsersAndPets = async () => {
  try {
    setLoading(true)

    const [usersResponse, petsResponse] = await Promise.all([
      getUsersApi(),
      getAllPetsApi()
    ])

    setUsers(usersResponse.data)
    setPets(petsResponse.data)
  } catch (error) {
    console.error('Unable to load users and pets:', error)
    alert('Unable to load users')
  } finally {
    setLoading(false)
  }
}

  useEffect(() => {
    getUsersAndPets()
  }, [])

 const getPetCount = (user) => {
  return pets.filter(
    (pet) => pet.userId === user.id
  ).length
}

  const filteredUsers = users.filter((user) => {
    const fullname = user.fullname || ''
    const email = user.email || ''
    const status = user.status || 'Active'

    const matchesSearch =
      fullname.toLowerCase().includes(search.toLowerCase()) ||
      email.toLowerCase().includes(search.toLowerCase())

    const matchesStatus =
      statusFilter === 'All' || status === statusFilter

    return matchesSearch && matchesStatus
  })

  const activeUsers = users.filter(
    (user) => (user.status || 'Active') === 'Active'
  ).length

  const registeredPets = pets.length

  const handleView = (user) => {
    setSelectedUser(user)
    setShowViewModal(true)
  }

const handleEdit = (user) => {
  setSelectedUser(user)

  setEditForm({
    fullname: user.fullname || '',
    email: user.email || '',
    phone: user.phone || '',
    status: user.status || 'Active'
  })

  setShowEditModal(true)
}

const handleSaveEdit = async () => {
  if (!selectedUser) return

  try {
    await editUserApi(selectedUser.id, {
      fullname: editForm.fullname,
      email: editForm.email,
      phone: editForm.phone,
      status: editForm.status
    })

    await getUsersAndPets()

    setShowEditModal(false)
    setSelectedUser(null)
  } catch (error) {
    console.error('Unable to update user:', error)
    alert('Unable to update user')
  }
}

 const handleDelete = async (userId) => {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this user?'
  )

  if (!confirmDelete) return

  try {
    await deleteUserApi(userId)

    await getUsersAndPets()
  } catch (error) {
    console.error('Unable to delete user:', error)
    alert('Unable to delete user')
  }
}

  const closeViewModal = () => {
    setShowViewModal(false)
    setSelectedUser(null)
  }

  const closeEditModal = () => {
    setShowEditModal(false)
    setSelectedUser(null)
  }

  return (
    <div className="admin-users-layout">
      <AdminNav />

      <main className="admin-users-main">

        <header className="admin-users-header">
          <div>
            <h1>Manage Users</h1>
            <p>View and manage registered pet owners.</p>
          </div>

          <div className="admin-users-header-right">
            

            <div className="admin-users-admin-profile">
              <div className="admin-users-avatar">
                A
              </div>

              <div>
                <strong>Administrator</strong>
                <span>Admin</span>
              </div>
            </div>
          </div>
        </header>

        <section className="admin-users-stats">

          <div className="admin-users-stat-card">
            <span>Total Users</span>
            <h2>{users.length}</h2>
            <p>Registered pet owners</p>
          </div>

          <div className="admin-users-stat-card">
            <span>Active Users</span>
            <h2>{activeUsers}</h2>
            <p>Currently active accounts</p>
          </div>

          <div className="admin-users-stat-card">
            <span>Registered Pets</span>
            <h2>{registeredPets}</h2>
            <p>Pets belonging to users</p>
          </div>

        </section>

        <section className="admin-users-content">

          <div className="admin-users-section-header">
            <div>
              <h2>Pet Owner Directory</h2>
              <p>
                Manage user accounts and view their information.
              </p>
            </div>
          </div>

          <div className="admin-users-toolbar">

            <div className="admin-users-search">
              <FaSearch />

              <input
                type="text"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

          </div>

          <div className="admin-users-table-wrapper">

            <table className="admin-users-table">

              <thead>
                <tr>
                  <th>Pet Owner</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Date Joined</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {loading ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="admin-users-empty"
                    >
                      Loading users...
                    </td>
                  </tr>
                ) : filteredUsers.length === 0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="admin-users-empty"
                    >
                      No users found.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => {

                    const fullname =
                      user.fullname || 'Unknown User'

                    const status =
                      user.status || 'Active'

                    return (
                      <tr key={user.id}>

                        <td>
                          <div className="admin-users-user-cell">

                            <div className="admin-users-user-avatar">
                              {fullname
                                .charAt(0)
                                .toUpperCase()}
                            </div>

                            <strong>
                              {fullname}
                            </strong>

                          </div>
                        </td>

                        <td>
                          {user.email || '-'}
                        </td>

                        <td>
                          {user.phone || '-'}
                        </td>

                        <td>
                          {user.createdAt || '-'}
                        </td>

                        <td>
                          <span
                            className={`admin-users-status ${status.toLowerCase()}`}
                          >
                            {status}
                          </span>
                        </td>

                        <td>
                          <div className="admin-users-actions">

                            <button
                              type="button"
                              title="View user"
                              onClick={() =>
                                handleView(user)
                              }
                            >
                              <FaEye />
                            </button>

                            <button
                              type="button"
                              title="Edit user"
                              onClick={() =>
                                handleEdit(user)
                              }
                            >
                              <FaEdit />
                            </button>

                            <button
                              type="button"
                              className="delete"
                              title="Delete user"
                              onClick={() =>
                                handleDelete(user.id)
                              }
                            >
                              <FaTrash />
                            </button>

                          </div>
                        </td>

                      </tr>
                    )
                  })
                )}

              </tbody>

            </table>

          </div>

          <div className="admin-users-table-footer">
            Showing {filteredUsers.length} of {users.length} users
          </div>

        </section>

      </main>

      {showViewModal && selectedUser && (

        <div className="admin-users-modal-overlay">

          <div className="admin-users-modal">

            <div className="admin-users-modal-header">

              <h2>User Details</h2>

              <button
                type="button"
                onClick={closeViewModal}
              >
                <FaTimes />
              </button>

            </div>

            <div className="admin-users-modal-body">

              <div className="admin-users-modal-avatar">
                {(selectedUser.fullname || 'U')
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <h3>
                {selectedUser.fullname ||
                  'Unknown User'}
              </h3>

              <div className="admin-users-detail">
                <strong>Email</strong>
                <span>
                  {selectedUser.email || '-'}
                </span>
              </div>

              <div className="admin-users-detail">
                <strong>Phone</strong>
                <span>
                  {selectedUser.phone || '-'}
                </span>
              </div>

              <div className="admin-users-detail">
                <strong>Date Joined</strong>
                <span>
                  {selectedUser.createdAt || '-'}
                </span>
              </div>

              <div className="admin-users-detail">
                <strong>Status</strong>
                <span>
                  {selectedUser.status || 'Active'}
                </span>
              </div>

              <div className="admin-users-detail">
                <strong>Pets</strong>
                <span>
                  {getPetCount(selectedUser)}
                </span>
              </div>

            </div>

          </div>

        </div>

      )}

      {showEditModal && selectedUser && (

        <div className="admin-users-modal-overlay">

          <div className="admin-users-modal">

            <div className="admin-users-modal-header">

              <h2>Edit User</h2>

              <button
                type="button"
                onClick={closeEditModal}
              >
                <FaTimes />
              </button>

            </div>

            <div className="admin-users-modal-body">

              <label>
                Full Name

                <input
                  type="text"
                  value={editForm.fullname}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      fullname: e.target.value
                    })
                  }
                />
              </label>

              <label>
                Email

                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      email: e.target.value
                    })
                  }
                />
              </label>

              <label>
                Phone

                <input
                  type="text"
                  value={editForm.phone}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      phone: e.target.value
                    })
                  }
                />
              </label>

              <label>
                Status

                <select
                  value={editForm.status}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      status: e.target.value
                    })
                  }
                >
                  <option value="Active">
                    Active
                  </option>

                  <option value="Inactive">
                    Inactive
                  </option>
                </select>
              </label>

              <div className="admin-users-modal-buttons">

                <button
                  type="button"
                  className="admin-users-cancel-btn"
                  onClick={closeEditModal}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="admin-users-save-btn"
                  onClick={handleSaveEdit}
                >
                  Save Changes
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  )
}

export default ManageUsers