import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPaw,
  FaBell,
  FaCalendarAlt,
  FaUser,
  FaSearch,
  FaArrowRight,
  FaClock,
  FaUserMd,
  FaClipboardList,
} from "react-icons/fa";
import DashboardSidebar from "../../../Components/DashboardSidebar";
import "./Dashboard.css";
import {
  getAppointmentsApiByUserId,
  getPetsApi,
  getVetsApi,
} from "../../../services/apiServices";

function Dashboard() {
  const [pets, setPets] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [vets, setVets] = useState([]);

  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  const getPets = async () => {
    try {
      const response = await getPetsApi(loggedInUser.id);
      setPets(response.data);
    } catch (error) {
      console.error("Failed to fetch pets:", error);
    }
  };

  const getAppointments = async () => {
    try {
      const response = await getAppointmentsApiByUserId(loggedInUser.id);
      setAppointments(response.data);
    } catch (error) {
      console.error("Failed to fetch appointments:", error);
    }
  };

  const getVets = async () => {
    try {
      const response = await getVetsApi();
      setVets(response.data);
    } catch (error) {
      console.error("Failed to fetch vets:", error);
    }
  };

  const upcomingAppointments = appointments.filter(
    (appointment) =>
      appointment.status === "Confirmed" &&
      new Date(appointment.appointmentDate) >= new Date()
  );
  const nextAppointment = [...upcomingAppointments].sort(
    (a, b) =>
      new Date(a.appointmentDate) - new Date(b.appointmentDate)
  )[0];

  const getPetName = (petId) => {
    const pet = pets.find((pet) => String(pet.id) === String(petId));
    return pet?.name || "Pet";
  };

  const getVetName = (vetId) => {
    const vet = vets.find((vet) => String(vet.id) === String(vetId));
    return vet?.name || "Veterinarian";
  };

  useEffect(() => {
    if (loggedInUser) {
      getPets();
      getAppointments();
      getVets();
    }
  }, []);

  const fullname = loggedInUser?.fullname || "Pet Parent";

  return (
    <div className="vc-dashboard d-flex min-vh-100">
      <DashboardSidebar />

      <main className="vc-dashboard-main flex-grow-1">
        <header className="d-flex justify-content-between align-items-center gap-3 mb-4">
          <div>
            <h1 className="vc-header-title fs-1 fw-bold mb-2">
              Welcome back,{" "}
              <span className="header-name">{fullname}</span>! 🐾
            </h1>
          </div>

          <div className="d-flex align-items-center gap-3">
            <div className="vc-user-info d-flex align-items-center gap-3">
              <div className="vc-avatar rounded-circle fw-bold">
                {fullname.charAt(0).toUpperCase()}
              </div>

              <div>
                <strong className="d-block">{fullname}</strong>
                <small className="d-block mt-1">Pet Owner</small>
              </div>
            </div>
          </div>
        </header>

        <section className="vc-welcome-banner d-flex justify-content-between align-items-center gap-4">
          <div>
            <span className="vc-banner-label fw-bold">
              YOUR PET CARE SPACE
            </span>

            <h2 className="fs-3 my-2">
              Every paw deserves the best care.
            </h2>

            <p>
              Keep track of your pets, appointments, and health records in one
              place.
            </p>

            <Link
              to="/user/appointments/book"
              className="vc-banner-button d-inline-flex align-items-center gap-2 mt-2 text-decoration-none fw-semibold"
            >
              Book an Appointment <FaArrowRight />
            </Link>
          </div>

          <div className="vc-banner-paw">
            <FaPaw />
          </div>
        </section>
        <section className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3 mb-4">
          <div className="col">
            <div className="vc-stat-card pets-card d-flex align-items-center gap-3 h-100">
              <div className="vc-stat-icon pets-icon">
                <FaPaw />
              </div>

              <div>
                <span>Registered Pets</span>
                <h3>{pets.length}</h3>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="vc-stat-card appointments-card d-flex align-items-center gap-3 h-100">
              <div className="vc-stat-icon appointment-icon">
                <FaClipboardList />
              </div>

              <div>
                <span>Total Appointments</span>
                <h3>{appointments.length}</h3>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="vc-stat-card upcoming-card d-flex align-items-center gap-3 h-100">
              <div className="vc-stat-icon calendar-icon">
                <FaCalendarAlt />
              </div>

              <div>
                <span>Upcoming Appointments</span>
                <h3>{upcomingAppointments.length}</h3>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="vc-stat-card next-card d-flex align-items-center gap-3 h-100">
              <div className="vc-stat-icon records-icon">
                <FaClock />
              </div>

              <div>
                <span>Next Appointment</span>

                <h3>
                  {nextAppointment
                    ? new Date(
                      nextAppointment.appointmentDate
                    ).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                    : "None"}
                </h3>
              </div>
            </div>
          </div>
        </section>

        <section className="vc-dashboard-grid">
          <div className="vc-dashboard-card">
            <div className="vc-card-heading d-flex justify-content-between align-items-center gap-3">
              <div>
                <h2>Your Pets</h2>
                <p>Your furry family members</p>
              </div>

              <Link to="/user/pets">
                View all <FaArrowRight />
              </Link>
            </div>

            <div className="vc-pets-grid">
              {pets.slice(0, 3).map((pet) => (
                <div className="vc-pet-card" key={pet.id}>
                  <img src={pet.image} alt={pet.name} />
                  <h3>{pet.name}</h3>
                  <p>{pet.breed || pet.species}</p>

                </div>
              ))}

              {pets.length < 3 && (
                <Link
                  to="/user/pets"
                  className={`vc-add-pet-card text-decoration-none ${pets.length === 1
                    ? "vc-add-pet-wide"
                    : pets.length === 0
                      ? "vc-add-pet-full"
                      : ""
                    }`}
                >
                  <FaPaw />
                  <h3>Add a Pet</h3>
                  <p>Register another furry family member</p>
                  <span>+ Add Pet</span>
                </Link>
              )}
            </div>
          </div>

          <div className="vc-dashboard-card vc-schedule-card">
            <div className="vc-card-heading d-flex justify-content-between align-items-center gap-3">
              <div>
                <h2>Upcoming Appointments</h2>
                <p>Your scheduled visits</p>
              </div>

              <Link to="/user/appointments">
                View all <FaArrowRight />
              </Link>
            </div>

            {upcomingAppointments.length > 0 ? (
              <div className="vc-schedule-timeline">
                {upcomingAppointments.slice(0, 3).map((appointment) => {
                  const petName = getPetName(appointment.petId);
                  const vetName = getVetName(appointment.vetId);

                  return (
                    <div
                      className="vc-schedule-item"
                      key={appointment.id}
                    >
                      <div className="vc-schedule-date">
                        <span>
                          {new Date(
                            appointment.appointmentDate
                          ).toLocaleDateString("en-US", {
                            month: "short",
                          })}
                        </span>

                        <strong>
                          {new Date(
                            appointment.appointmentDate
                          ).getDate()}
                        </strong>
                      </div>

                      <div className="vc-schedule-timeline-line">
                        <span></span>
                      </div>

                      <div className="vc-schedule-details">
                        <div className="vc-schedule-main">
                          <div>
                            <h4>
                              {new Date(
                                appointment.appointmentDate
                              ).toLocaleDateString("en-US", {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                              })}
                            </h4>

                            <p>
                              <FaClock />
                              {appointment.appointmentTime}
                            </p>
                          </div>

                          <div className="vc-schedule-extra">
                            <p>
                              <FaPaw />
                              {petName}
                            </p>

                            <p>
                              <FaUserMd />
                              {vetName}
                            </p>

                            <p>
                              <FaCalendarAlt />
                              {appointment.appointmentType}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="vc-no-schedule">
                <div className="vc-no-schedule-icon">
                  <FaCalendarAlt />
                </div>

                <h3>No Upcoming Appointments</h3>

                <p>
                  You don't have any scheduled visits at the moment.
                </p>

                <Link
                  to="/user/appointments/book"
                  className="vc-schedule-button"
                >
                  Schedule a Visit
                </Link>
              </div>
            )}
          </div>
        </section>

        <section className="vc-quick-section">
          <div className="vc-card-heading d-flex justify-content-between align-items-center gap-3">
            <div>
              <h2>Quick Actions</h2>
              <p>What would you like to do today?</p>
            </div>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
            <div className="col">
              <Link
                to="/user/find-vet"
                className="vc-quick-card d-flex align-items-center gap-3 text-decoration-none h-100"
              >
                <FaSearch />

                <div className="flex-grow-1">
                  <h3>Find a Vet</h3>
                  <p>Discover veterinarians</p>
                </div>

                <FaArrowRight />
              </Link>
            </div>

            <div className="col">
              <Link
                to="/user/appointments/book"
                className="vc-quick-card d-flex align-items-center gap-3 text-decoration-none h-100"
              >
                <FaCalendarAlt />

                <div className="flex-grow-1">
                  <h3>Book Appointment</h3>
                  <p>Schedule a pet visit</p>
                </div>

                <FaArrowRight />
              </Link>
            </div>

            <div className="col">
              <Link
                to="/user/profile"
                className="vc-quick-card d-flex align-items-center gap-3 text-decoration-none h-100"
              >
                <FaUser />

                <div className="flex-grow-1">
                  <h3>My Profile</h3>
                  <p>Manage your account</p>
                </div>

                <FaArrowRight />
              </Link>
            </div>
          </div>
        </section>

        <footer className="vc-dashboard-footer">
          &copy; 2026 VetConnect. Caring for pets, together.
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;