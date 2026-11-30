import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPaw,
  FaUserMd,
  FaBell,
  FaSearch,
  FaCalendarCheck,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaEllipsisH,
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

function MyAppointments() {
  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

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

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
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
    if (loggedInUser) {
      getAppointmentData();
    }
  }, []);

  const userAppointments = appointments.filter((appointment) => {
    return appointment.userId === loggedInUser?.id;
  });

  const getPetName = (petId) => {
    const pet = pets.find((pet) => {
      return String(pet.id) === String(petId);
    });

    return pet?.name || "Unknown Pet";
  };

  const getVet = (vetId) => {
    return vets.find((vet) => {
      return String(vet.id) === String(vetId);
    });
  };

  const upcomingAppointments = userAppointments.filter((appointment) => {
    return (
      (appointment.status === "Pending" ||
        appointment.status === "Confirmed") &&
      new Date(appointment.appointmentDate) >= new Date()
    );
  });

  const completedAppointments = userAppointments.filter((appointment) => {
    return appointment.status === "Completed";
  });

  const cancelledAppointments = userAppointments.filter((appointment) => {
    return appointment.status === "Cancelled";
  });

  // Filter appointments by tab
  let filteredAppointments = userAppointments;

  if (tab === "1") {
    filteredAppointments = upcomingAppointments;
  }

  if (tab === "2") {
    filteredAppointments = completedAppointments;
  }

  if (tab === "3") {
    filteredAppointments = cancelledAppointments;
  }

  // Search
  if (search.trim() !== "") {
    filteredAppointments = filteredAppointments.filter((appointment) => {
      const vet = getVet(appointment.vetId);

      return (
        vet?.name?.toLowerCase().includes(search.toLowerCase()) ||
        getPetName(appointment.petId)
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        vet?.clinic?.toLowerCase().includes(search.toLowerCase()) ||
        appointment.appointmentDate
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        appointment.status
          ?.toLowerCase()
          .includes(search.toLowerCase())
      );
    });
  }

  // Pagination
  const appointmentsPerPage = 4;

  const totalPages = Math.ceil(
    filteredAppointments.length / appointmentsPerPage
  );

  const startIndex = (currentPage - 1) * appointmentsPerPage;

  const currentAppointments = filteredAppointments.slice(
    startIndex,
    startIndex + appointmentsPerPage
  );

  // Edit appointment
  const editAppointmentData = async () => {
    const editData = {
      petId: editAppointment.petId,
      appointmentDate: editAppointment.appointmentDate,
      appointmentTime: editAppointment.appointmentTime,
      appointmentType: editAppointment.appointmentType,
      reason: editAppointment.reason,
    };

    try {
      await editAppointmentApi(editAppointment.id, editData);

      Swal.fire({
        icon: "success",
        title: "Appointment Updated!",
        text: "Your appointment has been updated successfully.",
        confirmButtonColor: "#087f70",
      });

      setEditAppointment(null);
      getAppointmentData();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: "Something went wrong. Please try again.",
        confirmButtonColor: "#dc3545",
      });
    }
  };

  // Cancel appointment
  const cancelAppointmentData = async () => {
    try {
      await cancelAppointmentApi(cancelAppointment.id, {
        status: "Cancelled",
      });

      Swal.fire({
        icon: "success",
        title: "Appointment Cancelled!",
        text: "Your appointment has been cancelled successfully.",
        confirmButtonColor: "#087f70",
      });

      setCancelAppointment(null);
      getAppointmentData();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Cancellation Failed",
        text: "Something went wrong. Please try again.",
        confirmButtonColor: "#dc3545",
      });
    }
  };

  return (
    <div className="vc-appointments-page">
      <DashboardSidebar />

      <main className="vc-appointments-main">
        <header className="vc-appointments-header">
          <div>
            <p className="vc-appointments-eyebrow">
              PET CARE MANAGEMENT
            </p>

            <h1>My Appointments</h1>

            <p className="vc-appointments-subtitle">
              Keep track of your pet's veterinary visits.
            </p>
          </div>

          <div className="vc-appointments-header-right">
            

            <div className="vc-appointments-user">
              <div className="vc-appointments-avatar">
                {loggedInUser?.fullname?.charAt(0)?.toUpperCase() || "P"}
              </div>

              <div>
                <strong>
                  {loggedInUser?.fullname || "Pet Parent"}
                </strong>

                <span>Pet Owner</span>
              </div>
            </div>
          </div>
        </header>

        <section className="vc-appointments-summary">
          {/* TOTAL */}
          <div className="vc-appointment-summary-card">
            <div className="vc-summary-icon teal">
              <FaCalendarCheck />
            </div>

            <div>
              <p>Total Appointments</p>
              <h2>{userAppointments.length}</h2>
            </div>
          </div>

          <div className="vc-appointment-summary-card upcoming-card">
            <div className="vc-summary-icon blue">
              <FaClock />
            </div>

            <div>
              <p>Upcoming</p>
              <h2>{upcomingAppointments.length}</h2>
            </div>
          </div>

          <div className="vc-appointment-summary-card completed-card">
            <div className="vc-summary-icon green">
              <FaCheckCircle />
            </div>

            <div>
              <p>Completed</p>
              <h2>{completedAppointments.length}</h2>
            </div>
          </div>

          <div className="vc-appointment-summary-card cancelled-card">
            <div className="vc-summary-icon red">
              <FaTimesCircle />
            </div>

            <div>
              <p>Cancelled</p>
              <h2>{cancelledAppointments.length}</h2>
            </div>
          </div>
        </section>

        <section className="vc-appointments-content">
          <div className="vc-appointments-section-header">
            <div>
              <h2>Appointment History</h2>

              <p>
                View and manage your veterinary appointments.
              </p>
            </div>

            <Link
              to="/user/appointments/book"
              className="vc-appointments-book-btn"
            >
              + Book Appointment
            </Link>
          </div>

          <div className="vc-appointments-toolbar">
            <div className="vc-appointments-tabs">
              <button
                className={tab === "" ? "active" : ""}
                onClick={() => {
                  setTab("");
                  setCurrentPage(1);
                }}
              >
                All
              </button>

              <button
                className={tab === "1" ? "active" : ""}
                onClick={() => {
                  setTab("1");
                  setCurrentPage(1);
                }}
              >
                Upcoming
              </button>

              <button
                className={tab === "2" ? "active" : ""}
                onClick={() => {
                  setTab("2");
                  setCurrentPage(1);
                }}
              >
                Completed
              </button>

              <button
                className={tab === "3" ? "active" : ""}
                onClick={() => {
                  setTab("3");
                  setCurrentPage(1);
                }}
              >
                Cancelled
              </button>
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
                {currentAppointments.length > 0 ? (
                  currentAppointments.map((appointment) => {
                    const vet = getVet(appointment.vetId);

                    return (
                      <tr key={appointment.id}>
                        {/* VET */}
                        <td>
                          <div className="vc-appointment-doctor">
                            <div className="vc-appointment-doctor-avatar">
                              <FaUserMd />
                            </div>

                            <div>
                              <strong>
                                {vet?.name || "Unknown Vet"}
                              </strong>

                              <span>
                                {vet?.specialty || "Veterinarian"}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td>
                          <span className="vc-appointment-pet">
                            <FaPaw />
                            {getPetName(appointment.petId)}
                          </span>
                        </td>

                        <td>
                          <strong className="vc-appointment-date">
                            {appointment.appointmentDate}
                          </strong>

                          <span className="vc-appointment-time">
                            {appointment.appointmentTime}
                          </span>
                        </td>

                        <td>
                          {vet?.clinic || "Not available"}
                        </td>

                        <td>
                          <span
                            className={`vc-appointment-status ${appointment.status.toLowerCase()}`}
                          >
                            {appointment.status}
                          </span>
                        </td>

                        <td className="vc-appointment-action-cell">
                          <button
                            className="vc-appointment-action"
                            onClick={() =>
                              setOpenMenu(
                                openMenu === appointment.id
                                  ? null
                                  : appointment.id
                              )
                            }
                          >
                            <FaEllipsisH />
                          </button>

                          {openMenu === appointment.id && (
                            <div
                              ref={menuRef}
                              className="vc-appointment-menu"
                            >
                            
                              <button
                                onClick={() => {
                                  setSelectedAppointment(appointment);
                                  setOpenMenu(null);
                                }}
                              >
                                View Details
                              </button>

                              {(appointment.status === "Pending" ||
                                appointment.status === "Confirmed") && (
                                <>
                                  <button
                                    onClick={() => {
                                      setEditAppointment(appointment);
                                      setOpenMenu(null);
                                    }}
                                  >
                                    Edit Appointment
                                  </button>

                                  <button
                                    onClick={() => {
                                      setCancelAppointment(appointment);
                                      setOpenMenu(null);
                                    }}
                                  >
                                    Cancel Appointment
                                  </button>
                                </>
                              )}
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="vc-appointments-empty"
                    >
                      <FaCalendarCheck />

                      <h3>No appointments found</h3>

                      <p>
                        There are no appointments matching your search or
                        selected category.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="vc-appointments-table-footer">
            <span>
              Showing{" "}
              {filteredAppointments.length === 0
                ? 0
                : startIndex + 1}
              -
              {Math.min(
                startIndex + appointmentsPerPage,
                filteredAppointments.length
              )}{" "}
              of {filteredAppointments.length} appointments
            </span>

            <div className="vc-appointments-pagination">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Previous
              </button>

              <span>
                Page {currentPage} of {totalPages || 1}
              </span>

              <button
                disabled={
                  totalPages === 0 ||
                  currentPage === totalPages
                }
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