import { useEffect, useState } from "react";
import "./ManageAppointments.css";
import AdminNav from "../Components/AdminNav";
import {
  getAppointmentApi,
  getVetsApi,
  getUsersApi,
  getAllPetsApi,
  editAppointmentApi
} from "../../../services/apiServices";

function ManageAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [users, setUsers] = useState([]);
  const [pets, setPets] = useState([]);
  const [vets, setVets] = useState([]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  const getAppointments = async () => {
    try {
      const response = await getAppointmentApi();
      setAppointments(response.data);
    } catch (error) {
      alert("Unable to load appointments");
    }
  };

  const getUsers = async () => {
    try {
      const response = await getUsersApi();
      setUsers(response.data);
    } catch (error) {
      alert("Unable to load users");
    }
  };

  const getPets = async () => {
    try {
      const response = await getAllPetsApi();
      setPets(response.data);
    } catch (error) {
      alert("Unable to load pets");
    }
  };

  const getVets = async () => {
    try {
      const response = await getVetsApi();
      setVets(response.data);
    } catch (error) {
      alert("Unable to load veterinarians");
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      await Promise.all([
        getAppointments(),
        getUsers(),
        getPets(),
        getVets()
      ]);

      setLoading(false);
    };

    loadData();
  }, []);

  const getUserName = (userId) => {
    const user = users.find(
      (user) => String(user.id) === String(userId)
    );

    return user?.fullname || "Unknown User";
  };

  const getPet = (petId) => {
    const pet = pets.find(
      (pet) => String(pet.id) === String(petId)
    );

    return pet;
  };

  const getPetName = (petId) => {
    const pet = getPet(petId);

    return pet?.name || "Unknown Pet";
  };

  const getPetType = (petId) => {
    const pet = getPet(petId);

    return pet?.breed || pet?.species || "Pet";
  };

  const getVetName = (vetId) => {
    const vet = vets.find(
      (vet) => String(vet.id) === String(vetId)
    );

    return vet?.name || "Unknown Veterinarian";
  };

  const updateStatus = async (appointmentId, newStatus) => {
    try {
      await editAppointmentApi(appointmentId, {
        status: newStatus
      });

      await getAppointments();
    } catch (error) {
      alert("Unable to update appointment");
    }
  };

  const filteredAppointments = appointments.filter((appointment) => {
    const searchText = search.toLowerCase();

    const owner = getUserName(appointment.userId).toLowerCase();
    const pet = getPetName(appointment.petId).toLowerCase();
    const vet = getVetName(appointment.vetId).toLowerCase();

    const matchesSearch =
      owner.includes(searchText) ||
      pet.includes(searchText) ||
      vet.includes(searchText);

    const matchesStatus =
      statusFilter === "All" ||
      appointment.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalAppointments = appointments.length;

  const pendingAppointments = appointments.filter(
    (appointment) => appointment.status === "Pending"
  ).length;

  const confirmedAppointments = appointments.filter(
    (appointment) => appointment.status === "Confirmed"
  ).length;

  const completedAppointments = appointments.filter(
    (appointment) => appointment.status === "Completed"
  ).length;

  return (
    <div className="manage-appointments">

      <AdminNav />

      <main className="appointments-main">

        <header className="appointments-header">

          <div>
            <h1>Manage Appointments</h1>
            <p>
              Review and manage veterinary appointments.
            </p>
          </div>

          <div className="admin-doctors-admin-profile">

            <div className="admin-doctors-avatar">
              A
            </div>

            <div>
              <strong>Administrator</strong>
              <span>Admin</span>
            </div>

          </div>

        </header>

        <section className="appointment-stats">

          <div className="appointment-stat-card">
            <span>Total Appointments</span>
            <h2>{totalAppointments}</h2>
          </div>

          <div className="appointment-stat-card">
            <span>Pending</span>
            <h2>{pendingAppointments}</h2>
          </div>

          <div className="appointment-stat-card">
            <span>Confirmed</span>
            <h2>{confirmedAppointments}</h2>
          </div>

          <div className="appointment-stat-card">
            <span>Completed</span>
            <h2>{completedAppointments}</h2>
          </div>

        </section>

        <section className="appointments-content">

          <div className="appointments-section-heading">

            <div>
              <h2>Appointment List</h2>
              <p>
                View and update appointment details.
              </p>
            </div>

          </div>

          <div className="appointments-filters">

            <input
              type="text"
              placeholder="Search owner, pet, or veterinarian..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
            >
              <option value="All">
                All Statuses
              </option>

              <option value="Pending">
                Pending
              </option>

              <option value="Confirmed">
                Confirmed
              </option>

              <option value="Completed">
                Completed
              </option>

              <option value="Cancelled">
                Cancelled
              </option>

            </select>

          </div>

          <div className="appointments-table-wrapper">

            <table className="appointments-table">

              <thead>
                <tr>
                  <th>Pet Owner</th>
                  <th>Pet</th>
                  <th>Veterinarian</th>
                  <th>Date & Time</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {loading ? (

                  <tr>
                    <td
                      colSpan="7"
                      className="appointments-empty"
                    >
                      Loading appointments...
                    </td>
                  </tr>

                ) : filteredAppointments.length === 0 ? (

                  <tr>
                    <td
                      colSpan="7"
                      className="appointments-empty"
                    >
                      No appointments found.
                    </td>
                  </tr>

                ) : (

                  filteredAppointments.map((appointment) => (

                    <tr key={appointment.id}>

                      <td>
                        <strong>
                          {getUserName(
                            appointment.userId
                          )}
                        </strong>
                      </td>

                      <td>

                        <strong>
                          {getPetName(
                            appointment.petId
                          )}
                        </strong>

                        <span className="appointment-subtext">
                          {getPetType(
                            appointment.petId
                          )}
                        </span>

                      </td>

                      <td>
                        {getVetName(
                          appointment.vetId
                        )}
                      </td>

                      <td>

                        <strong>
                          {appointment.appointmentDate}
                        </strong>

                        <span className="appointment-subtext">
                          {appointment.appointmentTime}
                        </span>

                      </td>

                      <td>
                        {appointment.appointmentType}
                      </td>

                      <td>

                        <span
                          className={`appointment-status ${appointment.status?.toLowerCase()}`}
                        >
                          {appointment.status}
                        </span>

                      </td>

                      <td>

                        <div className="appointment-actions">

                          {appointment.status === "Pending" && (

                            <select
                              value={appointment.status}
                              onChange={(event) =>
                                updateStatus(
                                  appointment.id,
                                  event.target.value
                                )
                              }
                              className="appointment-status-select"
                            >
                              <option value="Pending">
                                Pending
                              </option>

                              <option value="Confirmed">
                                Confirmed
                              </option>

                              <option value="Cancelled">
                                Cancelled
                              </option>

                            </select>

                          )}

                          {appointment.status === "Confirmed" && (

                            <select
                              value={appointment.status}
                              onChange={(event) =>
                                updateStatus(
                                  appointment.id,
                                  event.target.value
                                )
                              }
                              className="appointment-status-select"
                            >
                              <option value="Confirmed">
                                Confirmed
                              </option>

                              <option value="Completed">
                                Completed
                              </option>

                            </select>

                          )}

                          {(appointment.status === "Completed" ||
                            appointment.status === "Cancelled") && (

                            <span className="no-action">
                              No actions
                            </span>

                          )}

                        </div>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </section>

      </main>

    </div>
  );
}

export default ManageAppointments;