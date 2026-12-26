import { useEffect, useState } from "react";
import { FaPaw, FaSearch } from "react-icons/fa";
import Swal from "sweetalert2";

import "./ManageAppointments.css";
import AdminNav from "../Components/AdminNav";
import {
  getAppointmentApi,
  getVetsApi,
  getUsersApi,
  getAllPetsApi,
  editAppointmentApi
} from "../../../services/apiServices";

const STATUSES = ["Pending", "Confirmed", "Completed", "Cancelled"];

function ManageAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [users, setUsers] = useState([]);
  const [pets, setPets] = useState([]);
  const [vets, setVets] = useState([]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const load = async (request, save, label) => {
    try {
      const response = await request();
      save(response.data);
    } catch (error) {
      console.error(`Unable to load ${label}:`, error);
      Swal.fire({ icon: "error", title: `Unable to load ${label}` });
    }
  };

  useEffect(() => {
    Promise.all([
      load(getAppointmentApi, setAppointments, "appointments"),
      load(getUsersApi, setUsers, "users"),
      load(getAllPetsApi, setPets, "pets"),
      load(getVetsApi, setVets, "veterinarians")
    ]).then(() => setLoading(false));
  }, []);

  const findById = (list, id) =>
    list.find((item) => String(item.id) === String(id));

  const updateStatus = async (id, status) => {
    if (status === "Cancelled") {
      const result = await Swal.fire({
        icon: "warning",
        title: "Cancel this appointment?",
        showCancelButton: true,
        confirmButtonText: "Cancel appointment",
        cancelButtonText: "Keep it",
        confirmButtonColor: "#b53d4b"
      });
      if (!result.isConfirmed) return;
    }

    setBusyId(id);
    try {
      await editAppointmentApi(id, { status });
      await load(getAppointmentApi, setAppointments, "appointments");
    } catch (error) {
      Swal.fire({ icon: "error", title: "Unable to update appointment" });
    } finally {
      setBusyId(null);
    }
  };

  const countBy = (status) =>
    status === "All"
      ? appointments.length
      : appointments.filter((item) => item.status === status).length;

  const term = search.trim().toLowerCase();

  // Pending requests first, then newest visit date
  const filtered = appointments
    .filter((item) => {
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;
      const matchesSearch = [
        findById(users, item.userId)?.fullname,
        findById(pets, item.petId)?.name,
        findById(vets, item.vetId)?.name
      ].some((value) => (value || "").toLowerCase().includes(term));

      return matchesStatus && matchesSearch;
    })
    .sort(
      (a, b) =>
        (b.status === "Pending") - (a.status === "Pending") ||
        new Date(b.appointmentDate) - new Date(a.appointmentDate)
    );

  return (
    <div className="manage-appointments">
      <AdminNav />

      <main className="appointments-main">
        <header className="ma-hero">
          <h1>Manage Appointments</h1>
          <p>
            {countBy("Pending")} waiting for your approval.
          </p>
        </header>

        <section className="ma-tabs">
          {["All", ...STATUSES].map((status) => (
            <button
              type="button"
              key={status}
              className={`ma-tab ${status.toLowerCase()} ${statusFilter === status ? "active" : ""}`}
              onClick={() => setStatusFilter(status)}
            >
              <strong>{countBy(status)}</strong>
              {status}
            </button>
          ))}
        </section>

        <section className="ma-card">
          <div className="ma-search">
            <FaSearch />
            <input
              type="text"
              aria-label="Search appointments"
              placeholder="Search owner, pet or veterinarian"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="ma-table-wrapper">
            <table className="ma-table">
              <thead>
                <tr>
                  <th>Pet</th>
                  <th>Veterinarian</th>
                  <th>Date & time</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {!loading && filtered.map((item) => {
                  const pet = findById(pets, item.petId);
                  const busy = busyId === item.id;

                  return (
                    <tr key={item.id}>
                      <td>
                        <div className="ma-pet">
                          {pet?.image ? <img src={pet.image} alt="" /> : <FaPaw />}
                          <div>
                            <b>{pet?.name || "Unknown Pet"}</b>
                            <small>
                              {findById(users, item.userId)?.fullname || "Unknown User"}
                            </small>
                          </div>
                        </div>
                      </td>
                      <td>{findById(vets, item.vetId)?.name || "Unknown Veterinarian"}</td>
                      <td>
                        {item.appointmentDate}
                        <small>{item.appointmentTime}</small>
                      </td>
                      <td>{item.appointmentType}</td>
                      <td>
                        <span className={`ma-status ${item.status?.toLowerCase()}`}>
                          {item.status}
                        </span>
                      </td>
                      <td>
                        <div className="ma-actions">
                          {item.status === "Pending" && (
                            <>
                              <button disabled={busy} onClick={() => updateStatus(item.id, "Confirmed")}>
                                Confirm
                              </button>
                              <button className="danger" disabled={busy} onClick={() => updateStatus(item.id, "Cancelled")}>
                                Cancel
                              </button>
                            </>
                          )}
                          {item.status === "Confirmed" && (
                            <button disabled={busy} onClick={() => updateStatus(item.id, "Completed")}>
                              Mark completed
                            </button>
                          )}
                          {(item.status === "Completed" || item.status === "Cancelled") && (
                            <small>No actions</small>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {(loading || filtered.length === 0) && (
                  <tr>
                    <td colSpan="6" className="ma-empty">
                      {loading ? "Loading appointments..." : "No appointments found."}
                    </td>
                  </tr>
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
