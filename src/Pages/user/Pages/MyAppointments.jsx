import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPaw, FaUserMd, FaSearch, FaCalendarCheck, FaClock,
  FaCheckCircle, FaTimesCircle, FaEllipsisH,
} from "react-icons/fa";
import Swal from "sweetalert2";

import "./MyAppointments.css";
import DashboardSidebar from "../../../Components/DashboardSidebar";
import {
  cancelAppointmentApi,
  editAppointmentApi,
  getAppointmentApi,
  getPetsApi,
  getVetsApi,
} from "../../../services/apiServices";

import ViewAppointmentModal from "../Components/ViewAppointmentModal";
import EditAppointmentModal from "../Components/EditAppointmentModal";
import CancelAppointmentModal from "../Components/CancelAppointmentModal";

const TABS = [["", "All"], ["1", "Upcoming"], ["2", "Completed"], ["3", "Cancelled"]];
const PER_PAGE = 4;

const isOpen = (item) =>
  item.status === "Pending" || item.status === "Confirmed";

const notify = (icon, title, text) =>
  Swal.fire({
    icon,
    title,
    text,
    confirmButtonColor: icon === "success" ? "#087f70" : "#dc3545",
  });

function MyAppointments() {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser") || "null");
  const menuRef = useRef(null);

  const [appointments, setAppointments] = useState([]);
  const [pets, setPets] = useState([]);
  const [vets, setVets] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [tab, setTab] = useState("");
  const [search, setSearch] = useState("");
  const [openMenu, setOpenMenu] = useState(null);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [editAppointment, setEditAppointment] = useState(null);
  const [cancelAppointment, setCancelAppointment] = useState(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getAppointmentData = async () => {
    try {
      const appointmentResponse = await getAppointmentApi();
      const petResponse = await getPetsApi(loggedInUser.id);
      const vetResponse = await getVetsApi();
      setAppointments(appointmentResponse.data);
      setPets(petResponse.data);
      setVets(vetResponse.data);
    } catch (error) {
      alert("Something went wrong!");
    }
  };

  useEffect(() => {
    if (loggedInUser) getAppointmentData();
  }, []);

  const getPetName = (petId) =>
    pets.find((pet) => String(pet.id) === String(petId))?.name || "Unknown Pet";

  const getVet = (vetId) =>
    vets.find((vet) => String(vet.id) === String(vetId));

  // Today's appointments count as upcoming
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const userAppointments = appointments.filter(
    (item) => item.userId === loggedInUser?.id
  );
  const upcoming = userAppointments.filter(
    (item) => isOpen(item) && new Date(item.appointmentDate) >= today
  );
  const completed = userAppointments.filter((item) => item.status === "Completed");
  const cancelled = userAppointments.filter((item) => item.status === "Cancelled");

  const byTab = { "": userAppointments, 1: upcoming, 2: completed, 3: cancelled };
  const term = search.trim().toLowerCase();

  const filtered = byTab[tab].filter((item) => {
    const vet = getVet(item.vetId);
    return [
      vet?.name,
      vet?.clinic,
      getPetName(item.petId),
      item.appointmentDate,
      item.status,
    ].some((value) => value?.toLowerCase().includes(term));
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const startIndex = (currentPage - 1) * PER_PAGE;
  const rows = filtered.slice(startIndex, startIndex + PER_PAGE);

  const editAppointmentData = async () => {
    const { petId, appointmentDate, appointmentTime, appointmentType, reason } =
      editAppointment;
    try {
      await editAppointmentApi(editAppointment.id, {
        petId, appointmentDate, appointmentTime, appointmentType, reason,
      });
      notify("success", "Appointment Updated!", "Your appointment has been updated successfully.");
      setEditAppointment(null);
      getAppointmentData();
    } catch (error) {
      notify("error", "Update Failed", "Something went wrong. Please try again.");
    }
  };

  const cancelAppointmentData = async () => {
    try {
      await cancelAppointmentApi(cancelAppointment.id, { status: "Cancelled" });
      notify("success", "Appointment Cancelled!", "Your appointment has been cancelled successfully.");
      setCancelAppointment(null);
      getAppointmentData();
    } catch (error) {
      notify("error", "Cancellation Failed", "Something went wrong. Please try again.");
    }
  };

  const choose = (setter, item) => {
    setter(item);
    setOpenMenu(null);
  };

  const summary = [
    ["Total Appointments", userAppointments.length, <FaCalendarCheck />, "total-card"],
    ["Upcoming", upcoming.length, <FaClock />, "upcoming-card"],
    ["Completed", completed.length, <FaCheckCircle />, "completed-card"],
    ["Cancelled", cancelled.length, <FaTimesCircle />, "cancelled-card"],
  ];

  return (
    <div className="vc-appointments-page">
      <DashboardSidebar />

      <main className="vc-appointments-main">
        <header className="vc-appointments-header">
          <h1>My Appointments</h1>
          <p>Keep track of your pet's veterinary visits.</p>
        </header>

        <section className="vc-appointments-summary">
          {summary.map(([label, value, icon, style]) => (
            <div className={`vc-appointment-summary-card ${style}`} key={label}>
              <div className="vc-summary-icon">{icon}</div>
              <div>
                <p>{label}</p>
                <h2>{value}</h2>
              </div>
            </div>
          ))}
        </section>

        <section className="vc-appointments-content">
          <div className="vc-appointments-section-header">
            <div>
              <h2>Appointment History</h2>
              <p>View and manage your veterinary appointments.</p>
            </div>
            <Link to="/user/appointments/book" className="vc-appointments-book-btn">
              + Book Appointment
            </Link>
          </div>

          <div className="vc-appointments-toolbar">
            <div className="vc-appointments-tabs">
              {TABS.map(([value, label]) => (
                <button
                  key={label}
                  className={tab === value ? "active" : ""}
                  onClick={() => {
                    setTab(value);
                    setCurrentPage(1);
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="vc-appointments-search">
              <FaSearch />
              <input
                type="text"
                placeholder="Search appointments..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>
          </div>

          <div className="vc-appointments-table-wrapper">
            <table className="vc-appointments-table">
              <thead>
                <tr>
                  <th>Veterinarian</th>
                  <th>Pet</th>
                  <th>Date & Time</th>
                  <th>Clinic</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((item) => {
                  const vet = getVet(item.vetId);
                  return (
                    <tr key={item.id}>
                      <td>
                        <div className="vc-appointment-doctor">
                          <div className="vc-appointment-doctor-avatar"><FaUserMd /></div>
                          <div>
                            <strong>{vet?.name || "Unknown Vet"}</strong>
                            <span>{vet?.specialty || "Veterinarian"}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="vc-appointment-pet">
                          <FaPaw />
                          {getPetName(item.petId)}
                        </span>
                      </td>
                      <td>
                        <strong className="vc-appointment-date">{item.appointmentDate}</strong>
                        <span className="vc-appointment-time">{item.appointmentTime}</span>
                      </td>
                      <td>{vet?.clinic || "Not available"}</td>
                      <td>
                        <span className={`vc-appointment-status ${item.status.toLowerCase()}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="vc-appointment-action-cell">
                        <button
                          className="vc-appointment-action"
                          aria-label="Appointment actions"
                          onClick={() => setOpenMenu(openMenu === item.id ? null : item.id)}
                        >
                          <FaEllipsisH />
                        </button>

                        {openMenu === item.id && (
                          <div ref={menuRef} className="vc-appointment-menu">
                            <button onClick={() => choose(setSelectedAppointment, item)}>
                              View Details
                            </button>
                            {isOpen(item) && (
                              <>
                                <button onClick={() => choose(setEditAppointment, item)}>
                                  Edit Appointment
                                </button>
                                <button onClick={() => choose(setCancelAppointment, item)}>
                                  Cancel Appointment
                                </button>
                              </>
                            )}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}

                {rows.length === 0 && (
                  <tr>
                    <td colSpan="6" className="vc-appointments-empty">
                      <FaCalendarCheck />
                      <h3>No appointments found</h3>
                      <p>There are no appointments matching your search or selected category.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="vc-appointments-table-footer">
            <span>
              Showing {filtered.length === 0 ? 0 : startIndex + 1}-
              {Math.min(startIndex + PER_PAGE, filtered.length)} of {filtered.length} appointments
            </span>
            <div className="vc-appointments-pagination">
              <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>
                Previous
              </button>
              <span>Page {currentPage} of {totalPages || 1}</span>
              <button
                disabled={totalPages === 0 || currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </section>

        {selectedAppointment && (
          <ViewAppointmentModal
            appointment={selectedAppointment}
            pets={pets}
            vets={vets}
            onClose={() => setSelectedAppointment(null)}
          />
        )}

        {editAppointment && (
          <EditAppointmentModal
            appointment={editAppointment}
            pets={pets}
            onChange={setEditAppointment}
            onClose={() => setEditAppointment(null)}
            onSave={editAppointmentData}
          />
        )}
      </main>

      {cancelAppointment && (
        <CancelAppointmentModal
          appointment={cancelAppointment}
          onClose={() => setCancelAppointment(null)}
          onConfirm={cancelAppointmentData}
        />
      )}
    </div>
  );
}

export default MyAppointments;
