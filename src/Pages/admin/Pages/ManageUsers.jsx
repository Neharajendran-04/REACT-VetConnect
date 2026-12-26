import { useEffect, useState } from 'react'
import { FaSearch, FaEye, FaEdit, FaTrash, FaTimes, FaPaw } from 'react-icons/fa'
import Swal from 'sweetalert2'

import AdminNav from '../Components/AdminNav'
import {
  getUsersApi,
  getAllPetsApi,
  deleteUserApi,
  editUserApi
} from '../../../services/apiServices'
import './ManageUsers.css'

const FILTERS = ['All', 'Active', 'Inactive']

const notify = (icon, title) =>
  Swal.fire({ icon, title, confirmButtonColor: '#087f70' })

function ManageUsers() {
  const [users, setUsers] = useState([])
  const [pets, setPets] = useState([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [viewUser, setViewUser] = useState(null)
  const [editForm, setEditForm] = useState(null)

  const getUsersAndPets = async () => {
    try {
      const [usersResponse, petsResponse] = await Promise.all([
        getUsersApi(),
        getAllPetsApi()
      ])
      setUsers(usersResponse.data)
      setPets(petsResponse.data)
    } catch (error) {
      console.error('Unable to load users and pets:', error)
      notify('error', 'Unable to load users')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getUsersAndPets()
  }, [])

  const petsOf = user => pets.filter(pet => String(pet.userId) === String(user.id))
  const statusOf = user => user.status || 'Active'
  const initial = user => (user.fullname || 'U').charAt(0).toUpperCase()

  const countBy = status =>
    status === 'All' ? users.length : users.filter(u => statusOf(u) === status).length

  const term = search.trim().toLowerCase()

  const filtered = users.filter(
    user =>
      (statusFilter === 'All' || statusOf(user) === statusFilter) &&
      [user.fullname, user.email].some(v => (v || '').toLowerCase().includes(term))
  )

  const openEdit = user =>
    setEditForm({
      id: user.id,
      fullname: user.fullname || '',
      email: user.email || '',
      phone: user.phone || '',
      status: statusOf(user)
    })

  const handleChange = e =>
    setEditForm({ ...editForm, [e.target.name]: e.target.value })

  const saveUser = async e => {
    e.preventDefault()
    const { id, ...data } = editForm

    setSaving(true)
    try {
      await editUserApi(id, data)
      await getUsersAndPets()
      setEditForm(null)
      notify('success', 'User updated')
    } catch (error) {
      console.error('Unable to update user:', error)
      notify('error', 'Unable to update user')
    } finally {
      setSaving(false)
    }
  }

  const deleteUser = async user => {
    const result = await Swal.fire({
      icon: 'warning',
      title: `Delete ${user.fullname || 'this user'}?`,
      text: 'This cannot be undone.',
      showCancelButton: true,
      confirmButtonText: 'Delete',
      confirmButtonColor: '#b53d4b'
    })
    if (!result.isConfirmed) return

    try {
      await deleteUserApi(user.id)
      await getUsersAndPets()
    } catch (error) {
      console.error('Unable to delete user:', error)
      notify('error', 'Unable to delete user')
    }
  }

  return (
    <div className="admin-users-layout">
      <AdminNav />

      <main className="admin-users-main">
        <header className="mu-hero">
          <h1>Manage Users</h1>
          <p>{users.length} pet owners and {pets.length} registered pets</p>
        </header>

        <div className="mu-toolbar">
          <div className="mu-chips">
            {FILTERS.map(status => (
              <button
                type="button"
                key={status}
                className={statusFilter === status ? 'active' : ''}
                onClick={() => setStatusFilter(status)}
              >
                {status} ({countBy(status)})
              </button>
            ))}
          </div>

          <div className="mu-search">
            <FaSearch />
            <input
              type="text"
              aria-label="Search users"
              placeholder="Search by name or email"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading && <p>Loading users...</p>}
        {!loading && filtered.length === 0 && <p>No users found.</p>}

        <div className="mu-grid">
          {filtered.map(user => (
            <article className="mu-card" key={user.id}>
              <span className={`mu-status ${statusOf(user).toLowerCase()}`}>
                {statusOf(user)}
              </span>
              <div className="mu-avatar">{initial(user)}</div>
              <h2>{user.fullname || 'Unknown User'}</h2>
              <p>{user.email || '-'}</p>
              <p>{user.phone || '-'}</p>

              <div className="mu-pets">
                {petsOf(user).slice(0, 4).map(pet => (
                  <span key={pet.id} title={pet.name}>
                    <FaPaw />
                    {pet.image && <img src={pet.image} alt={pet.name} />}
                  </span>
                ))}
                <small>
                  {petsOf(user).length} {petsOf(user).length === 1 ? 'pet' : 'pets'}
                </small>
              </div>

              <div className="mu-actions">
                <button type="button" onClick={() => setViewUser(user)}>
                  <FaEye /> View
                </button>
                <button type="button" onClick={() => openEdit(user)}>
                  <FaEdit /> Edit
                </button>
                <button
                  type="button"
                  className="danger"
                  aria-label="Delete user"
                  onClick={() => deleteUser(user)}
                >
                  <FaTrash />
                </button>
              </div>
            </article>
          ))}
        </div>
      </main>

      {viewUser && (
        <div className="mu-overlay">
          <div className="mu-modal">
            <div className="mu-modal-header">
              <h2>User details</h2>
              <button type="button" aria-label="Close" onClick={() => setViewUser(null)}>
                <FaTimes />
              </button>
            </div>
            <dl>
              {[
                ['Name', viewUser.fullname],
                ['Email', viewUser.email],
                ['Phone', viewUser.phone],
                ['Date joined', viewUser.createdAt],
                ['Status', statusOf(viewUser)],
                ['Pets', petsOf(viewUser).map(p => p.name).join(', ')]
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value || '-'}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}

      {editForm && (
        <div className="mu-overlay">
          <form className="mu-modal" onSubmit={saveUser}>
            <div className="mu-modal-header">
              <h2>Edit user</h2>
              <button type="button" aria-label="Close" onClick={() => setEditForm(null)}>
                <FaTimes />
              </button>
            </div>

            <label>
              Full name
              <input name="fullname" value={editForm.fullname} onChange={handleChange} required />
            </label>
            <label>
              Email
              <input type="email" name="email" value={editForm.email} onChange={handleChange} required />
            </label>
            <label>
              Phone
              <input name="phone" value={editForm.phone} onChange={handleChange} />
            </label>
            <label>
              Status
              <select name="status" value={editForm.status} onChange={handleChange}>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </label>

            <button type="submit" className="mu-save" disabled={saving}>
              {saving ? 'Saving...' : 'Save changes'}
            </button>
          </form>
        </div>
      )}
    </div>
  )
}

export default ManageUsers
